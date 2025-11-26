export async function loader({ request }: { request: Request }) {
  return handleProxy(request);
}

export async function action({ request }: { request: Request }) {
  return handleProxy(request);
}

async function handleProxy(request: Request) {
  const url = new URL(request.url);

  // remove "/api" prefix
  const backendPath = url.pathname.replace("/api", "");
  const backendUrl = `http://localhost:4000${backendPath}`;

  const init: RequestInit = {
    method: request.method,
    headers: {
      "Content-Type": request.headers.get("Content-Type") || "application/json",
    },
    body:
      request.method !== "GET" && request.method !== "HEAD"
        ? await request.text()
        : undefined,
  };

  return fetch(backendUrl, init);
}
