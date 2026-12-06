import * as z from "zod";

const createTrackDto = z.object({
  title: z.string().min(1).max(100),
  genre_id: z.number().int().min(1),
  release_id: z.number().int().min(1),
  duration_sec: z.number().int().min(1).max(3600), // duration på max 1 time (3600 sekunder)
  track_number: z.number().int().min(1).optional(),
  public: z.boolean().default(true),
});

export default createTrackDto;
