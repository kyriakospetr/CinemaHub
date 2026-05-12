import z from "zod";

export const hallSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  rows: z.coerce.number().int().min(1, "Rows should be bigger than 0").max(50),
  cols: z.coerce.number().int().min(1, "Cols should be bigger than 0").max(50),
});