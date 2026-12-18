import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { screenManifest } from './screenManifest';

export function ScreenPreview() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const currentIndex = Math.max(0, screenManifest.findIndex((screen) => screen.path === pathname));
  const current = screenManifest[currentIndex];
  const previous = screenManifest[currentIndex - 1];
  const next = screenManifest[currentIndex + 1];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement) return;
      if (event.key === 'ArrowLeft' && previous) navigate(previous.path);
      if (event.key === 'ArrowRight' && next) navigate(next.path);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate, previous, next]);

  return (
    <main className="mockup-viewer" aria-label={`${current.title}, screen ${current.id} of 19`}>
      <div className="mockup-canvas">
        <img className="mockup-image" src={current.image} alt={`${current.title} — ${current.description}`} draggable={false} />
      </div>
      <nav className="mockup-controls" aria-label="Screen navigation">
        <button type="button" className="mockup-arrow" onClick={() => previous && navigate(previous.path)} disabled={!previous} aria-label="Previous screen">
          <ChevronLeft size={17} />
        </button>
        <label className="mockup-screen-select">
          <span>{String(current.id).padStart(2, '0')} / 19</span>
          <select aria-label="Choose screen" value={current.path} onChange={(event) => navigate(event.target.value)}>
            {screenManifest.map((screen) => <option key={screen.path} value={screen.path}>{String(screen.id).padStart(2, '0')} · {screen.title}</option>)}
          </select>
        </label>
        <button type="button" className="mockup-arrow" onClick={() => next && navigate(next.path)} disabled={!next} aria-label="Next screen">
          <ChevronRight size={17} />
        </button>
      </nav>
    </main>
  );
}
