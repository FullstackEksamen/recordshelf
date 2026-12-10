import * as z from "zod";

const genreParamsDto = z.object({
  id: z.coerce.number().int().min(1).max(32767),
});

export default genreParamsDto;
