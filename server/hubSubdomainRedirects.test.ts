import express from "express";
import { createServer, request as httpRequest } from "node:http";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { getHubSubdomainRedirect } from "../shared/hubSubdomainRedirects";
import { hubSubdomainRedirectMiddleware } from "./hubSubdomainRedirects";

const hubs = [
  {
    hostname: "veterans.abilityvillage.com",
    destination: "https://abilityvillage.com/veterans",
  },
  {
    hostname: "caregivers.abilityvillage.com",
    destination: "https://abilityvillage.com/caregivers",
  },
] as const;

const nonRootPaths = [
  "/veterans",
  "/caregivers",
  "/directory/professionals",
  "/assets/index.js",
  "/favicon.ico",
  "/robots.txt",
  "/api/health",
  "/api/trpc/auth.me",
  "/api/webhooks/outrank",
  "//",
] as const;

const unrelatedHosts = [
  "abilityvillage.com",
  "www.abilityvillage.com",
  "abilityhub.com",
  "localhost:3000",
  "other.abilityvillage.com",
  "www.veterans.abilityvillage.com",
  "www.caregivers.abilityvillage.com",
  "veterans.abilityvillage.com.evil.example",
  "caregivers.abilityvillage.com.evil.example",
  "notveterans.abilityvillage.com",
  "notcaregivers.abilityvillage.com",
] as const;

const queryStrings = [
  "?utm_source=campaign&utm_medium=email",
  "?next=https%3A%2F%2Fevil.example%2F&redirect=%2Fapi%2Fprivate",
  "?url=https://evil.example&returnTo=//evil.example&hub=caregivers",
] as const;

describe("getHubSubdomainRedirect", () => {
  for (const { hostname, destination } of hubs) {
    describe(hostname, () => {
      it.each([
        hostname,
        hostname.toUpperCase(),
        `${hostname}:443`,
        `${hostname.toUpperCase()}:3000`,
        `${hostname}.`,
        `${hostname.toUpperCase()}.:8080`,
      ])("returns the fixed canonical destination for root on %s", host => {
        expect(getHubSubdomainRedirect(host, "/")).toBe(destination);
      });

      it.each(nonRootPaths)(
        "does not redirect non-root pathname %s",
        pathname => {
          expect(getHubSubdomainRedirect(hostname, pathname)).toBeNull();
        }
      );

      it.each(["", "/?next=https://evil.example", "/#overview", "/%2F"])(
        "does not treat %s as the exact root pathname",
        pathname => {
          expect(getHubSubdomainRedirect(hostname, pathname)).toBeNull();
        }
      );
    });
  }

  it.each(unrelatedHosts)(
    "does not redirect unrelated or lookalike host %s",
    hostname => {
      expect(getHubSubdomainRedirect(hostname, "/")).toBeNull();
    }
  );

  it.each([
    "",
    "https://veterans.abilityvillage.com",
    "veterans.abilityvillage.com/path",
    "veterans.abilityvillage.com:abc",
    "caregivers.abilityvillage.com:443:8080",
    "veterans.abilityvillage.com..",
    "caregivers.abilityvillage.com@evil.example",
    "veterans.abilityvillage.com, caregivers.abilityvillage.com",
  ])("does not redirect malformed host %s", hostname => {
    expect(getHubSubdomainRedirect(hostname, "/")).toBeNull();
  });
});

