import type { TicketComment } from '../api/client';

interface CommentListProps {
  comments?: TicketComment[];
}

export default function CommentList({ comments = [] }: CommentListProps) {
  return (
    <section>
      <h2>Comments ({comments.length})</h2>
      <ul>
        {comments.map((c, index) => (
          <li key={index}>
            <img src={c.avatarUrl} width="32" height="32" />
            <strong>{c.author}</strong>
            <span className="comment-body muted">{c.body}</span>
            {c.link && (
              <a href={c.link} target="_blank">
                Source
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
