process.env.TZ = "America/Los_Angeles"; // a timezone west of UTC catches off-by-one dates
import { test } from "node:test";
import { existsSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { sortNewest, formatMonthYear } from "../app/utils/content.ts";
import { formatDate } from "../app/utils/date.ts";
import { getGitHubYears } from "../app/utils/calculate-years.ts";
import { projects } from "../app/data/projects.ts";
import { activities } from "../app/data/activities.ts";
import { certifications } from "../app/data/certifications.ts";
import { site } from "../app/data/site.ts";
import { usage } from "../app/data/usage.ts";

const parses = (d: string) => !Number.isNaN(Date.parse(d));

test("formatDate does not shift the day west of UTC", () => {
  assert.equal(formatDate("2024-09-01"), "Sep 1, 2024");
});

test("formatDate shows month and year only for YYYY-MM dates", () => {
  assert.equal(formatDate("2024-08"), "Aug 2024");
});

test("formatDate keeps a year-only date as the year", () => {
  assert.equal(formatDate("2026"), "2026");
});

test("formatMonthYear handles YYYY-MM and YYYY-MM-DD", () => {
  assert.equal(formatMonthYear("2024-09"), "Sep 2024");
  assert.equal(formatMonthYear("2024-09-01"), "Sep 2024");
});

test("sortNewest sorts descending without mutating", () => {
  const input = [{ d: "2022-01" }, { d: "2024-05" }, { d: "2023-03" }];
  assert.deepEqual(
    sortNewest(input, (x) => x.d).map((x) => x.d),
    ["2024-05", "2023-03", "2022-01"]
  );
  assert.equal(input[0].d, "2022-01");
});

test("sortNewest handles mixed YYYY-MM and YYYY-MM-DD dates", () => {
  const input = [{ d: "2024-08" }, { d: "2024-08-15" }, { d: "2023-12-31" }];
  assert.deepEqual(
    sortNewest(input, (x) => x.d).map((x) => x.d),
    ["2024-08-15", "2024-08", "2023-12-31"]
  );
});

test("getGitHubYears returns descending years from currentYear to joinYear", () => {
  assert.deepEqual(getGitHubYears(undefined), []);
  const currentYear = new Date().getFullYear();
  assert.deepEqual(getGitHubYears(currentYear - 2), [
    currentYear,
    currentYear - 1,
    currentYear - 2,
  ]);
});

test("site and usage data have valid https URLs", () => {
  assert.match(site.url, /^https:\/\//);
  for (const section of usage) {
    assert.ok(section.items.length > 0, section.title);
    for (const item of section.items) {
      assert.match(item.url, /^https:\/\//, item.name);
    }
  }
});

test("project external URLs are absolute https when present", () => {
  for (const p of projects) {
    if (p.projectUrl) assert.match(p.projectUrl, /^https:\/\//, p.slug);
    if (p.repository) assert.match(p.repository, /^https:\/\//, p.slug);
  }
});

test("project thumbnails exist and have alt text", () => {
  for (const p of projects) {
    assert.ok(p.coverImage?.alt, p.slug);
    assert.ok(existsSync(`public${p.coverImage.image}`), p.slug);
  }
});

test("project slugs are unique and url-safe", () => {
  const slugs = projects.map((p) => p.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const s of slugs) assert.match(s, /^[a-z0-9-]+$/);
});

test("every activity date parses", () => {
  for (const a of activities)
    for (const d of [a.startDate, a.endDate])
      if (d) assert.ok(parses(d), `${a.name}: bad date ${d}`);
});

test("every certification date parses", () => {
  for (const c of certifications)
    for (const d of [c.issueDate, c.expiryDate])
      if (d) assert.ok(parses(d), `${c.name}: bad date ${d}`);
});

test("credential URLs are absolute https", () => {
  for (const c of certifications)
    if (c.credentialUrl) assert.match(c.credentialUrl, /^https:\/\//, c.name);
});

test("hero model is a self-contained binary glTF", () => {
  const glb = readFileSync("public/models/cosmic-dust.glb");
  assert.equal(glb.toString("ascii", 0, 4), "glTF");
  assert.equal(glb.readUInt32LE(8), glb.length);
});
