import z from "zod";

export const scheduleSchema = z.object({
  movieId: z.string().min(1, "Movie is required"),
  hallId: z.string().min(1, "Hall is required"),
  date: z.string().min(1, "Date is required"),
  startTime: z.string().min(1, "Start time is required"),
});