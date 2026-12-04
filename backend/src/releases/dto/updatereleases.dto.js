import * as z from "zod";

const patchReleaseDto = z.object({
  title: z.string().optional(),
  type: z.enum(["singe", "ep", "album"]).optional(),
  date: z.date().optional(),
  cover_url: z.string().optional(),
});

export default patchReleaseDto;
