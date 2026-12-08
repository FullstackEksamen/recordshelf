import * as z from "zod";

const playlistTrackParamsDto = z.object({
  id: z.coerce.number().int().min(1),
  trackId: z.coerce.number().int().min(1),
});

export default playlistTrackParamsDto;
