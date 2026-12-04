import * as z from "zod";

const trackIdParam = z.object({
  id: z.coerce.number().int().min(1),
});

export default trackIdParam;
