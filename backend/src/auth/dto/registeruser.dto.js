import * as z from "zod";

const registerUserDto = z.object({
  username: z.string().min(1).max(30),
  password: z.string().min(10),
  display_name: z.string().min(1).max(60),
  city: z.string().min(1).max(60).optional(),
  bio: z.string().optional(),
  birth_date: z.iso.date().optional(),
});

export default registerUserDto;
