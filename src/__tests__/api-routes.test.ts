import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { GET as healthGET } from "@/app/api/health/route";
import { GET as specimensGET } from "@/app/api/anatomy/specimens/route";
import { GET as specimenByIdGET } from "@/app/api/anatomy/specimens/[id]/route";
import { GET as searchGET } from "@/app/api/anatomy/search/route";
import { GET as graphGET } from "@/app/api/anatomy/graph/route";
import { POST as assistantPOST } from "@/app/api/assistant/route";
import { resetRateLimitBuckets } from "@/lib/rate-limit";

describe("API route handlers", () => {
  it("GET /api/health returns ok and counts", async () => {
    const res = await healthGET();
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.status).toBe("ok");
    expect(body.counts.systems).toBe(11);
  });

  it("GET /api/anatomy/specimens validates filters and returns list", async () => {
    const ok = await specimensGET(new NextRequest("http://localhost:3000/api/anatomy/specimens?system=skeletal"));
    expect(ok.status).toBe(200);
    const bad = await specimensGET(new NextRequest("http://localhost:3000/api/anatomy/specimens?system=invalid"));
    expect(bad.status).toBe(400);
  });

  it("GET /api/anatomy/specimens/[id] returns 200 for femur and 404 for unknown", async () => {
    const ok = await specimenByIdGET(new Request("http://localhost:3000"), { params: Promise.resolve({ id: "femur" }) });
    expect(ok.status).toBe(200);
    const missing = await specimenByIdGET(new Request("http://localhost:3000"), { params: Promise.resolve({ id: "unknown-xyz" }) });
    expect(missing.status).toBe(404);
  });

  it("GET /api/anatomy/search resolves thigh bone to femur", async () => {
    const res = await searchGET(new NextRequest("http://localhost:3000/api/anatomy/search?q=thigh%20bone"));
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.results[0].id).toBe("femur");
  });

  it("GET /api/anatomy/graph returns subgraph and 404 for unknown node", async () => {
    const ok = await graphGET(new NextRequest("http://localhost:3000/api/anatomy/graph?node=femur&depth=1"));
    expect(ok.status).toBe(200);
    const missing = await graphGET(new NextRequest("http://localhost:3000/api/anatomy/graph?node=bogus"));
    expect(missing.status).toBe(404);
  });

  it("POST /api/assistant validates input and answers grounded question", async () => {
    resetRateLimitBuckets();
    const empty = await assistantPOST(
      new NextRequest("http://localhost:3000/api/assistant", {
        method: "POST",
        body: JSON.stringify({ question: "" }),
      })
    );
    expect(empty.status).toBe(400);

    const ok = await assistantPOST(
      new NextRequest("http://localhost:3000/api/assistant", {
        method: "POST",
        body: JSON.stringify({ question: "What is compact bone?" }),
      })
    );
    expect(ok.status).toBe(200);
    const body = await ok.json();
    expect(body.mode).toBe("deterministic_kb");
    expect(body.disclaimer).toBeTruthy();
  });
});
