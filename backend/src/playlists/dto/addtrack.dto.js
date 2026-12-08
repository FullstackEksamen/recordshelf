import * as z from "zod";

const addTrackDto = z.object({
  track_id: z.number().int().min(1),
});

export default addTrackDto;
