import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the Debonair homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Debonair Orlando<\/title>/i);
  assert.match(html, /Debonair Supper Club/);
  assert.match(html, /Reserve Now/i);
  assert.match(html, /Featured Events/i);
  assert.match(html, /Private Events/i);
});

test("includes every recreated route and the social card", async () => {
  const expectedRoutes = [
    "menus",
    "events",
    "about-us",
    "contact-us",
    "influencers",
    "private-events",
    "join-our-team",
    "refund-policy",
    "privacy-policy",
    "cookie-policy",
    "terms-of-service",
    "contact-info",
  ];

  for (const route of expectedRoutes) {
    const routeSource = await readFile(
      new URL(`../app/${route}/page.tsx`, import.meta.url),
      "utf8",
    );
    assert.match(routeSource, new RegExp(`slug="${route}"`));
  }

  await access(new URL("../public/og.png", import.meta.url));
  await access(new URL("../public/debonair/logo.webp", import.meta.url));
});
