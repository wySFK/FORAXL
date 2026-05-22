import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./src/routes/__root";

export async function handler(req: Request) {
  try {
    const pathname = new URL(req.url).pathname;
    const markup = renderToString(
      <StaticRouter location={pathname}>
        <App />
      </StaticRouter>
    );

    return new Response(
      `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>FOR AXL</title>
  </head>
  <body>
    <div id="root">${markup}</div>
    <script src="/index.js" type="module"></script>
  </body>
</html>`,
      {
        headers: { "Content-Type": "text/html" },
      }
    );
  } catch (error) {
    console.error(error);
    return new Response("Internal Server Error", { status: 500 });
  }
}
