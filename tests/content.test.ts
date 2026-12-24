import { existsSync, readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { TOWNS, isZip, townFor } from "@/content/area";
import { EXAMPLES } from "@/content/examples";
import { LAYERS, MATERIALS } from "@/content/materials";
import { QUESTIONS } from "@/content/questions";
import { SERVICE_PAGES } from "@/content/services";
import { DESCRIPTION, TITLE } from "@/content/site";

const files = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? files(`${dir}/${f.name}`) : [`${dir}/${f.name}`]));
const source = files("src").filter((f) => /\.tsx?$/.test(f)).map((f) => [f, readFileSync(f, "utf8")] as const);

describe("service area", () => {
  it("knows its ZIP codes and nothing else", () => {
    expect([townFor("43215"), townFor(" 43054 "), townFor("90210"), townFor("")]).toEqual(["Columbus", "New Albany", undefined, undefined]);
    expect([isZip("43215"), isZip("4321"), isZip("43215-1")]).toEqual([true, false, false]);
  });
  it("has Columbus and ten towns, each with a ZIP code", () => {
    expect(TOWNS).toHaveLength(11);
    const known = new Set(Array.from({ length: 1000 }, (_, i) => townFor(String(43000 + i))));
    for (const { name } of TOWNS) expect(known).toContain(name);
  });
});

describe("content", () => {
  it("has every picture it names", () => {
    const named = new Set(source.flatMap(([, text]) => text.match(/\/images\/[\w-]+\.webp/g) ?? []));
    expect(named.size).toBeGreaterThan(10);
    for (const path of named) expect(existsSync(`public${path}`), path).toBe(true);
  });
  it("has a title and description that fit a search result", () => {
    expect(TITLE.length).toBeLessThanOrEqual(60);
    for (const text of [DESCRIPTION, ...Object.values(SERVICE_PAGES).map((s) => s.description)]) { expect(text.length, text).toBeLessThanOrEqual(160); expect(text.length, text).toBeGreaterThan(70); }
  });
  it("covers what the plan asks for", () => {
    expect(MATERIALS).toHaveLength(4);
    expect(LAYERS).toHaveLength(6);
    expect(EXAMPLES).toHaveLength(4);
    expect(QUESTIONS).toHaveLength(6);
  });
  it("uses only phone numbers and emails that can't belong to anyone", () => {
    for (const [file, text] of source) {
      for (const [, last] of text.matchAll(/\(?\d{3}\)?[ -]\d{3}-(\d{4})/g)) expect(Number(last), file).toSatisfy((n: number) => n >= 100 && n <= 199);
      for (const [email] of text.matchAll(/[\w.]+@[\w.]+\.\w+/g)) expect(email, file).toMatch(/@example\.com$/);
    }
  });
  it("has no garbled characters and no typewriter apostrophes in its text", () => {
    for (const [file, text] of source) {
      expect(text.match(/[\u0080-\u009f\u00c2\u00c3\u00e2\ufffd].{0,20}/)?.[0], file).toBeUndefined();
      for (const [found] of text.replace(/^\s*(\/\/|\*|\/\*).*$/gm, "").replace(/\/\/ .*$/gm, "").matchAll(/"[^"\n]*[a-z]'[a-z][^"\n]*"/g)) expect(found, file).toBe("");
    }
  });
  it("makes no claims that an invented company can't make", () => {
    for (const [file, text] of source) expect(text, file).not.toMatch(/award-winning|family[- ]owned|since (19|20)\d\d|\d+\+? (happy|satisfied) |five[- ]star|testimonial|licensed and insured|lorem ipsum/i);
  });
});
