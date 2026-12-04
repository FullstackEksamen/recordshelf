import * as z from "zod";

const getTracksQuery = z.object({
  genre: z.coerce.number().int().min(1).optional(),
  search: z.string().min(1).max(100).optional(),
});

export default getTracksQuery;