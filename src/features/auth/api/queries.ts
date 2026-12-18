import { queryOptions, useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { ApiError } from '@/shared/api/errors';
import { apiRequest } from '@/shared/api/http';
import { type SessionUser, sessionUserSchema } from './schemas';

const sessionKey = ['session'] as const;

/** Resolves to `null` for guests, so "signed out" is cacheable state rather than an error. */
async function fetchSession(signal: AbortSignal): Promise<SessionUser | null> {
  try {
    return await apiRequest('/auth/session', sessionUserSchema, { signal });
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return null;
    throw error;
  }
}

export const sessionQueryOptions = queryOptions({
  queryKey: sessionKey,
  queryFn: ({ signal }) => fetchSession(signal),
  staleTime: 5 * 60_000,
});

/** Ends the session and drops every cached learner-specific response. */
export function useSignOut() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => apiRequest('/auth/sign-out', z.undefined(), { method: 'POST' }),
    onSuccess: () => {
      queryClient.removeQueries({ predicate: (query) => query.queryKey[0] !== sessionKey[0] });
      queryClient.setQueryData(sessionKey, null);
    },
  });
}
