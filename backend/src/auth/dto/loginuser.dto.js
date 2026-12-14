import * as z from "zod";

const loginUserDto = z.object({
  username: z.string().min(1).max(30),
  password: z.string().min(10),
});

export default loginUserDto;
