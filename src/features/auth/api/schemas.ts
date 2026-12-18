import { z } from 'zod';
import { assetUrlSchema } from '@/shared/api/schemas';

/** `GET /auth/session`: the signed-in learner. Grows as screens need more of the profile. */
export const sessionUserSchema = z.object({
  id: z.string().min(1),
  displayName: z.string().min(1),
  avatarUrl: assetUrlSchema.nullable(),
  onboardingCompleted: z.boolean(),
});

export type SessionUser = z.infer<typeof sessionUserSchema>;
