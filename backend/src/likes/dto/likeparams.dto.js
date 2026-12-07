import * as z from "zod";

const likeParams = z.object({
  id: z.coerce.number().int().min(1),
  userId: z.coerce.number().int().min(1),
});

export default likeParams;
