import { describe, expect, it } from "vitest";
import { EMPTY, FIELDS, SCREENS, check, firstWrong, toEnquiry, usPhone, type Values } from "@/lib/request";

const good: Values = { service: "repair", urgency: "soon", street: "84 Alder Pl", city: "Westerville", zip: "43081", name: "Dorothy Vance", phone: "(614) 555-0123", email: "", note: "", consent: "yes" };

describe("usPhone", () => {
  it.each(["(614) 555-0142", "614-555-0142", "614.555.0142", "1 614 555 0142", "+1 (614) 555-0142", " 6145550142 "])("reads %j", (text) => expect(usPhone(text)).toBe("+16145550142"));
  it.each(["", "555-0142", "614-555-014", "614-555-01422", "+44 20 7946 0958", "114-555-0142", "614-155-0142", "call me"])("refuses %j", (text) => expect(usPhone(text)).toBeUndefined());
});

describe("the three screens", () => {
  it("accept good answers, without email and note", () => expect(firstWrong(good)).toEqual({ screen: -1, errors: {} }));
  it("each ask only for their own fields", () => {
    expect(Object.keys(check(0, EMPTY)).sort()).toEqual(["service", "urgency"]);
    expect(Object.keys(check(1, EMPTY)).sort()).toEqual(["city", "street", "zip"]);
    expect(Object.keys(check(2, EMPTY)).sort()).toEqual(["consent", "name", "phone"]);
  });
  it("have a rule for every field on the form", () => expect(SCREENS.map((s) => Object.keys(s.shape))).toEqual(FIELDS.map((f) => [...f])));
  it.each([
    ["service", "gutters", 0], ["urgency", "", 0], ["street", "   ", 1], ["street", "x".repeat(121), 1], ["zip", "4308", 1], ["zip", "43081-1234", 1],
    ["name", " ", 2], ["phone", "12345", 2], ["email", "dorothy", 2], ["email", "d@example", 2], ["note", "x".repeat(1001), 2], ["consent", "", 2],
  ] as const)("refuse %s = %j and say so on the right screen", (field, value, screen) => {
    const found = firstWrong({ ...good, [field]: value });
    expect(found.screen).toBe(screen);
    expect(Object.keys(found.errors)).toEqual([field]);
    expect(found.errors[field]).toMatch(/\.$/);
  });
  it("report the first wrong screen when several are wrong", () => expect(firstWrong({ ...good, zip: "", phone: "" }).screen).toBe(1));
});

describe("toEnquiry", () => {
  it("sends what the lead system expects", () => {
    expect(toEnquiry({ ...good, name: " Dorothy Vance ", email: "dorothy@example.com", note: "A drip." }, "form-1", "sent-1")).toEqual({
      form: "form-1", submission: "sent-1", name: "Dorothy Vance", phone: "+16145550123", email: "dorothy@example.com", address: "84 Alder Pl, Westerville, OH 43081",
      service: "Leak repair", urgency: "soon", note: "A drip.", emailConsent: true,
    });
  });
  it("leaves out what wasn't given, and then has no permission to email", () => expect(toEnquiry(good, "f", "s")).toMatchObject({ email: undefined, note: undefined, emailConsent: false }));
});
