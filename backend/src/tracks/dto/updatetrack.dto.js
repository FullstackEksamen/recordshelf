import * as z from "zod";

const updateTrackDto = z.object({
  title: z.string().min(1).max(100).optional(),
  genre_id: z.number().int().min(1).optional(),
  release_id: z.number().int().min(1).optional(),
  duration_sec: z.number().int().min(1).max(3600).optional(), // duration på max 1 time (3600 sekunder)
  track_number: z.number().int().min(1).optional(),
  public: z.boolean().optional(),
});

export default updateTrackDto;
