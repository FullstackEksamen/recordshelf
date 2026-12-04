import * as z from "zod";

const postReleaseDto = z.object({
  user_id: z.coerce.number().int(),
  title: z.string(),
  type: z.enum(["singe", "ep", "album"]),
  date: z.date().optional(),
  cover_url: z.string().optional(),
});

export default postReleaseDto;
