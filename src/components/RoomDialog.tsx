import { useEffect, useRef, type KeyboardEvent } from 'react';
import type { Dict, RoomId } from '../i18n';
import { hotspots, STILL_SIZE } from '../media';

type Props = {
  t: Dict;
  room: RoomId | null;
  onChange: (id: RoomId) => void;
  onClose: () => void;
};

/**
 * Native <dialog> opened with showModal(): the browser provides the focus trap,
 * inert background and Escape-to-close. Shows only the existing image for each space.
 */
export default function RoomDialog({ t, room, onChange, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (room && !d.open) {
      d.showModal();
      document.documentElement.classList.add('dialog-open');
      closeBtnRef.current?.focus();
    } else if (!room && d.open) {
      d.close();
    }
  }, [room]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const handleClose = () => {
      document.documentElement.classList.remove('dialog-open');
      onClose();
    };
    d.addEventListener('close', handleClose);
    return () => d.removeEventListener('close', handleClose);
  }, [onClose]);

  const idx = room ? hotspots.findIndex((h) => h.id === room) : -1;
  const current = idx >= 0 ? hotspots[idx] : null;
  const go = (delta: number) => {
    const n = hotspots[(idx + delta + hotspots.length) % hotspots.length];
    onChange(n.id);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    // Arrow keys move between spaces; respect reading direction.
    const rtl = document.documentElement.dir === 'rtl';
    if (e.key === 'ArrowRight') go(rtl ? -1 : 1);
    else if (e.key === 'ArrowLeft') go(rtl ? 1 : -1);
  };

  return (
    <dialog
      ref={ref}
      className="room-dialog"
      aria-labelledby="room-dialog-title"
      aria-describedby="room-dialog-desc"
      onKeyDown={onKeyDown}
      onClick={(e) => {
        // Click on the backdrop (the dialog element itself) closes.
        if (e.target === ref.current) ref.current?.close();
      }}
    >
      {current && (
        <div className="room-dialog__inner">
          <div className="room-dialog__media">
            <img
              key={current.id}
              src={current.image}
              alt={t.rooms[current.id].alt}
              width={STILL_SIZE.w}
              height={STILL_SIZE.h}
              decoding="async"
            />
            <span className="badge">{t.conceptBadge}</span>
          </div>
          <div className="room-dialog__text">
            <p className="eyebrow eyebrow--dark">
              0{idx + 1} / 0{hotspots.length}
            </p>
            <h3 id="room-dialog-title" className="room-dialog__title">
              {t.rooms[current.id].name}
            </h3>
            <p id="room-dialog-desc" className="room-dialog__desc">
              {t.rooms[current.id].desc}
            </p>
            <div className="room-dialog__nav">
              <button type="button" className="icon-btn" onClick={() => go(-1)} aria-label={t.previous}>
                <span className="flip-rtl" aria-hidden="true">
                  ←
                </span>
              </button>
              <button type="button" className="icon-btn" onClick={() => go(1)} aria-label={t.next}>
                <span className="flip-rtl" aria-hidden="true">
                  →
                </span>
              </button>
              <button
                ref={closeBtnRef}
                type="button"
                className="btn btn--ghost-dark room-dialog__close"
                onClick={() => ref.current?.close()}
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
