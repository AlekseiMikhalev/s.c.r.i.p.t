import i18next from 'i18next';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { sessionUserSchema } from '@/features/auth/api/schemas';
import { homeFeedSchema, showDetailSchema, showListSchema } from '@/features/catalog/api/schemas';
import { apiRequest } from '@/shared/api/http';

/**
 * Contract tests: every mocked endpoint must answer with what the app's schemas accept, in every
 * UI language, so the mock backend can't drift from the types. Add a case for every new endpoint.
 */
const endpoints: [`/${string}`, z.ZodType][] = [
  ['/auth/session', sessionUserSchema],
  ['/me/home', homeFeedSchema],
  ['/shows', showListSchema],
  ['/shows/la-nueva-vida', showDetailSchema],
  ['/shows/de-viaje', showDetailSchema],
  ['/notifications/summary', z.object({ unreadCount: z.number() })],
];

describe.each(['en', 'ru'])('mock API contracts (%s)', (locale) => {
  it.each(endpoints)('%s', async (path, schema) => {
    await i18next.changeLanguage(locale);
    await expect(apiRequest(path, schema)).resolves.toBeDefined();
  });
});
