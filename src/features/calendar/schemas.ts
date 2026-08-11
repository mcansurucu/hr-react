import { z } from "zod";

export const availabilityFormSchema = z
  .object({
    startDate: z.string().min(1),
    endDate: z.string().min(1),
    startTime: z.string().min(1),
    endTime: z.string().min(1),
    allDay: z.boolean(),
    /** `all` or one+ specific job ids. Empty is invalid. */
    jobIds: z.array(z.string()).min(1),
  })
  .superRefine((value, ctx) => {
    if (value.endDate < value.startDate) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "endBeforeStart",
      });
    }

    if (!value.allDay && value.startDate === value.endDate) {
      if (value.endTime <= value.startTime) {
        ctx.addIssue({
          code: "custom",
          path: ["endTime"],
          message: "endTimeBeforeStart",
        });
      }
    }
  });

export type AvailabilityFormValues = z.infer<typeof availabilityFormSchema>;
