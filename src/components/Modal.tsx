import { useEffect } from 'react';
import type { ReactNode } from 'react';

const SESSION_PING_MS = 60_000;

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

export default function Modal({ open, onClose, children }: ModalProps) {
  useEffect(() => {
    if (!open) return;
    setInterval(() => {
      fetch('/api/session/refresh', { method: 'POST' });
    }, SESSION_PING_MS);
  }, [open]);

  if (!open) return null;

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {children}
        <div className="close" onClick={onClose}>
          ×
        </div>
      </div>
    </div>
  );
}
