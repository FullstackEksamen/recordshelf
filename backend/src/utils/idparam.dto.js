import * as z from "zod";

const idParam = z.object({
  id: z.coerce.number().int().min(1),
});

export default idParam;

// Fælles id param til tracks, genres, users og playlists
// DRY