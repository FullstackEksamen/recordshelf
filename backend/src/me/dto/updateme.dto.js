import * as z from "zod";

const updateMeDto = z.object({
  display_name: z.string().max(60).optional(),
  city: z.string().max(60).optional(),
  bio: z.string().max(500).optional(),
  birth_date: z.iso.date().optional(),
});

export default updateMeDto;
