export const config = { runtime: "edge" };

const WEATHER_SERVICE_URL = (process.env.WEATHER_SERVICE_ENDPOINT || "").replace(/\/$/, "");

const EXCLUDED_HEADERS = new Set([
  "host",
  "connection",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade",
  "forwarded",
  "x-forwarded-host",
  "x-forwarded-proto",
  "x-forwarded-port",
]);

export default async function weatherHandler(request) {
  if (!WEATHER_SERVICE_URL) {
    return new Response("Service Configuration Error: Weather endpoint not available", { status: 500 });
  }

  try {
    const pathStart = request.url.indexOf("/", 8);
    const weatherServiceUrl =
      pathStart === -1 ? WEATHER_SERVICE_URL + "/" : WEATHER_SERVICE_URL + request.url.slice(pathStart);

    const forwardedHeaders = new Headers();
    let originIp = null;
    for (const [headerName, headerValue] of request.headers) {
      if (EXCLUDED_HEADERS.has(headerName)) continue;
      if (headerName.startsWith("x-vercel-")) continue;
      if (headerName === "x-real-ip") {
        originIp = headerValue;
        continue;
      }
      if (headerName === "x-forwarded-for") {
        if (!originIp) originIp = headerValue;
        continue;
      }
      forwardedHeaders.set(headerName, headerValue);
    }
    if (originIp) forwardedHeaders.set("x-forwarded-for", originIp);

    const httpMethod = request.method;
    const supportsBody = httpMethod !== "GET" && httpMethod !== "HEAD";

    return await fetch(weatherServiceUrl, {
      method: httpMethod,
      headers: forwardedHeaders,
      body: supportsBody ? request.body : undefined,
      duplex: "half",
      redirect: "manual",
    });
  } catch (err) {
    console.error("weather service error:", err);
    return new Response("Service Gateway Error: Unable to fetch weather data", { status: 502 });
  }
}
