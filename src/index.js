const taskSource = `function task(x) {
  return new Promise((resolve, reject) => {
    if (x < 18) {
      resolve("yes");
    } else {
      reject("no");
    }
  });
}`;

const fetchPage = `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"></head>
<body>
<input id="inp">
<button id="bt">Go</button>
<script>
document.getElementById('bt').addEventListener('click', function () {
  fetch(document.getElementById('inp').value)
    .then(function (res) { return res.text(); })
    .then(function (text) { document.getElementById('inp').value = text; });
});
</script>
</body>
</html>`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,POST,PUT,PATCH,OPTIONS,DELETE",
      "Access-Control-Allow-Headers": "*"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    let pathname = url.pathname;
    if (pathname !== "/" && !pathname.endsWith("/")) {
      return Response.redirect(url.origin + pathname + "/" + (url.search || ""), 308);
    }

    if (pathname === "/login/") {
      return new Response("lldckv", {
        headers: {
          "Content-Type": "text/plain; charset=UTF-8",
          ...corsHeaders
        }
      });
    }

    if (pathname === "/promise/") {
      return new Response(taskSource, {
        headers: {
          "Content-Type": "text/plain; charset=UTF-8",
          ...corsHeaders
        }
      });
    }

    if (pathname === "/fetch/") {
      return new Response(fetchPage, {
        headers: {
          "Content-Type": "text/html; charset=UTF-8",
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