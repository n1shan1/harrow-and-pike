import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { sendRequest } from "@/lib/send-request";

vi.mock("next/headers", () => ({ headers: async () => new Headers({ "x-forwarded-for": "203.0.113.9, 198.51.100.7" }) }));

const SENT = "11111111-1111-4111-8111-111111111111", OFFICE = "22222222-2222-4222-8222-222222222222";
const form = (changes: Record<string, string> = {}) => {
  const data = new FormData();
  for (const [k, v] of Object.entries({ service: "storm", urgency: "emergency", street: "1 Main St", city: "Dublin", zip: "43016", name: "Hector Ruiz", phone: "614 555 0177", consent: "yes", submission: SENT, ...changes })) data.set(k, v);
  return data;
};
const send = (changes?: Record<string, string>) => sendRequest({ state: "open" }, form(changes));
const fetched = vi.fn<typeof fetch>();
const answer = (status: number, body: unknown = {}) => fetched.mockResolvedValueOnce(Response.json(body, { status }));

beforeEach(() => {
  vi.stubGlobal("fetch", fetched);
  vi.stubEnv("LEADS_URL", "https://leads.example.com/api/enquiries");
  vi.stubEnv("LEADS_FORM_ID", "33333333-3333-4333-8333-333333333333");
  vi.stubEnv("LEADS_KEY", "");
  vi.stubEnv("DASHBOARD_URL", "https://dash.example.com/");
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => { fetched.mockReset(); vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });
const body = () => JSON.parse(String(fetched.mock.calls[0][1]!.body)) as Record<string, unknown>;

describe("sendRequest", () => {
  it("saves a good request and links to it in the dashboard", async () => {
    answer(200, { received: true });
    expect(await send()).toEqual({ state: "done", saved: true, name: "Hector Ruiz", dashboard: `https://dash.example.com/?request=${SENT}` });
    expect(body()).toMatchObject({ form: "33333333-3333-4333-8333-333333333333", submission: SENT, service: "Storm damage repair", phone: "+16145550177" });
  });
  it("sends to the visitor's own office when they came from their dashboard", async () => {
    answer(200);
    expect(await send({ office: OFFICE })).toMatchObject({ saved: true, dashboard: "https://dash.example.com/today" });
    expect(body().form).toBe(OFFICE);
  });
  it("ignores an office that isn't an id", async () => {
    answer(200);
    await send({ office: "<script>" });
    expect(body().form).toBe("33333333-3333-4333-8333-333333333333");
  });
  it("checks again on the server, and sends nothing that is wrong", async () => {
    expect(await send({ zip: "abc", phone: "1" })).toMatchObject({ state: "wrong", screen: 1, errors: { zip: expect.any(String) }, values: { name: "Hector Ruiz" } });
    expect(fetched).not.toHaveBeenCalled();
  });
  it("gives a program that fills in the hidden box an ordinary answer, and sends nothing", async () => {
    expect(await send({ company: "SEO Ltd" })).toMatchObject({ state: "done", saved: false });
    expect(fetched).not.toHaveBeenCalled();
  });
  it("says that nothing was saved when there is no lead system", async () => {
    vi.stubEnv("LEADS_URL", "");
    expect(await send()).toEqual({ state: "done", saved: false, name: "Hector Ruiz" });
    expect(fetched).not.toHaveBeenCalled();
  });
  it("never claims success when the lead system fails, and keeps the answers", async () => {
    answer(500);
    expect(await send()).toMatchObject({ state: "failed", message: expect.stringContaining("wasn’t saved"), values: { name: "Hector Ruiz" } });
    fetched.mockRejectedValueOnce(new DOMException("Too slow", "TimeoutError"));
    expect(await send()).toMatchObject({ state: "failed" });
  });
  it("explains a limit, and passes on what the lead system says about the phone number", async () => {
    answer(429, { error: "limit" });
    expect(await send()).toMatchObject({ state: "failed", message: expect.stringContaining("several requests") });
    answer(400, { fields: { phone: "Enter a real number." } });
    expect(await send()).toMatchObject({ state: "wrong", screen: 2, errors: { phone: "Enter a real number." } });
  });
  it("sends its key and a hash of the visitor, never the address itself", async () => {
    vi.stubEnv("LEADS_KEY", "test-key");
    answer(200);
    await send();
    const sent = fetched.mock.calls[0][1]!.headers as Record<string, string>;
    expect(sent.Authorization).toBe("Bearer test-key");
    expect(sent["X-Visitor"]).toMatch(/^[0-9a-f]{64}$/);
    expect(JSON.stringify(fetched.mock.calls)).not.toMatch(/198\.51|203\.0/);
  });
});
