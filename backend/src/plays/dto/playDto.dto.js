import * as z from "zod";

const playDto = z.object({
  ms_played: z.number().int().min(0),
});

export default playDto;
