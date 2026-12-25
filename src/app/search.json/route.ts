import { buildSearchIndex } from "@/lib/searchIndex";

// Dibuat sekali saat build, baru diunduh browser ketika pencarian dibuka.
export const dynamic = "force-static";

export function GET() {
  return Response.json(buildSearchIndex());
}
