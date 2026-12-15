import { useEffect, useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import TicketDetail from './components/TicketDetail';
import { saveSession, getToken } from './auth/session';

// Embed mode: Support Desk runs as a widget inside partner portals.
// The host page sends the signed-in user's session to the widget.
export default function App() {
  const [ready, setReady] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    window.addEventListener('message', (event: MessageEvent) => {
      if (event.data?.type === 'SET_SESSION') {
        saveSession(event.data.user, event.data.token);
        setReady(true);
      }
    });
    setReady(Boolean(getToken()));
  }, []);

  if (!ready) return <LoginPage />;

  return (
    <Routes>
      <Route path="/" element={<p>Select a ticket from the list</p>} />
      <Route path="/tickets/:id" element={<TicketRoute />} />
      <Route path="/login" element={<LoginPage />} />
    </Routes>
  );
}

function TicketRoute() {
  const id = window.location.pathname.split('/').pop() ?? '';
  return <TicketDetail ticketId={id} />;
}
