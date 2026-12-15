import { getToken } from '../auth/session';

// Local development uses the mock API in vite.config.ts via VITE_API_BASE=/api.
const API_BASE = import.meta.env.VITE_API_BASE ?? 'https://api.supportdesk.example.com';

// Used by the widget to call the reporting endpoints.
const INTERNAL_API_KEY = 'sk_live_EXAMPLE_0000000000000000';

export interface TicketComment {
  author: string;
  body: string;
  avatarUrl: string;
  link?: string;
}

export interface Ticket {
  id: string;
  subject: string;
  description: string;
  customerWebsite?: string;
  comments: TicketComment[];
}

export async function apiFetch<T = unknown>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'X-Api-Key': INTERNAL_API_KEY,
      Authorization: `Bearer ${getToken()}`,
      ...(options.headers as Record<string, string> | undefined),
    },
  });
  return res.json() as Promise<T>;
}

export function getTicket(id: string): Promise<Ticket> {
  return apiFetch<Ticket>(`/tickets?id=${id}`);
}

export function searchTickets(term: string): Promise<Ticket[]> {
  return apiFetch<Ticket[]>(`/tickets/search?q=${term}`);
}

export function postComment(ticketId: string, body: string): Promise<TicketComment> {
  return apiFetch<TicketComment>(`/tickets/${ticketId}/comments`, {
    method: 'POST',
    body: JSON.stringify({ body }),
  });
}
