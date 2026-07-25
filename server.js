import express from "express";

const app = express();
const port = process.env.PORT || 3000;

app.get("/", (_req, res) => {
  res.type("html").send(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Image to Video AI Railway Template</title>
    <meta name="description" content="Deploy a minimal Image to Video AI landing page on Railway and connect visitors to an AI image-to-video generator.">
    <style>
      :root {
        color-scheme: light;
        --ink: #141517;
        --muted: #5f6570;
        --line: #dde3ea;
        --panel: #ffffff;
        --accent: #e25644;
        --accent-strong: #b73b2f;
        --gold: #f5b84b;
        --cyan: #34a7bd;
        --bg: #f6f7f9;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        background: var(--bg);
        color: var(--ink);
      }
      main {
        min-height: 100vh;
        display: grid;
        place-items: center;
        padding: 48px 20px;
      }
      .shell {
        width: min(1080px, 100%);
        display: grid;
        grid-template-columns: 1.05fr 0.95fr;
        gap: 32px;
        align-items: center;
      }
      .hero, .panel {
        background: var(--panel);
        border: 1px solid var(--line);
        border-radius: 8px;
        box-shadow: 0 18px 55px rgba(20, 21, 23, 0.08);
      }
      .hero {
        padding: 48px;
      }
      .eyebrow {
        color: var(--accent-strong);
        font-weight: 700;
        font-size: 14px;
        text-transform: uppercase;
        letter-spacing: 0;
      }
      h1 {
        margin: 14px 0 18px;
        font-size: clamp(40px, 6vw, 70px);
        line-height: 0.96;
        letter-spacing: 0;
      }
      p {
        color: var(--muted);
        font-size: 18px;
        line-height: 1.65;
        margin: 0;
      }
      .cta {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 48px;
        margin-top: 28px;
        padding: 0 22px;
        border-radius: 8px;
        background: var(--accent);
        color: #fff;
        font-weight: 800;
        text-decoration: none;
      }
      .panel {
        padding: 28px;
      }
      .preview {
        min-height: 190px;
        border-radius: 8px;
        border: 1px solid var(--line);
        background:
          linear-gradient(90deg, rgba(52, 167, 189, 0.18), transparent 36%),
          linear-gradient(135deg, #17191f, #2a2f38);
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 10px;
        padding: 18px;
        align-items: end;
      }
      .frame {
        height: calc(70px + var(--lift));
        border-radius: 8px;
        background:
          linear-gradient(180deg, rgba(255, 255, 255, 0.24), rgba(255, 255, 255, 0)),
          var(--tone);
        box-shadow: 0 12px 28px rgba(0, 0, 0, 0.22);
      }
      .list {
        display: grid;
        gap: 14px;
        margin-top: 22px;
      }
      .item {
        padding: 16px;
        border: 1px solid var(--line);
        border-radius: 8px;
        background: #fbfcfd;
      }
      .item strong {
        display: block;
        margin-bottom: 4px;
      }
      .item span {
        color: var(--muted);
        line-height: 1.45;
      }
      @media (max-width: 780px) {
        .shell { grid-template-columns: 1fr; }
        .hero { padding: 32px 24px; }
      }
    </style>
  </head>
  <body>
    <main>
      <section class="shell" aria-label="Image to Video AI Railway template">
        <div class="hero">
          <div class="eyebrow">Railway template starter</div>
          <h1>Image to Video AI workflow</h1>
          <p>
            A lightweight deployable page for teams that want a clean starting point for
            image-to-video demos, creative workflow documentation, or product demo routing on Railway.
          </p>
          <a class="cta" href="https://imagetovideoai.pro/" rel="noopener">Try Image to Video AI</a>
        </div>
        <aside class="panel">
          <div class="preview" role="img" aria-label="Stylized image frames transforming into a video sequence">
            <div class="frame" style="--lift: 12px; --tone: #e25644;"></div>
            <div class="frame" style="--lift: 38px; --tone: #f5b84b;"></div>
            <div class="frame" style="--lift: 64px; --tone: #34a7bd;"></div>
            <div class="frame" style="--lift: 44px; --tone: #7a74d6;"></div>
            <div class="frame" style="--lift: 22px; --tone: #ec7f57;"></div>
          </div>
          <div class="list">
            <div class="item">
              <strong>Fast Railway deploy</strong>
              <span>Uses a minimal Node.js service and Railway's PORT environment variable.</span>
            </div>
            <div class="item">
              <strong>No secrets included</strong>
              <span>The template links users to Image to Video AI without storing API keys or private project files.</span>
            </div>
            <div class="item">
              <strong>Useful for AI video demos</strong>
              <span>Customize the copy, add examples, or connect it to a backend when you are ready.</span>
            </div>
          </div>
        </aside>
      </section>
    </main>
  </body>
</html>`);
});

app.listen(port, () => {
  console.log(`Image to Video AI Railway template listening on ${port}`);
});
