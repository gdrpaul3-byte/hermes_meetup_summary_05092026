import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import test from "node:test";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");

test("renders verified meetup identity and schedule", () => {
  assert.match(html, /HSMU Makers/);
  assert.match(html, /Hermes Agent Community Meetup @ Seoul/);
  assert.match(html, /2026\.05\.09/);
  assert.match(html, /Sionic AI/);
  assert.doesNotMatch(html, /\[Speaker/);
});

test("explains how HSMU Makers members should use the page", () => {
  assert.match(html, /how-to-use/);
  assert.match(html, /data-audience="non-attendee-guide"/);
  assert.match(html, /detail-drawer/);
});

test("includes beginner glossary interactions", () => {
  assert.match(html, /id="glossary-panel"/);
  assert.match(html, /data-term="ai-agent"/);
  assert.match(html, /data-term="kanban"/);
  assert.match(html, /data-term="vector-graph-db"/);
});

test("links verified repositories and source references", () => {
  const links = [
    "https://github.com/NousResearch/hermes-agent",
    "https://github.com/Q00/ouroboros",
    "https://github.com/Q00/rlm-forge",
    "https://github.com/NomaDamas/k-skill",
    "https://github.com/Salomondiei08/oh-my-hermes",
    "https://github.com/aristoapp/hermes-membase",
    "https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f",
  ];

  for (const link of links) {
    assert.match(html, new RegExp(link.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
});

test("uses media as contextual evidence inside presentation sections", () => {
  assert.match(html, /class="hero-loop"/);
  assert.match(html, /autoplay/);
  assert.match(html, /muted/);
  assert.match(html, /loop/);
  assert.match(html, /site-assets\/opening.webp/);
  assert.match(html, /site-assets\/salomon-repo.webp/);
  assert.match(html, /site-assets\/membase.webp/);
  assert.match(html, /KakaoTalk_20260510_114500459\.mp4/);
  assert.match(html, /session-card session-salomon[\s\S]*site-assets\/salomon-repo\.webp/);
  assert.match(html, /session-card session-membase[\s\S]*site-assets\/membase\.webp/);
  assert.doesNotMatch(html, /id="photos"/);
  assert.doesNotMatch(html, /사진 타임라인/);
});

test("provides detailed presentation drill-downs", () => {
  const drawerCount = (html.match(/class="detail-drawer"/g) || []).length;
  assert.ok(drawerCount >= 8, `expected at least 8 detail drawers, got ${drawerCount}`);
  assert.match(html, /data-detail="salomon-oh-my-hermes"/);
  assert.match(html, /data-detail="k-skill"/);
  assert.match(html, /data-detail="membase-memory"/);
  assert.match(html, /data-detail="kuma-dispatch"/);
});
