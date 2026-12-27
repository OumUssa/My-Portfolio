import test from "node:test";
import assert from "node:assert/strict";
import { cardTags, presentProject, projectCopy } from "../src/data/projectPresentation.js";

test("separates a saved heading from the summary and highlights", () => {
  const copy = projectCopy("Full-Stack Web ApplicationA clinic portal.Key highlights: Manage bookings. View schedules.");
  assert.equal(copy.heading, "Full-Stack Web Application");
  assert.equal(copy.summary, "A clinic portal.");
  assert.deepEqual(copy.highlights, ["Manage bookings.", "View schedules."]);
});

test("normalizes duplicate tags without changing the API record", () => {
  const categories = [" Java Script", "JavaScript", "Github", "HTML|CSS", null];
  const item = presentProject({ categories });
  assert.deepEqual(item.tags, ["JavaScript", "GitHub", "HTML | CSS"]);
  assert.equal(categories[0], " Java Script");
  assert.deepEqual(item.paragraphs, []);
});

test("shows the selected technology even when there are more than three tags", () => {
  const tags = ["JavaScript", "Docker", "Node.js", "Express.js", "GitHub"];
  const card = cardTags(tags, "GitHub");
  assert.deepEqual(card.visible, ["GitHub", "Docker", "Node.js"]);
  assert.deepEqual(card.remaining, ["Express.js", "JavaScript"]);
});
