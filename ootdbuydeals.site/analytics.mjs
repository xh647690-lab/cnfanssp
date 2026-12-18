import site from "./worker.mjs";

const ID = "G-424T93GLM5";
const tag = '<script async src="https://www.googletagmanager.com/gtag/js?id=' + ID + '"></script>' +
  '<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","' + ID + '");</script>';

export default {
  async fetch(request, env, ctx) {
    const response = await site.fetch(request, env, ctx);
    if (new URL(request.url).hostname !== "ootdbuydeals.site" ||
        request.method === "HEAD" || !response.ok ||
        !response.headers.get("Content-Type")?.includes("text/html")) return response;
    const html = await response.text();
    const headers = new Headers(response.headers);
    headers.delete("Content-Length");
    return new Response(html.replace(/<head>/i, "<head>" + tag), {
      status: response.status, statusText: response.statusText, headers
    });
  }
};
