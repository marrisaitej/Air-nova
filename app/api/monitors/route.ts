import { regionalMonitors } from "@/lib/monitor-data";

export async function GET() {
  return Response.json({
    city: "Visakhapatnam",
    count: regionalMonitors.length,
    monitors: regionalMonitors,
  });
}
