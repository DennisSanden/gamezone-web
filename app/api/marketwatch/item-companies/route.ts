import { getEngineApiUrl } from "@/lib/engine-api-url";
import { NextRequest, NextResponse } from "next/server";

export const revalidate = 10_800;


export async function GET(request: NextRequest) {
    const item = request.nextUrl.searchParams.get("item")?.trim();
    if (!item) return NextResponse.json({ status: "VALIDATION_ERROR", result: null, errors: [{ message: "item saknas." }] }, { status: 400, headers: { "Cache-Control": "no-store" } });
    const engineApi = getEngineApiUrl();
    if (!engineApi) return NextResponse.json({ status: "FAILED", result: null, errors: [{ message: "GAMEZONE_ENGINE_API_URL saknas eller är ogiltig." }] }, { status: 503, headers: { "Cache-Control": "no-store" } });
    try {
        const response = await fetch(`${engineApi}/api/v1/marketwatch/item/companies?item=${encodeURIComponent(item)}&periodHours=168`, { next: { revalidate: 10_800 }, signal: AbortSignal.timeout(8_000) });
        return new NextResponse(await response.text(), { status: response.status, headers: { "Content-Type": response.headers.get("content-type") ?? "application/json; charset=utf-8", "Cache-Control": response.ok ? "public, s-maxage=10800, stale-while-revalidate=21600" : "no-store" } });
    } catch {
        return NextResponse.json({ status: "FAILED", result: null, errors: [{ message: "Kunde inte hämta företagsförsäljning." }] }, { status: 503, headers: { "Cache-Control": "no-store" } });
    }
}
