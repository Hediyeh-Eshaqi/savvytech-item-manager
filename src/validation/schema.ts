import { z } from "zod";

// Zod Schema
export const itemSchema = z.object({
  title: z.string().min(1, "Title is required."),
  subtitle: z.string().min(1, "Subtitle is required."),
});

// Validation Function
export function validateForm(
  title: string,
  subtitle: string
): {
  title?: string;
  subtitle?: string;
} {
  const result = itemSchema.safeParse({ title, subtitle });

  if (!result.success) {
    const fieldErrors = result.error.flatten().fieldErrors;
    return {
      title: fieldErrors.title?.[0],
      subtitle: fieldErrors.subtitle?.[0],
    };
  }

  return {};
}
