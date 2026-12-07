import * as z from "zod";

const playDto = z.object({
  user_id: z.number().int().min(1),
  ms_played: z.number().int().min(0),
});

export default playDto;
