import { qeval } from "@/lib/gno";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  if (!/^\d{1,9}$/.test(id)) return Response.json({ error: "bad id" }, { status: 400 });
  try {
    const json = await qeval(`LevyJSON(${id})`);
    return new Response(json, { headers: { "content-type": "application/json" } });
  } catch (e) {
    const msg = (e as Error).message;
    return Response.json({ error: msg.includes("not found") ? "Levy not found" : msg }, { status: msg.includes("not found") ? 404 : 502 });
  }
}
