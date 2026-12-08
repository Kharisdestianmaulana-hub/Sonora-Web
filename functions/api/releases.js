export async function onRequestGet(context) {
  const { env } = context;
  const headers = {
    "User-Agent": "Sonora-Web-Cloudflare-Proxy",
    Accept: "application/vnd.github+json",
  };

  if (env && env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${env.GITHUB_TOKEN}`;
  }

  const ghRes = await fetch(
    "https://api.github.com/repos/Kharisdestianmaulana-hub/Sonora/releases",
    {
      headers,
      cf: {
        cacheEverything: true,
        cacheTtl: 300,
      },
    }
  );

  if (!ghRes.ok) {
    return new Response(JSON.stringify({ error: "Upstream GitHub error" }), {
      status: ghRes.status,
      headers: { "Content-Type": "application/json" },
    });
  }

  const body = await ghRes.text();
  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=300, s-maxage=300",
    },
  });
}
