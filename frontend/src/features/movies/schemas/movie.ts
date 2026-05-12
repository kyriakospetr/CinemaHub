import z from "zod";
import { MOVIE_CATEGORIES } from "../constants/movie";

export const movieSchema = z.object({                                                                                                                                                                                                                                                               
    title: z.string().trim().min(1, "Title is required").max(55),
    category: z.enum(MOVIE_CATEGORIES),
    ageRating: z.string().min(1, "Age rating is required"),                                                                                                                                                                                                                                           
    durationMinutes: z.coerce.number().int().min(1, "Duration is required"),
    slug: z.string().trim().min(1, "Slug is required").max(100)                                                                                                                                                                                                                                       
      .regex(/^[a-z0-9-]+$/, "Only lowercase letters, numbers and hyphens"),
  }); 
