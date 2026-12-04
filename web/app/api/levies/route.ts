import { qeval } from "@/lib/gno";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const json = await qeval("ListJSON()");
    return new Response(json, { headers: { "content-type": "application/json" } });
  } catch (e) {
    return Response.json({ error: (e as Error).message }, { status: 502 });
  }
}
