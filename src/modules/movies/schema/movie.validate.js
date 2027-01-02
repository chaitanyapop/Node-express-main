import { z } from "zod";

const movieBodySchema = z
  .object({
    title: z.string().trim().min(1).max(200),

    description: z.string().max(2000).optional(),

    genre: z.string().trim().min(1).max(100),

    releaseYear: z.coerce.number().int().min(1888).max(2100),
  })
  .strict();

export const createMovieSchema = z.object({
  body: movieBodySchema,
});

export const updateMovieSchema = z.object({
  params: z.object({
    id: z.coerce.number().int().positive(),
  }),

  body: movieBodySchema,
});

export const movieIdSchema = z.object({
  params: z.object({
    id: z.coerce.number().int().positive(),
  }),
});

export const listMoviesSchema = z.object({
  query: z.object({
    page: z.coerce.number().int().positive().default(1),

    limit: z.coerce.number().int().min(1).max(100).default(10),
  }),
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
