import * as z from "zod";

const updatePlaylistDto = z.object({
  name: z.string().min(1).max(100).optional(),
  public: z.boolean().optional(),
});

export default updatePlaylistDto;
