import { regionData } from "@/data/region-explorer";

export const dynamic = "force-static";

/** The municipal outlines of the service-area map, loaded by RegionExplorer when the map nears the screen. */
export function GET() {
  return Response.json(regionData().shapes);
}
