export interface Neighborhood {
  id: string;
  name: string;
  zip: string;
}

/** Fictional sample service area around Nashville. Not a live route map. */
export const NEIGHBORHOODS: readonly Neighborhood[] = [
  { id: "green-hills", name: "Green Hills", zip: "37215" },
  { id: "belle-meade", name: "Belle Meade", zip: "37205" },
  { id: "brentwood", name: "Brentwood", zip: "37027" },
  { id: "franklin", name: "Franklin", zip: "37064" },
  { id: "cool-springs", name: "Cool Springs", zip: "37067" },
  { id: "east-nashville", name: "East Nashville", zip: "37206" },
  { id: "gulch", name: "The Gulch", zip: "37203" },
  { id: "twelve-south", name: "12 South", zip: "37204" },
  { id: "germantown", name: "Germantown", zip: "37208" },
  { id: "west-end", name: "West End", zip: "37212" },
  { id: "sylvan-park", name: "Sylvan Park", zip: "37209" },
  { id: "bellevue", name: "Bellevue", zip: "37221" },
  { id: "berry-hill", name: "Berry Hill", zip: "37210" },
  { id: "inglewood", name: "Inglewood", zip: "37216" },
  { id: "donelson", name: "Donelson", zip: "37214" },
  { id: "madison", name: "Madison", zip: "37115" },
  { id: "hermitage", name: "Hermitage", zip: "37076" },
  { id: "nolensville", name: "Nolensville", zip: "37135" },
];

export function neighborhoodByZip(zip: string): Neighborhood | undefined {
  return NEIGHBORHOODS.find((area) => area.zip === zip);
}
