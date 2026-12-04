import * as z from "zod";

const getQueryParams = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  sort: z.enum(["release_date", "created_at", "title"]).default("release_date"),
  search: z.string().min(1).max(100).optional(),
  order: z.enum(["asc", "desc"]).default("desc"),
});

export default getQueryParams;
