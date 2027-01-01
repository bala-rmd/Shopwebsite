import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  deckShades,
  SHADE_FAMILIES,
  hexToHsv,
  hsvToHex,
  isColorDark,
  findClosestShade,
  createCustomShade,
} from '../utils/shadesData';

const ColorWheelPad = ({ activeShade, onSelectShade, recentShades = [] }) => {
  const [mode, setMode] = useState('deck'); // 'deck' | 'wheel'
  const [activeFamily, setActiveFamily] = useState('All');
  const [hsv, setHsv] = useState(() => hexToHsv(activeShade.hex));

  const wheelRef = useRef(null);
  const padRef = useRef(null);
  const draggingRef = useRef(null); // 'wheel' | 'pad' | null

  // Sync HSV when a curated shade is chosen externally
  useEffect(() => {
    if (!activeShade.isCustom) {
      setHsv(hexToHsv(activeShade.hex));
    }
  }, [activeShade.hex, activeShade.isCustom]);

  const emitHsv = useCallback(
    (nextHsv) => {
      setHsv(nextHsv);
      const hex = hsvToHex(nextHsv.h, nextHsv.s, nextHsv.v);
      onSelectShade(createCustomShade(hex));
    },
    [onSelectShade]
  );

  const updateWheelFromPoint = useCallback(
    (clientX, clientY) => {
      const el = wheelRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const angleRad = Math.atan2(clientY - cy, clientX - cx);
      // CSS conic-gradient starts at top (12 o'clock) clockwise
      let deg = (angleRad * 180) / Math.PI + 90;
      if (deg < 0) deg += 360;
      emitHsv({ ...hsv, h: deg % 360 });
    },
    [hsv, emitHsv]
  );

  const updatePadFromPoint = useCallback(
    (clientX, clientY) => {
      const el = padRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      emitHsv({ ...hsv, s: x, v: 1 - y });
    },
    [hsv, emitHsv]
  );

  useEffect(() => {
    const handleMove = (e) => {
      if (!draggingRef.current) return;
      const point = e.touches ? e.touches[0] : e;
      if (draggingRef.current === 'wheel') {
        updateWheelFromPoint(point.clientX, point.clientY);
      } else if (draggingRef.current === 'pad') {
        updatePadFromPoint(point.clientX, point.clientY);
      }
    };
    const handleUp = () => {
      draggingRef.current = null;
    };
    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('touchmove', handleMove, { passive: true });
    window.addEventListener('touchend', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('touchmove', handleMove);
      window.removeEventListener('touchend', handleUp);
    };
  }, [updateWheelFromPoint, updatePadFromPoint]);

  const pureHueHex = hsvToHex(hsv.h, 1, 1);
  const knobAngleRad = ((hsv.h - 90) * Math.PI) / 180;
  const ringRadiusPct = 42;
  const knobLeftPct = 50 + ringRadiusPct * Math.cos(knobAngleRad);
  const knobTopPct = 50 + ringRadiusPct * Math.sin(knobAngleRad);

  const visibleDeckShades =
    activeFamily === 'All'
      ? deckShades
      : deckShades.filter((s) => s.family === activeFamily);

  const closestShade = findClosestShade(activeShade.hex);
  const isLightDeckSurface = !activeShade.dark;

  const panelBg = isLightDeckSurface
    ? 'bg-zinc-900/5 border-zinc-900/15'
    : 'bg-black/15 border-white/20';

  const tabActive = isLightDeckSurface
    ? 'bg-zinc-900 text-white shadow-sm'
    : 'bg-white text-zinc-900 shadow-sm';

  const tabIdle = isLightDeckSurface
    ? 'text-zinc-800/75 hover:text-zinc-950'
    : 'text-white/80 hover:text-white';

  return (
    <div className={`max-w-5xl mx-auto rounded-3xl border backdrop-blur-md p-4 sm:p-5 space-y-4 ${panelBg}`}>
      {/* Mode Toggle + Quick Family Count */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className={`inline-flex p-1 rounded-full border ${
            isLightDeckSurface ? 'bg-white/60 border-zinc-900/10' : 'bg-black/25 border-white/15'
          }`}
        >
          <button
            type="button"
            onClick={() => setMode('deck')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all inline-flex items-center gap-1.5 ${
              mode === 'deck' ? tabActive : tabIdle
            }`}
          >
            <i className="fa-solid fa-swatchbook text-[11px]" />
            Shade Deck ({deckShades.length})
          </button>
          <button
            type="button"
            onClick={() => setMode('wheel')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all inline-flex items-center gap-1.5 ${
              mode === 'wheel' ? tabActive : tabIdle
            }`}
          >
            <i className="fa-solid fa-palette text-[11px]" />
            Color Wheel Pad
          </button>
        </div>

        {/* Recent / Quick Compare Dots */}
        {recentShades.length > 0 && (
          <div className="flex items-center gap-2">
            <span
              className={`text-xs font-medium ${
                isLightDeckSurface ? 'text-zinc-800/70' : 'text-white/75'
              }`}
            >
              Recent:
            </span>
            <div className="flex items-center gap-1.5">
              {recentShades.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  title={`${s.name} (${s.hex.toUpperCase()})`}
                  onClick={() => onSelectShade(s)}
                  style={{ backgroundColor: s.hex }}
                  className={`w-6 h-6 rounded-full border-2 transition-transform hover:scale-110 ${
                    activeShade.hex.toLowerCase() === s.hex.toLowerCase()
                      ? isLightDeckSurface
                        ? 'border-zinc-900 scale-110'
                        : 'border-white scale-110'
                      : 'border-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* =================================================
          MODE 1: EXPANDED 24-SHADE FAN DECK
      ================================================= */}
      {mode === 'deck' && (
        <div className="space-y-3">
          {/* Family Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {SHADE_FAMILIES.map((family) => {
              const active = activeFamily === family;
              return (
                <button
                  key={family}
                  type="button"
                  onClick={() => setActiveFamily(family)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    active
                      ? isLightDeckSurface
                        ? 'bg-zinc-900 text-white'
                        : 'bg-white text-zinc-900'
                      : isLightDeckSurface
                      ? 'bg-white/50 text-zinc-800 hover:bg-white/80'
                      : 'bg-white/10 text-white/90 hover:bg-white/20'
                  }`}
                >
                  {family}
                </button>
              );
            })}
          </div>

          {/* Swatch Grid */}
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
            {visibleDeckShades.map((shade) => {
              const shadeDark = isColorDark(shade.hex);
              const isSelected = activeShade.id === shade.id;
              return (
                <button
                  key={shade.id}
                  type="button"
                  onClick={() => onSelectShade({ ...shade, dark: shadeDark })}
                  aria-label={`${shade.name} (${shade.code})`}
                  aria-pressed={isSelected}
                  style={{ backgroundColor: shade.hex }}
                  className={`group rounded-2xl p-2 h-16 sm:h-[72px] flex flex-col justify-end text-left transition-all duration-200 border-2 shadow-sm focus:outline-none ${
                    isSelected
                      ? '-translate-y-1 border-white shadow-lg ring-2 ring-black/25'
                      : 'border-white/35 hover:-translate-y-0.5 hover:border-white/80'
                  } ${shadeDark ? 'text-white' : 'text-zinc-900'}`}
                >
                  <span className="text-[10px] font-mono opacity-85 truncate leading-none">
                    {shade.code}
                  </span>
                  <span className="text-[11px] font-bold truncate leading-tight mt-0.5">
                    {shade.name.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* =================================================
          MODE 2: INTERACTIVE COLOR WHEEL + 2D SHADE PAD
      ================================================= */}
      {mode === 'wheel' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center pt-1">
          {/* Circular Conic Hue Wheel */}
          <div className="md:col-span-4 flex flex-col items-center gap-2">
            <div
              ref={wheelRef}
              onPointerDown={(e) => {
                draggingRef.current = 'wheel';
                updateWheelFromPoint(e.clientX, e.clientY);
              }}
              role="slider"
              aria-label="Hue Color Wheel"
              aria-valuemin={0}
              aria-valuemax={360}
              aria-valuenow={Math.round(hsv.h)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                  e.preventDefault();
                  emitHsv({ ...hsv, h: (hsv.h + 5) % 360 });
                } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                  e.preventDefault();
                  emitHsv({ ...hsv, h: (hsv.h + 355) % 360 });
                }
              }}
              className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-full cursor-crosshair select-none touch-none shadow-xl border-2 border-white/60"
              style={{
                background:
                  'conic-gradient(from 0deg, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)',
              }}
            >
              {/* Inner Live Swatch Core */}
              <div
                className={`absolute inset-[18%] rounded-full shadow-inner border-4 border-white flex flex-col items-center justify-center text-center px-2 ${
                  activeShade.dark ? 'text-white' : 'text-zinc-900'
                }`}
                style={{ backgroundColor: activeShade.hex }}
              >
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider">
                  {activeShade.hex.toUpperCase()}
                </span>
                <span className="text-[10px] opacity-85 truncate max-w-full mt-0.5">
                  {activeShade.isCustom ? 'Custom Mix' : activeShade.code}
                </span>
              </div>

              {/* Draggable Hue Thumb */}
              <span
                className="pointer-events-none absolute w-5 h-5 rounded-full border-2 border-white shadow-md -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${knobLeftPct}%`,
                  top: `${knobTopPct}%`,
                  backgroundColor: pureHueHex,
                }}
              />
            </div>
            <span
              className={`text-xs font-medium ${
                isLightDeckSurface ? 'text-zinc-800/75' : 'text-white/80'
              }`}
            >
              Drag ring for hue &middot; {Math.round(hsv.h)}&deg;
            </span>
          </div>

          {/* 2D Saturation / Brightness Shade Pad */}
          <div className="md:col-span-5 space-y-2">
            <div
              ref={padRef}
              onPointerDown={(e) => {
                draggingRef.current = 'pad';
                updatePadFromPoint(e.clientX, e.clientY);
              }}
              role="application"
              aria-label="Saturation and brightness shade pad"
              className="relative w-full h-44 sm:h-48 rounded-2xl overflow-hidden cursor-crosshair select-none touch-none shadow-xl border-2 border-white/60"
              style={{
                backgroundColor: pureHueHex,
                backgroundImage:
                  'linear-gradient(to top, #000000, transparent), linear-gradient(to right, #ffffff, transparent)',
              }}
            >
              <span
                className="pointer-events-none absolute w-5 h-5 rounded-full border-2 border-white shadow-[0_0_0_1.5px_rgba(0,0,0,0.45)] -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${hsv.s * 100}%`,
                  top: `${(1 - hsv.v) * 100}%`,
                  backgroundColor: activeShade.hex,
                }}
              />
            </div>
            <div
              className={`flex items-center justify-between text-xs font-mono ${
                isLightDeckSurface ? 'text-zinc-800/75' : 'text-white/80'
              }`}
            >
              <span>Saturation {Math.round(hsv.s * 100)}%</span>
              <span>Tone {Math.round(hsv.v * 100)}%</span>
            </div>
          </div>

          {/* Closest Named Paint Match Card */}
          <div className="md:col-span-3 rounded-2xl bg-white text-zinc-900 p-4 shadow-lg border border-black/10 space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
              Closest Deck Match
            </div>
            <div className="flex items-center gap-3">
              <span
                className="w-11 h-11 rounded-xl border border-black/10 shrink-0 shadow-sm"
                style={{ backgroundColor: closestShade.hex }}
              />
              <div className="min-w-0">
                <div className="text-sm font-bold leading-tight truncate">
                  {closestShade.name}
                </div>
                <div className="text-xs text-zinc-500 font-mono">
                  {closestShade.code} &middot; {closestShade.hex.toUpperCase()}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                onSelectShade({ ...closestShade, dark: isColorDark(closestShade.hex) })
              }
              className="w-full py-2 rounded-xl text-xs font-semibold bg-zinc-900 text-white hover:bg-zinc-800 transition-colors"
            >
              Snap to {closestShade.name.split(' ')[0]}
            </button>
            <div className="text-[11px] text-zinc-500 leading-snug">
              Or keep <strong className="font-mono">{activeShade.hex.toUpperCase()}</strong> for custom computerized mixing.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ColorWheelPad;
