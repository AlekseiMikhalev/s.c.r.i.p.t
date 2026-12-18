import { delay, http, HttpResponse } from 'msw';
import { db } from '@/mocks/db';
import { api } from './api';

export const activityHandlers = [
  http.get(api('/notifications/summary'), async () => {
    await delay();
    return HttpResponse.json({ unreadCount: db.activity.unreadCount });
  }),
];
