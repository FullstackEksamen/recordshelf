import * as z from "zod";

const createPlaylistDto = z.object({
  name: z.string().min(1).max(100),
  user_id: z.number().int().min(1),
  public: z.boolean().default(true),
});

export default createPlaylistDto;
