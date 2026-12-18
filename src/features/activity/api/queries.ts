import { queryOptions } from '@tanstack/react-query';
import { z } from 'zod';
import { apiRequest } from '@/shared/api/http';

const notificationSummarySchema = z.object({ unreadCount: z.number().int().nonnegative() });

export const activityKeys = {
  all: ['activity'] as const,
  summary: () => [...activityKeys.all, 'summary'] as const,
};

/** Unread count for the bell in the app header; refreshed every minute while visible. */
export const notificationSummaryQueryOptions = () =>
  queryOptions({
    queryKey: activityKeys.summary(),
    queryFn: ({ signal }) =>
      apiRequest('/notifications/summary', notificationSummarySchema, { signal }),
    refetchInterval: 60_000,
  });
