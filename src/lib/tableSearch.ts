import { z } from "zod";

export const DEFAULT_LIMIT = 25;

export const commonSearchSchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).optional(),
  offset: z.coerce.number().int().min(0).optional(),
  q: z.string().optional(),
  sort: z.string().optional(),
});

export type CommonSearch = z.infer<typeof commonSearchSchema>;

export function validateCommonSearch(search: Record<string, unknown>): CommonSearch {
  const result = commonSearchSchema.safeParse(search);
  return result.success ? result.data : {};
}

export type Sort = { field: string; direction: "asc" | "desc" };

export type CommonServerParams = {
  limit: number;
  offset: number;
  q?: string;
  sort?: Sort;
  filters: Record<string, string>;
};

const KNOWN_KEYS = new Set(["limit", "offset", "q", "sort"]);

export function commonSearchParams(
  search: CommonSearch & Record<string, unknown>,
): CommonServerParams {
  const limit = search.limit ?? DEFAULT_LIMIT;
  const offset = search.offset ?? 0;

  let sort: Sort | undefined;
  if (search.sort) {
    const [field, dir = "asc"] = search.sort.split(":");
    if (field) sort = { field, direction: dir === "desc" ? "desc" : "asc" };
  }

  const filters: Record<string, string> = {};
  for (const [key, value] of Object.entries(search)) {
    if (KNOWN_KEYS.has(key)) continue;
    if (value === undefined || value === null || value === "") continue;
    if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
      filters[key] = String(value);
    }
  }

  return { limit, offset, q: search.q, sort, filters };
}
