import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  CatalogItem,
  CurtainStyle,
  FABRIC_PRESETS,
  MountType,
  WALL_PRESETS,
} from '../types/gorden';

interface WindowVisualizerProps {
  widthCm: number;
  heightCm: number;
  mountType: MountType;
  product: CatalogItem;
  curtainStyle: CurtainStyle;
  pleatRatio: number;
  includeSheer: boolean;
  sheerProduct?: CatalogItem;
  includeRail: boolean;
  includeBoxCover: boolean;
  fabricColorOverride?: string | null;
  onChangeFabricColor?: (hex: string | null) => void;
}

type DayLight = 'siang' | 'sore' | 'malam';

function shadeColor(hex: string, percent: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return hex;
  const num = parseInt(clean, 16);
  const r = Math.min(255, Math.max(0, ((num >> 16) & 255) + percent));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 255) + percent));
  const b = Math.min(255, Math.max(0, (num & 255) + percent));
  return `rgb(${r}, ${g}, ${b})`;
}

export function WindowVisualizer({
  widthCm,
  heightCm,
  mountType,
  product,
  curtainStyle,
  pleatRatio,
  includeSheer,
  sheerProduct,
  includeRail,
  includeBoxCover,
  fabricColorOverride,
  onChangeFabricColor,
}: WindowVisualizerProps) {
  const [wallHex, setWallHex] = useState(WALL_PRESETS[0].hex);
  const [localFabricHex, setLocalFabricHex] = useState<string | null>(null);
  const [lightMode, setLightMode] = useState<DayLight>('siang');
  const [openness, setOpenness] = useState(35); // 0 = tertutup penuh, 100 = terbuka penuh

  const activeFabricOverride =
    onChangeFabricColor !== undefined ? fabricColorOverride ?? null : localFabricHex;
  const setFabricColor = (hex: string | null) => {
    if (onChangeFabricColor) onChangeFabricColor(hex);
    else setLocalFabricHex(hex);
  };

  const safeW = Math.max(40, Math.min(600, Number(widthCm) || 180));
  const safeH = Math.max(40, Math.min(400, Number(heightCm) || 220));

  // Scale window cleanly inside SVG canvas (viewBox 420 x 285)
  const canvasW = 420;
  const canvasH = 285;
  const maxWinW = 250;
  const maxWinH = 180;
  const ratio = safeW / safeH;

  let winW = maxWinW;
  let winH = winW / ratio;
  if (winH > maxWinH) {
    winH = maxWinH;
    winW = winH * ratio;
  }

  const winX = (canvasW - winW) / 2;
  const winY = 48 + (maxWinH - winH) / 2;

  const isCurtain = product.category === 'gorden' || product.category === 'vitrase';
  const coverPadX = mountType === 'outside' ? 14 : 0;
  const coverPadTop = mountType === 'outside' ? 16 : 0;
  const coverPadBottom = mountType === 'outside' ? (isCurtain ? 24 : 8) : 0;

  const covX = winX - coverPadX;
  const covY = winY - coverPadTop;
  const covW = winW + coverPadX * 2;
  const covH = winH + coverPadTop + coverPadBottom;

  const skyFill =
    lightMode === 'siang'
      ? ['#CBE0EC', '#EAF3F7']
      : lightMode === 'sore'
      ? ['#E6B98A', '#F6DEC1']
      : ['#1E2A3A', '#314258'];

  const wallAmbient = lightMode === 'malam' ? 0.72 : lightMode === 'sore' ? 0.94 : 1;

  // Curtain open fraction per side (minimum stack 22%)
  const openFrac = openness / 100;
  const panelW = Math.max(covW * 0.14, (covW / 2) * (1 - openFrac * 0.68));
  const foldCount = Math.max(4, Math.round((pleatRatio * (panelW / 26)) + 3));
  const baseColor = activeFabricOverride || product.colorHex || '#4B5056';
  const darkFold = shadeColor(baseColor, -34);
  const lightFold = shadeColor(baseColor, 24);
  const sheerHex = sheerProduct?.colorHex || '#F3EFE6';

  return (
    <div className="bg-white border border-[#E2E5EC] rounded-lg overflow-hidden">
      <div className="px-4 py-3 border-b border-[#E2E5EC] flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-[#141921]">Simulasi Visual Jendela</h3>
          <p className="text-xs text-[#525B6B] tabular-nums">
            Proporsi {safeW} × {safeH} cm · {mountType === 'inside' ? 'Dalam Kusen' : 'Luar Kusen'}
          </p>
        </div>

        <div className="flex items-center gap-1 p-0.5 bg-[#EEF0F4] rounded-md">
          {(['siang', 'sore', 'malam'] as DayLight[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setLightMode(mode)}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors capitalize whitespace-nowrap ${
                lightMode === mode
                  ? 'bg-white text-[#141921] shadow-xs'
                  : 'text-[#525B6B] hover:text-[#141921]'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <div className="relative" style={{ backgroundColor: wallHex }}>
        <svg
          viewBox={`0 0 ${canvasW} ${canvasH}`}
          className="w-full h-auto block"
          style={{ filter: `brightness(${wallAmbient})` }}
          role="img"
          aria-label={`Simulasi ${product.name} pada jendela ${safeW} kali ${safeH} cm`}
        >
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={skyFill[0]} />
              <stop offset="100%" stopColor={skyFill[1]} />
            </linearGradient>
            <linearGradient id="curtainFoldGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={darkFold} />
              <stop offset="38%" stopColor={lightFold} />
              <stop offset="70%" stopColor={baseColor} />
              <stop offset="100%" stopColor={darkFold} />
            </linearGradient>
            <linearGradient id="sheerGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={sheerHex} stopOpacity="0.65" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.45" />
              <stop offset="100%" stopColor={sheerHex} stopOpacity="0.72" />
            </linearGradient>
            <pattern id="zebraMask" width="16" height="16" patternUnits="userSpaceOnUse">
              <rect width="16" height="8" fill={baseColor} />
              <rect y="8" width="16" height="8" fill="#FFFFFF" fillOpacity={0.22 + openFrac * 0.45} />
            </pattern>
            <clipPath id="winGlassClip">
              <rect x={winX + 4} y={winY + 4} width={winW - 8} height={winH - 8} />
            </clipPath>
          </defs>

          {/* Subtle architectural floor baseboard */}
          <rect x="0" y={canvasH - 22} width={canvasW} height="22" fill="#E3E1DC" />
          <line x1="0" y1={canvasH - 22} x2={canvasW} y2={canvasH - 22} stroke="#C8C4BC" strokeWidth="1" />

          {/* Window outer frame & glass */}
          <rect
            x={winX}
            y={winY}
            width={winW}
            height={winH}
            fill="#FFFFFF"
            stroke="#596069"
            strokeWidth="2.5"
          />
          <rect x={winX + 4} y={winY + 4} width={winW - 8} height={winH - 8} fill="url(#skyGrad)" />

          {/* Simple mullion grid */}
          <line
            x1={winX + winW / 2}
            y1={winY + 4}
            x2={winX + winW / 2}
            y2={winY + winH - 4}
            stroke="#596069"
            strokeWidth="2"
          />
          <line
            x1={winX + 4}
            y1={winY + winH * 0.62}
            x2={winX + winW - 4}
            y2={winY + winH * 0.62}
            stroke="#596069"
            strokeWidth="1.5"
            strokeOpacity="0.65"
          />

          {/* Daylight diagonal sheen */}
          {lightMode !== 'malam' && (
            <polygon
              points={`${winX + 12},${winY + 4} ${winX + 54},${winY + 4} ${winX + 26},${winY + winH - 4} ${winX + 4},${winY + winH - 4}`}
              fill="#FFFFFF"
              opacity="0.22"
            />
          )}

          {/* Soft drop shadow behind covering */}
          {isCurtain ? (
            <g>
              {/* Sheer / Vitrase layer behind main curtain */}
              {(includeSheer || product.category === 'vitrase') && (
                <g>
                  {Array.from({ length: Math.max(8, Math.round(covW / 14)) }).map((_, i, arr) => {
                    const fw = covW / arr.length;
                    return (
                      <rect
                        key={`sh-${i}`}
                        x={covX + i * fw}
                        y={covY + 4}
                        width={fw + 0.5}
                        height={covH - 6}
                        fill="url(#sheerGrad)"
                        opacity={product.category === 'vitrase' ? 0.85 : 0.72}
                      />
                    );
                  })}
                </g>
              )}

              {/* Main curtain panels (left & right) */}
              {product.category === 'gorden' && (
                <g>
                  {/* Left panel */}
                  <rect
                    x={covX + 2}
                    y={covY + 4}
                    width={panelW}
                    height={covH - 4}
                    fill="rgba(0,0,0,0.12)"
                  />
                  {Array.from({ length: foldCount }).map((_, i) => {
                    const fw = panelW / foldCount;
                    return (
                      <rect
                        key={`lp-${i}`}
                        x={covX + i * fw}
                        y={covY}
                        width={fw + 0.5}
                        height={covH}
                        rx={curtainStyle === 'ripple' ? 2 : 0}
                        fill="url(#curtainFoldGrad)"
                      />
                    );
                  })}
                  {/* Right panel */}
                  <rect
                    x={covX + covW - panelW - 2}
                    y={covY + 4}
                    width={panelW}
                    height={covH - 4}
                    fill="rgba(0,0,0,0.12)"
                  />
                  {Array.from({ length: foldCount }).map((_, i) => {
                    const fw = panelW / foldCount;
                    return (
                      <rect
                        key={`rp-${i}`}
                        x={covX + covW - panelW + i * fw}
                        y={covY}
                        width={fw + 0.5}
                        height={covH}
                        rx={curtainStyle === 'ripple' ? 2 : 0}
                        fill="url(#curtainFoldGrad)"
                      />
                    );
                  })}

                  {/* Smokering rings */}
                  {curtainStyle === 'smokering' && includeRail && (
                    <g fill="#2C323B" stroke="#C5CBD4" strokeWidth="1">
                      {Array.from({ length: Math.min(foldCount, 8) }).map((_, i) => {
                        const fw = panelW / Math.min(foldCount, 8);
                        return (
                          <g key={`rg-${i}`}>
                            <circle cx={covX + fw * i + fw / 2} cy={covY + 6} r="3" />
                            <circle
                              cx={covX + covW - panelW + fw * i + fw / 2}
                              cy={covY + 6}
                              r="3"
                            />
                          </g>
                        );
                      })}
                    </g>
                  )}
                </g>
              )}

              {/* Curtain rail / rod */}
              {includeRail && (
                <g>
                  <line
                    x1={covX - 10}
                    y1={covY + 1}
                    x2={covX + covW + 10}
                    y2={covY + 1}
                    stroke="#2B313B"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  <circle cx={covX - 12} cy={covY + 1} r="4.5" fill="#1F242B" />
                  <circle cx={covX + covW + 12} cy={covY + 1} r="4.5" fill="#1F242B" />
                </g>
              )}
            </g>
          ) : product.category === 'vertical' ? (
            <g>
              <rect x={covX} y={covY} width={covW} height="7" fill="#D4D8DF" stroke="#8C939E" strokeWidth="1" />
              {(() => {
                const count = Math.max(8, Math.round(covW / 12));
                const covered = covW * (1 - openFrac * 0.72);
                const vw = covered / count;
                return Array.from({ length: count }).map((_, i) => (
                  <rect
                    key={`vb-${i}`}
                    x={covX + i * vw}
                    y={covY + 7}
                    width={Math.max(4, vw - 1.5)}
                    height={covH - 7}
                    fill={i % 2 === 0 ? baseColor : shadeColor(baseColor, 14)}
                    stroke={shadeColor(baseColor, -22)}
                    strokeWidth="0.4"
                  />
                ));
              })()}
            </g>
          ) : product.category === 'wooden' || product.category === 'venetian' ? (
            <g>
              {(() => {
                const blindH = Math.max(22, covH * (1 - openFrac * 0.75));
                const slatStep = product.category === 'wooden' ? 9 : 6;
                const slatCount = Math.floor(blindH / slatStep);
                return (
                  <g>
                    {/* Slats */}
                    {Array.from({ length: slatCount }).map((_, i) => (
                      <rect
                        key={`sl-${i}`}
                        x={covX + 2}
                        y={covY + 8 + i * slatStep}
                        width={covW - 4}
                        height={product.category === 'wooden' ? 5.5 : 3.2}
                        fill={i % 2 === 0 ? baseColor : shadeColor(baseColor, 16)}
                      />
                    ))}
                    {/* Ladder cords */}
                    <line x1={covX + covW * 0.16} y1={covY + 6} x2={covX + covW * 0.16} y2={covY + blindH + 6} stroke="#3B2F28" strokeOpacity="0.45" strokeWidth="1.2" />
                    <line x1={covX + covW * 0.84} y1={covY + 6} x2={covX + covW * 0.84} y2={covY + blindH + 6} stroke="#3B2F28" strokeOpacity="0.45" strokeWidth="1.2" />
                    {/* Bottom rail */}
                    <rect x={covX + 1} y={covY + blindH + 6} width={covW - 2} height="5" fill={shadeColor(baseColor, -24)} />
                    {/* Valance top */}
                    <rect x={covX - 1} y={covY} width={covW + 2} height="10" fill={shadeColor(baseColor, -14)} />
                  </g>
                );
              })()}
            </g>
          ) : (
            /* Roller & Zebra blinds */
            <g>
              {(() => {
                const dropH = Math.max(16, covH * (1 - openFrac * 0.82));
                const isZebra = product.category === 'zebra';
                return (
                  <g>
                    <rect
                      x={covX + 1}
                      y={covY + 8}
                      width={covW - 2}
                      height={dropH}
                      fill={isZebra ? 'url(#zebraMask)' : baseColor}
                      opacity={product.opacityLevel === 'Sunscreen' ? 0.82 : 0.96}
                    />
                    {/* Pull chain */}
                    <line
                      x1={covX + covW - 5}
                      y1={covY + 8}
                      x2={covX + covW - 5}
                      y2={covY + Math.min(covH - 12, dropH + 40)}
                      stroke="#9DA4AF"
                      strokeWidth="1.4"
                      strokeDasharray="2 2"
                    />
                    {/* Bottom weight bar */}
                    <rect x={covX + 1} y={covY + 8 + dropH} width={covW - 2} height="5" fill="#E6E8EC" stroke="#8C939E" strokeWidth="0.6" />
                    {/* Headrail / Cover box */}
                    <rect
                      x={covX - 1}
                      y={covY}
                      width={covW + 2}
                      height={includeBoxCover ? 14 : 9}
                      rx="2"
                      fill={includeBoxCover ? '#FFFFFF' : '#DDE1E7'}
                      stroke="#7D8591"
                      strokeWidth="0.9"
                    />
                  </g>
                );
              })()}
            </g>
          )}

          {/* Architectural Dimension Callouts */}
          <g fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fill="#334155">
            {/* Width line above */}
            <line x1={winX} y1="22" x2={winX + winW} y2="22" stroke="#64748B" strokeWidth="1" />
            <line x1={winX} y1="17" x2={winX} y2="27" stroke="#64748B" strokeWidth="1" />
            <line x1={winX + winW} y1="17" x2={winX + winW} y2="27" stroke="#64748B" strokeWidth="1" />
            <text x={winX + winW / 2} y="16" textAnchor="middle" fontWeight="600">
              L {safeW} cm
            </text>

            {/* Height line on right */}
            <line
              x1={winX + winW + 24}
              y1={winY}
              x2={winX + winW + 24}
              y2={winY + winH}
              stroke="#64748B"
              strokeWidth="1"
            />
            <line x1={winX + winW + 19} y1={winY} x2={winX + winW + 29} y2={winY} stroke="#64748B" strokeWidth="1" />
            <line x1={winX + winW + 19} y1={winY + winH} x2={winX + winW + 29} y2={winY + winH} stroke="#64748B" strokeWidth="1" />
            <text
              x={winX + winW + 32}
              y={winY + winH / 2 + 4}
              textAnchor="start"
              fontWeight="600"
            >
              T {safeH}
            </text>
          </g>
        </svg>
      </div>

      {/* Controls footer: fabric color, wall swatches & openness */}
      <div className="px-4 py-3 border-t border-[#E2E5EC] bg-[#FAFBFC] space-y-3">
        {/* Warna Kain / Slat */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[11px] font-medium text-[#525B6B]">
              Warna {isCurtain ? 'Kain Gorden' : 'Bahan / Slat Blinds'}
              <span className="font-mono text-[#141921] ml-1.5 uppercase">
                {baseColor}
              </span>
            </span>
            {activeFabricOverride && (
              <button
                type="button"
                onClick={() => setFabricColor(null)}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1E5C53] hover:underline"
              >
                <RotateCcw className="w-3 h-3" />
                Warna produk
              </button>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {FABRIC_PRESETS.map((fabric) => {
              const selected = baseColor.toLowerCase() === fabric.hex.toLowerCase();
              return (
                <button
                  key={fabric.id}
                  type="button"
                  title={fabric.name}
                  aria-label={`Warna kain ${fabric.name}`}
                  onClick={() => setFabricColor(fabric.hex)}
                  className={`w-6 h-6 rounded-full border transition-transform ${
                    selected
                      ? 'border-[#1E5C53] ring-2 ring-[#1E5C53]/35 scale-110'
                      : 'border-[#CBD2DC] hover:scale-105'
                  }`}
                  style={{ backgroundColor: fabric.hex }}
                />
              );
            })}
            <label
              title="Pilih warna kain bebas"
              className="w-6 h-6 rounded-full border border-dashed border-[#94A3B8] overflow-hidden cursor-pointer flex items-center justify-center bg-white hover:border-[#1E5C53]"
            >
              <input
                type="color"
                value={baseColor.length === 7 ? baseColor : '#4B5056'}
                onChange={(e) => setFabricColor(e.target.value)}
                aria-label="Pilih warna kain kustom"
                className="w-8 h-8 cursor-pointer opacity-100 border-0 p-0 bg-transparent"
              />
            </label>
          </div>
        </div>

        {/* Wall color + Openness */}
        <div className="pt-2.5 border-t border-[#E2E5EC] grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
          <div>
            <span className="block text-[11px] font-medium text-[#525B6B] mb-1.5">
              Warna Dinding Ruangan
            </span>
            <div className="flex items-center gap-2">
              {WALL_PRESETS.map((wall) => (
                <button
                  key={wall.id}
                  type="button"
                  title={wall.name}
                  aria-label={`Dinding ${wall.name}`}
                  onClick={() => setWallHex(wall.hex)}
                  className={`w-6 h-6 rounded-full border transition-transform ${
                    wallHex === wall.hex
                      ? 'border-[#1E5C53] ring-2 ring-[#1E5C53]/30 scale-110'
                      : 'border-[#CBD2DC] hover:scale-105'
                  }`}
                  style={{ backgroundColor: wall.hex }}
                />
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-[11px] font-medium text-[#525B6B] mb-1">
              <span>Simulasi Bukaan</span>
              <span className="font-mono tabular-nums text-[#141921]">{openness}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={openness}
              onChange={(e) => setOpenness(Number(e.target.value))}
              className="w-full accent-[#1E5C53] h-1.5 bg-[#DCE0E7] rounded-lg cursor-pointer"
              aria-label="Persentase bukaan gorden atau blinds"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
