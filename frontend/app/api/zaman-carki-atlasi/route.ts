import { WHEEL_OF_TIME_ATLAS_URL } from "@/lib/universes/wheel-of-time-atlas";
import messages from "@/messages/tr.json";

// A same-origin document gives the embed its own CSP even after client-side navigation.
export const dynamic = "force-static";

const title = messages.stories.wheelOfTimeAtlas.title;

const page = `<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>${title}</title>
  <style>
    html, body { height: 100%; margin: 0; }
    iframe { display: block; width: 100%; height: 100%; border: 0; }
  </style>
</head>
<body>
  <iframe
    src="${WHEEL_OF_TIME_ATLAS_URL}"
    title="${title}"
    sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
    allow="fullscreen"
  ></iframe>
</body>
</html>`;

export function GET() {
  return new Response(page, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
