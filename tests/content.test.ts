process.env.TZ = "America/Los_Angeles"; // a timezone west of UTC catches off-by-one dates
import { test } from "node:test";
import assert from "node:assert/strict";
import { sortNewest, formatMonthYear } from "../app/utils/content.ts";
import { formatDate } from "../app/utils/date.ts";
import { projects } from "../app/data/projects.ts";
import { jobs } from "../app/data/jobs.ts";
import { activities } from "../app/data/activities.ts";
import { certifications } from "../app/data/certifications.ts";

const parses = (d: string) => !Number.isNaN(Date.parse(d));

test("formatDate does not shift the day west of UTC", () => {
  assert.equal(formatDate("2024-09-01"), "Sep 1, 2024");
});

test("formatDate shows month and year only for YYYY-MM dates", () => {
  assert.equal(formatDate("2024-08"), "Aug 2024");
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

test("project slugs are unique and url-safe", () => {
  const slugs = projects.map((p) => p.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const s of slugs) assert.match(s, /^[a-z0-9-]+$/);
});

test("every job date parses", () => {
  for (const j of jobs)
    for (const d of [j.startDate, j.endDate])
      if (d) assert.ok(parses(d), `${j.name}: bad date ${d}`);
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
