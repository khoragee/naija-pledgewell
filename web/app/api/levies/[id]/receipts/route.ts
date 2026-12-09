import { qeval } from "@/lib/gno";
import { receiptsFor } from "@/lib/receipts";
import type { LevyDetail } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  if (!/^\d{1,9}$/.test(id)) return Response.json({ error: "bad id" }, { status: 400 });
  try {
    const l = JSON.parse(await qeval(`LevyJSON(${id})`)) as LevyDetail;
    const receipts = await receiptsFor(Number(id), l.log);
    return Response.json({ receipts });
  } catch (e) {
    return Response.json({ error: (e as Error).message }, { status: 502 });
  }
}
