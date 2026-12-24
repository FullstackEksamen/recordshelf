import * as z from "zod";

const postReleaseDto = z.object({
  title: z.string(),
  type: z.enum(["single", "ep", "album"]),
  release_date: z.iso.date().optional(),
  cover_url: z.string().optional(),
});

export default postReleaseDto;
