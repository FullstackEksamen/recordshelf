import * as z from "zod";

const followDto = z.object({
  user_id: z.number().int().min(1),
});

export default followDto;
