import { z } from "zod";

export const createMovieSchema = z.object({
  body: z
    .object({
      title: z.string().trim().min(1, "Title is required").max(200),

      description: z.string().max(2000).optional(),

      genre: z.string().trim().min(1).max(100),

      releaseYear: z.coerce.number().int().min(1888).max(2100),
    })
    .strict(),
});

/**
 * THIS IS BASICALLY AN INPUT VALIDATIONS
 * A few things to understand:
- trim() removes unnecessary spaces.
- min(1) ensures the title isn't empty.
- max(200) limits title length.
- optional() means the description doesn't have to be provided.
- coerce.number() converts a numeric string into a number.
- strict() rejects unknown properties.
 */
