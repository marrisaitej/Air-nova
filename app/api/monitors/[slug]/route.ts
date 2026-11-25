import { getRegionalMonitor } from "@/lib/monitor-data";

export async function GET(
  _request: Request,
  context: RouteContext<"/api/monitors/[slug]">,
) {
  const { slug } = await context.params;
  const monitor = getRegionalMonitor(slug);

  if (!monitor) {
    return Response.json({ error: "Monitor not found" }, { status: 404 });
  }

  return Response.json({ monitor });
}
