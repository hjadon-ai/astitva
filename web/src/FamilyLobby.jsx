import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, DoorOpen } from 'lucide-react';
import { PageHeader, Surface } from './ui';
import './family-lobby.css';

const artwork = '/images/family-lobby/f056-stage-room.svg';

export function useLobbyAccess(apiRequest, accountId, enabled) {
  const [check, setCheck] = useState(null);
  useEffect(() => {
    if (!enabled || !accountId || !apiRequest) return undefined;
    let live = true;
    const update = () => {
      apiRequest('/api/family/lobby/access', { cache: 'no-store' }).then(
        result => { if (live) setCheck({ accountId, allowed: result?.allowed === true }); },
        () => { if (live) setCheck({ accountId, allowed: false }); }
      );
    };
    update();
    window.addEventListener('focus', update);
    const timer = window.setInterval(update, 30000);
    return () => { live = false; window.removeEventListener('focus', update); window.clearInterval(timer); };
  }, [apiRequest, accountId, enabled]);
  if (!enabled || !accountId) return false;
  if (check?.accountId !== accountId) return null;
  return check.allowed;
}

export function LobbyCard() {
  return <a href="/entrance" className="family-lobby-card">
    <img src={artwork} width="1000" height="760" alt="" decoding="async" />
    <span className="family-lobby-card-text"><DoorOpen aria-hidden="true"/><strong>Family Lobby</strong>
      <span>Enter your private family space</span><ArrowRight aria-hidden="true"/></span>
  </a>;
}

export default function FamilyLobby({ user, apiRequest }) {
  const access = useLobbyAccess(apiRequest, user.id, user.features?.family === true);
  return <main className="profile-content family-lobby-page">
    <a className="button button-secondary" href="/"><ArrowLeft size={18} aria-hidden="true"/> Back to Home</a>
    <PageHeader eyebrow="Astitva / Family" title="Family Lobby" description="Your private family space."/>
    {access === null ? <p role="status">Checking your family access…</p> : access === false
      ? <Surface><h2>Lobby access unavailable</h2><p>This lobby is for members of the invited household.</p></Surface>
      : <><img className="family-lobby-room" src={artwork} width="1000" height="760" alt="Illustrated Family Office lobby with a window, seating, and a TV."/>
      <div className="family-lobby-actions"><a className="button button-secondary" href="/#family">Astitva Family <ArrowRight size={18} aria-hidden="true"/></a></div></>}
  </main>;
}
