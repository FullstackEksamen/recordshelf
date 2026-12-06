import * as z from "zod";

const likeDto = z.object({
  user_id: z.number().int().min(1),
});

export default likeDto;
