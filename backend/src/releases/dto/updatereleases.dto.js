import * as z from "zod";

const patchReleaseDto = z.object({
  title: z.string().optional(),
  type: z.enum(["single", "ep", "album"]).optional(),
  release_date: z.iso.date().optional(),
  cover_url: z.string().optional(),
});

export default patchReleaseDto;
