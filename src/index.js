export default {
  async fetch(request) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
      "Access-Control-Allow-Headers": "x-test,ngrok-skip-browser-warning,Content-Type,Accept,Access-Control-Allow-Headers"
    };

    const url = new URL(request.url);
    let pathname = url.pathname;

    if (pathname !== "/" && !pathname.endsWith("/")) {
      return Response.redirect(url.origin + pathname + "/" + (url.search || ""), 308);
    }

    if (pathname === "/result4/") {
      const xTest = request.headers.get("x-test") || "";

      let body = "";
      try {
        body = await request.text();
      } catch (e) {
        body = "";
      }

      const result = {
        message: "lldckv",
        "x-result": xTest,
        "x-body": body
      };

      return new Response(JSON.stringify(result), {
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders
        }
      });
    }

    return new Response("Not Found", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=UTF-8",
        ...corsHeaders
      }
    });
  }
};