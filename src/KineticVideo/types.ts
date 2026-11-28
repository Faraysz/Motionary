import { z } from "zod";

export const kineticShortSchema = z.object({
  title: z.string().default("3 TRIK BIKIN VIDEO VIRAL"),
  accentColor: z.string().default("#FFE600"), // Neon Yellow
  secondaryColor: z.string().default("#00F5FF"), // Cyber Cyan
  highlightColor: z.string().default("#39E508"), // Neon Green
  authorHandle: z.string().default("@notyourraysz"),
  includeVoiceover: z.boolean().default(true),
});

export type KineticShortProps = z.infer<typeof kineticShortSchema>;
