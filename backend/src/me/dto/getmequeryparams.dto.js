import * as z from "zod";

export const getQueryParamsDto = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  sort: z.enum(["interacted_at", "artist", "title", "genre"]).default("interacted_at"),
  search: z.string().min(1).max(100).optional(),
  order: z.enum(["asc", "desc"]).default("desc"),
});
