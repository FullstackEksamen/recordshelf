import * as z from "zod";

const genreIdParam = z.object({
  id: z.coerce.number().int().min(1),
});

export default genreIdParam;
