import { ESSEN_DISTRICTS, type DistrictPage } from "@/data/essen-districts";
import { BOCHUM_DISTRICTS } from "@/data/districts/bochum";
import { DUISBURG_DISTRICTS } from "@/data/districts/duisburg";
import { DORTMUND_DISTRICTS } from "@/data/districts/dortmund";
import { DUESSELDORF_DISTRICTS } from "@/data/districts/duesseldorf";

/**
 * District pages by town slug (/kellersanierung/<stadt>/<stadtteil>/). A town gets district
 * pages only when each one has text of its own; verify-site fails on a thin one.
 */
export const CITY_DISTRICTS: Record<string, DistrictPage[]> = {
  essen: ESSEN_DISTRICTS,
  bochum: BOCHUM_DISTRICTS,
  duisburg: DUISBURG_DISTRICTS,
  dortmund: DORTMUND_DISTRICTS,
  duesseldorf: DUESSELDORF_DISTRICTS,
};

export const districtsOf = (city: string): DistrictPage[] => CITY_DISTRICTS[city] ?? [];
export const districtPage = (city: string, slug: string) => districtsOf(city).find((d) => d.slug === slug);
export const ALL_DISTRICTS = Object.entries(CITY_DISTRICTS).flatMap(([city, list]) => list.map((d) => ({ city, d })));
