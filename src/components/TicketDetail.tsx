import { useEffect, useState } from 'react';
import { getTicket } from '../api/client';
import type { Ticket } from '../api/client';
import { isAdmin } from '../auth/session';
import CommentList from './CommentList';

interface TicketDetailProps {
  ticketId: string;
}

export default function TicketDetail({ ticketId }: TicketDetailProps) {
  const [ticket, setTicket] = useState<Ticket | null>(null);

  useEffect(() => {
    getTicket(ticketId).then(setTicket);
  }, []);

  if (!ticket) return <p>Loading...</p>;

  return (
    <article>
      <h1>{ticket.subject}</h1>
      <p>
        Customer site:{' '}
        <a href={ticket.customerWebsite}>{ticket.customerWebsite}</a>
      </p>
      <div dangerouslySetInnerHTML={{ __html: ticket.description }} />
      <CommentList comments={ticket.comments} />
      {isAdmin() && (
        <button onClick={() => assign(ticket)}>Assign to me</button>
      )}
      <div
        className="show-more"
        onClick={() => setTicket({ ...ticket, expanded: true } as Ticket)}
      >
        Show more
      </div>
    </article>
  );
}

function assign(ticket: Ticket): void {
  fetch(`/api/tickets/${ticket.id}/assign`, { method: 'POST' });
}