describe("hubSubdomainRedirectMiddleware over HTTP", () => {
  let server: ReturnType<typeof createServer> | undefined;
  let baseUrl = "";

  beforeAll(async () => {
    const app = express();
    // Forwarded headers must remain untrusted even when Express trusts a proxy.
    app.set("trust proxy", true);
    app.use(hubSubdomainRedirectMiddleware);
    app.use((req, res) => {
      res.setHeader("X-Hub-Test-Fallback", "next");
      res.status(200).json({ method: req.method, pathname: req.path });
    });

    const listeningServer = createServer(app);
    server = listeningServer;
    await new Promise<void>((resolve, reject) => {
      listeningServer.once("error", reject);
      listeningServer.listen(0, "127.0.0.1", () => {
        listeningServer.off("error", reject);
        resolve();
      });
    });
    const address = listeningServer.address();
    if (!address || typeof address === "string") {
      throw new Error("Hub subdomain redirect test server did not start.");
    }
    baseUrl = `http://127.0.0.1:${address.port}`;
  });

  afterAll(async () => {
    if (!server?.listening) return;
    const listeningServer = server;
    await new Promise<void>((resolve, reject) => {
      listeningServer.close(error => (error ? reject(error) : resolve()));
      listeningServer.closeAllConnections();
    });
  });

  async function request(
    hostname: string,
    pathname = "/",
    method = "GET",
    extraHeaders: Record<string, string> = {}
  ) {
    // This runtime's fetch ignores custom Host headers. Node HTTP sends them
    // unchanged and never follows redirects, so all requests stay on loopback.
    return new Promise<{
      response: { status: number; headers: Headers };
      body: string;
    }>((resolve, reject) => {
      const outgoing = httpRequest(
        baseUrl,
        {
          method,
          path: pathname,
          headers: { ...extraHeaders, Host: hostname },
          agent: false,
        },
        incoming => {
          const headers = new Headers();
          for (let index = 0; index < incoming.rawHeaders.length; index += 2) {
            headers.append(
              incoming.rawHeaders[index],
              incoming.rawHeaders[index + 1]
            );
          }
          let body = "";
          incoming.setEncoding("utf8");
          incoming.on("data", chunk => {
            body += chunk;
          });
          incoming.on("error", reject);
          incoming.on("end", () => {
            resolve({
              response: { status: incoming.statusCode ?? 0, headers },
              body,
            });
          });
        }
      );
      outgoing.on("error", reject);
      outgoing.setTimeout(3000, () =>
        outgoing.destroy(new Error("Hub redirect test request timed out."))
      );
      outgoing.end();
    });
  }

  async function expectPassThrough(
    hostname: string,
    pathname = "/",
    method = "GET",
    extraHeaders: Record<string, string> = {}
  ) {
    const { response, body } = await request(
      hostname,
      pathname,
      method,
      extraHeaders
    );
    expect(response.status).toBe(200);
    expect(response.headers.get("location")).toBeNull();
    expect(response.headers.get("cache-control")).toBeNull();
    expect(response.headers.get("x-hub-test-fallback")).toBe("next");
    if (method === "HEAD") {
      expect(body).toBe("");
    } else {
      expect(JSON.parse(body)).toEqual({
        method,
        pathname: pathname.split("?")[0],
      });
    }
  }

  for (const { hostname, destination } of hubs) {
    describe(hostname, () => {
      for (const method of ["GET", "HEAD"]) {
        it.each([
          hostname,
          hostname.toUpperCase(),
          `${hostname}:443`,
          `${hostname.toUpperCase()}.:8080`,
        ])(`redirects ${method} root requests for Host %s`, async host => {
          const { response, body } = await request(host, "/", method);
          expect(response.status).toBe(302);
          expect(response.headers.get("location")).toBe(destination);
          expect(response.headers.get("cache-control")).toBe("no-store");
          expect(response.headers.get("x-hub-test-fallback")).toBeNull();
          if (method === "HEAD") expect(body).toBe("");
        });

        it.each(queryStrings)(
          `does not copy query values into ${method} redirect targets for %s`,
          async query => {
            const { response } = await request(hostname, `/${query}`, method);
            expect(response.status).toBe(302);
            expect(response.headers.get("location")).toBe(destination);
            expect(response.headers.get("cache-control")).toBe("no-store");
          }
        );

        it.each(nonRootPaths)(
          `passes ${method} non-root requests to next for %s`,
          async pathname => {
            await expectPassThrough(hostname, pathname, method);
          }
        );
      }

      it.each(["POST", "PUT", "PATCH", "DELETE", "OPTIONS"])(
        "passes %s root requests to next instead of redirecting",
        async method => {
          await expectPassThrough(
            hostname,
            "/?next=https://evil.example",
            method
          );
        }
      );

      it("passes POST API requests through without redirecting", async () => {
        await expectPassThrough(
          hostname,
          "/api/webhooks/outrank?source=hub",
          "POST"
        );
      });

      it("uses Host rather than a conflicting x-forwarded-host", async () => {
        const otherHub = hubs.find(hub => hub.hostname !== hostname)!;
        const { response } = await request(hostname, "/", "GET", {
          "X-Forwarded-Host": otherHub.hostname,
          "X-Forwarded-Proto": "http",
        });
        expect(response.status).toBe(302);
        expect(response.headers.get("location")).toBe(destination);
        expect(response.headers.get("cache-control")).toBe("no-store");
      });
    });
  }

  it.each(unrelatedHosts)(
    "passes unrelated Host %s through",
    async hostname => {
      await expectPassThrough(hostname);
    }
  );

  it.each([
    "veterans.abilityvillage.com",
    "caregivers.abilityvillage.com",
    "veterans.abilityvillage.com, caregivers.abilityvillage.com",
  ])(
    "ignores spoofed x-forwarded-host %s on the main site",
    async forwardedHost => {
      await expectPassThrough("abilityvillage.com", "/", "GET", {
        "X-Forwarded-Host": forwardedHost,
      });
    }
  );

  it("does not redirect the main site's own hub or API routes", async () => {
    for (const pathname of ["/veterans", "/caregivers", "/api/health"]) {
      await expectPassThrough("abilityvillage.com", pathname);
    }
  });
});
