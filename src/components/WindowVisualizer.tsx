import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  CatalogItem,
  CurtainStyle,
  FABRIC_PRESETS,
  MountType,
  VenetianColorCombo,
  WALL_PRESETS,
  ZebraFamilyId,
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
  slatWidthMm?: number;
  zebraFamily?: ZebraFamilyId;
  venetianColorCombo?: VenetianColorCombo;
  onChangeVenetianColorCombo?: (combo: VenetianColorCombo) => void;
  fabricColorOverride?: string | null;
  onChangeFabricColor?: (hex: string | null) => void;
}

type DayLight = 'siang' | 'sore' | 'malam';
type VenetianComboPattern = 'blok' | 'selang';

const DEFAULT_VENETIAN_EXTRAS: [string, string, string, string] = [
  '#E8EEF2',
  '#8BB8A8',
  '#52657A',
  '#C87D65',
];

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
  slatWidthMm,
  zebraFamily,
  venetianColorCombo,
  onChangeVenetianColorCombo,
  fabricColorOverride,
  onChangeFabricColor,
}: WindowVisualizerProps) {
  const [wallHex, setWallHex] = useState(WALL_PRESETS[0].hex);
  const [localFabricHex, setLocalFabricHex] = useState<string | null>(null);
  const [lightMode, setLightMode] = useState<DayLight>('siang');
  const [openness, setOpenness] = useState(35); // 0 = tertutup penuh, 100 = terbuka penuh
  // -90° = tutup kiri/bawah, 0° = bilah lurus terbuka penuh, +90° = tutup kanan/atas
  const [slatTilt, setSlatTilt] = useState(-70);
  // 0 = kain tertutup rapat, 100 = posisi terbuka (sheer / lipat) khusus Zebra/Venus/Ares
  const [fabricOpen, setFabricOpen] = useState(55);
  const [localVenetianCombo, setLocalVenetianCombo] =
    useState<VenetianColorCombo>('standard');
  const [venetianPattern, setVenetianPattern] = useState<VenetianComboPattern>('blok');
  const [extraSlatColors, setExtraSlatColors] =
    useState<[string, string, string, string]>(DEFAULT_VENETIAN_EXTRAS);
  const [activeSlotIdx, setActiveSlotIdx] = useState(0);

  const activeFabricOverride =
    onChangeFabricColor !== undefined ? fabricColorOverride ?? null : localFabricHex;
  const setFabricColor = (hex: string | null) => {
    if (onChangeFabricColor) onChangeFabricColor(hex);
    else setLocalFabricHex(hex);
  };

  const activeVenetianCombo: VenetianColorCombo =
    venetianColorCombo !== undefined ? venetianColorCombo : localVenetianCombo;
  const setVenetianCombo = (combo: VenetianColorCombo) => {
    if (onChangeVenetianColorCombo) onChangeVenetianColorCombo(combo);
    else setLocalVenetianCombo(combo);
    if (combo === 'standard') setActiveSlotIdx(0);
    else if (combo === 'combo_3' && activeSlotIdx > 2) setActiveSlotIdx(0);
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

  // Curtain open fraction per side (tight gathered stack ~6% per side at 100%)
  const openFrac = openness / 100;
  const panelW = Math.max(covW * 0.06, (covW / 2) * (1 - openFrac * 0.88));
  const foldCount = Math.max(3, Math.round(pleatRatio * (panelW / 22) + 2));
  const baseColor = activeFabricOverride || product.colorHex || '#4B5056';
  const darkFold = shadeColor(baseColor, -34);
  const lightFold = shadeColor(baseColor, 24);
  const sheerHex = sheerProduct?.colorHex || '#F3EFE6';

  const isVertical = product.category === 'vertical';
  const isVenetian = product.category === 'venetian';
  const isZebraCategory = product.category === 'zebra';
  const isHorizontalBlind = product.category === 'wooden' || isVenetian;
  const hasTiltControl = isVertical || isHorizontalBlind;
  const effectiveZebraFamily: ZebraFamilyId =
    zebraFamily ||
    (product.name.toLowerCase().includes('venus')
      ? 'venus'
      : product.name.toLowerCase().includes('ares')
      ? 'ares'
      : 'zebra');
  const fabricOpenFrac = fabricOpen / 100;
  const zebraMechanismLabel =
    effectiveZebraFamily === 'venus'
      ? 'Putar Bilah Sheer Venus'
      : effectiveZebraFamily === 'ares'
      ? 'Lipat Panel Ares'
      : 'Geser Lapisan Zebra';
  const zebraStatusLabel =
    fabricOpen <= 10
      ? 'Posisi Tertutup'
      : fabricOpen >= 90
      ? effectiveZebraFamily === 'ares'
        ? 'Posisi Terbuka'
        : 'Terbuka Sheer'
      : effectiveZebraFamily === 'ares'
      ? 'Setengah Lipat'
      : 'Semi Terang';

  // Venetian multi-color slat palette (1, 3, or 5 colors)
  const venetianColorCount = isVenetian
    ? activeVenetianCombo === 'combo_5'
      ? 5
      : activeVenetianCombo === 'combo_3'
      ? 3
      : 1
    : 1;
  const slatPalette = Array.from({ length: venetianColorCount }, (_, idx) =>
    idx === 0 ? baseColor : extraSlatColors[idx - 1]
  );
  const safeActiveSlotIdx =
    isVenetian && activeSlotIdx < slatPalette.length ? activeSlotIdx : 0;
  const activeSlotColor = slatPalette[safeActiveSlotIdx] || baseColor;
  const hasCustomExtras = extraSlatColors.some(
    (c, idx) => c.toLowerCase() !== DEFAULT_VENETIAN_EXTRAS[idx].toLowerCase()
  );

  const updateActiveSlotColor = (hex: string) => {
    if (safeActiveSlotIdx === 0) {
      setFabricColor(hex);
      return;
    }
    setExtraSlatColors((prev) => {
      const next: [string, string, string, string] = [...prev] as [
        string,
        string,
        string,
        string
      ];
      next[safeActiveSlotIdx - 1] = hex;
      return next;
    });
  };

  // Tilt physics: -90° closed (left/down), 0° flat open (edge-on), +90° closed (right/up)
  const tiltRad = (slatTilt * Math.PI) / 180;
  const closedFactor = Math.abs(Math.sin(tiltRad));
  const tiltDir = Math.sin(tiltRad); // negative = left/down, positive = right/up

  const tiltStatusLabel = (() => {
    if (Math.abs(slatTilt) <= 5) return 'Terbuka Lurus';
    if (Math.abs(slatTilt) >= 85) {
      if (isVertical) return slatTilt < 0 ? 'Tutup Kiri' : 'Tutup Kanan';
      return slatTilt < 0 ? 'Tutup Bawah' : 'Tutup Atas';
    }
    if (isVertical) return slatTilt < 0 ? 'Serong Kiri' : 'Serong Kanan';
    return slatTilt < 0 ? 'Miring Bawah' : 'Miring Atas';
  })();

  // Shading tuned for directional rotation
  const slatLight = shadeColor(baseColor, 26);
  const slatMid = baseColor;
  const slatDark = shadeColor(baseColor, -30);
  const slatDeep = shadeColor(baseColor, -48);
  const tapeColor = shadeColor(baseColor, -52);
  const paletteShades = slatPalette.map((hex) => ({
    hex,
    light: shadeColor(hex, 26),
    dark: shadeColor(hex, -30),
    deep: shadeColor(hex, -48),
    edge: shadeColor(hex, -20),
  }));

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
            {/* Vertical blind vane shading depending on tilt direction */}
            <linearGradient id="vaneGradLeft" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={slatDark} />
              <stop offset="42%" stopColor={slatMid} />
              <stop offset="100%" stopColor={slatLight} />
            </linearGradient>
            <linearGradient id="vaneGradRight" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={slatLight} />
              <stop offset="58%" stopColor={slatMid} />
              <stop offset="100%" stopColor={slatDark} />
            </linearGradient>
            {/* Horizontal slat shading per color slot depending on tilt direction (down = privacy, up = anti-glare) */}
            {paletteShades.map((s, idx) => (
              <g key={`slat-grad-${idx}`}>
                <linearGradient id={`slatGradDown-${idx}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={s.light} />
                  <stop offset="55%" stopColor={s.hex} />
                  <stop offset="100%" stopColor={s.dark} />
                </linearGradient>
                <linearGradient id={`slatGradUp-${idx}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={s.dark} />
                  <stop offset="52%" stopColor={s.hex} />
                  <stop offset="100%" stopColor={s.light} />
                </linearGradient>
              </g>
            ))}
            {/* Soft curved shading for Venus sheer vanes & Ares folded panels */}
            <linearGradient id="venusVaneGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={slatLight} stopOpacity="0.96" />
              <stop offset="52%" stopColor={baseColor} stopOpacity="0.94" />
              <stop offset="100%" stopColor={slatDark} stopOpacity="0.88" />
            </linearGradient>
            <linearGradient id="aresPanelGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={slatLight} />
              <stop offset="68%" stopColor={baseColor} />
              <stop offset="100%" stopColor={slatDark} />
            </linearGradient>
            <pattern id="zebraSheerMesh" width="6" height="6" patternUnits="userSpaceOnUse">
              <line x1="0" y1="3" x2="6" y2="3" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="0.7" />
              <line x1="3" y1="0" x2="3" y2="6" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="0.5" />
            </pattern>
            <clipPath id="winGlassClip">
              <rect x={winX + 4} y={winY + 4} width={winW - 8} height={winH - 8} />
            </clipPath>
            <clipPath id="rollerDropClip">
              <rect
                x={covX + 1}
                y={covY + (includeBoxCover ? 13 : 8)}
                width={Math.max(1, covW - 2)}
                height={Math.max(2, Math.max(12, covH - (includeBoxCover ? 13 : 8)) * (1 - openFrac * 0.985))}
              />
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
              {(() => {
                const count = Math.max(8, Math.round(covW / 12));
                const covered = Math.max(10, covW * (1 - openFrac * 0.92));
                const pitch = covered / count;
                // Each vane rotates around its center vertical axis.
                // 1.12 factor creates realistic slight overlap at ±90°.
                const minVaneW = Math.min(2, pitch * 0.8);
                const vaneFaceW = Math.max(minVaneW, pitch * 1.12 * closedFactor);
                const vaneFill =
                  Math.abs(slatTilt) <= 4
                    ? slatDeep
                    : tiltDir < 0
                    ? 'url(#vaneGradLeft)'
                    : 'url(#vaneGradRight)';
                const shadowShift = tiltDir * 2.2;
                const bottomY = covY + covH - 2;
                return (
                  <g>
                    {/* Subtle directional shadow across window glass behind closed/angled vanes */}
                    {lightMode !== 'malam' && closedFactor > 0.15 && (
                      <rect
                        x={covX}
                        y={covY + 7}
                        width={covered}
                        height={covH - 8}
                        fill="#0F172A"
                        fillOpacity={closedFactor * 0.1}
                      />
                    )}
                    {/* Bottom link chain connecting vane bases */}
                    <line
                      x1={covX + pitch / 2}
                      y1={bottomY - 6}
                      x2={covX + covered - pitch / 2}
                      y2={bottomY - 6}
                      stroke="#CBD2DC"
                      strokeWidth="1"
                      strokeDasharray="2 2"
                    />
                    {/* Rotating vertical vanes */}
                    {Array.from({ length: count }).map((_, i) => {
                      const cx = covX + i * pitch + pitch / 2;
                      const vx = cx - vaneFaceW / 2;
                      const spineX = tiltDir < 0 ? vx : vx + vaneFaceW - 1.1;
                      return (
                        <g key={`vb-${i}`}>
                          {/* Vane cast shadow */}
                          {lightMode !== 'malam' && closedFactor > 0.25 && (
                            <rect
                              x={vx + shadowShift}
                              y={covY + 8}
                              width={vaneFaceW}
                              height={covH - 9}
                              fill="#0F172A"
                              fillOpacity={0.09}
                            />
                          )}
                          {/* Rotating vane body */}
                          <rect
                            x={vx}
                            y={covY + 7}
                            width={vaneFaceW}
                            height={covH - 9}
                            fill={vaneFill}
                            stroke={slatDeep}
                            strokeOpacity={0.35}
                            strokeWidth="0.4"
                          />
                          {/* Leading edge highlight/shadow showing rotation direction */}
                          {closedFactor > 0.18 && (
                            <rect
                              x={spineX}
                              y={covY + 7}
                              width="1.1"
                              height={covH - 9}
                              fill={tiltDir < 0 ? slatDeep : slatLight}
                              fillOpacity={0.55}
                            />
                          )}
                          {/* Subtle bottom weight clip */}
                          <rect
                            x={cx - Math.max(1.2, vaneFaceW * 0.25)}
                            y={bottomY - 7}
                            width={Math.max(2.4, vaneFaceW * 0.5)}
                            height="3"
                            rx="0.5"
                            fill="#E6E8EC"
                            fillOpacity={0.75}
                          />
                        </g>
                      );
                    })}
                    {/* Wand / control cord on the right edge of stack */}
                    <line
                      x1={covX + covW - 4}
                      y1={covY + 6}
                      x2={covX + covW - 4}
                      y2={covY + Math.min(covH - 12, covH * 0.68)}
                      stroke="#E2E5EC"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                    <line
                      x1={covX + covW - 4}
                      y1={covY + 6}
                      x2={covX + covW - 4}
                      y2={covY + Math.min(covH - 12, covH * 0.68)}
                      stroke="#8C939E"
                      strokeWidth="0.6"
                    />
                    {/* Top vertical headrail track */}
                    <rect
                      x={covX - 1}
                      y={covY}
                      width={covW + 2}
                      height="8"
                      rx="1"
                      fill="#E3E6EC"
                      stroke="#7D8591"
                      strokeWidth="0.9"
                    />
                    <line
                      x1={covX + 2}
                      y1={covY + 5}
                      x2={covX + covW - 2}
                      y2={covY + 5}
                      stroke="#9DA4AF"
                      strokeWidth="0.8"
                    />
                  </g>
                );
              })()}
            </g>
          ) : product.category === 'wooden' || product.category === 'venetian' ? (
            <g>
              {(() => {
                const isWood = product.category === 'wooden';
                const minBlindH = isWood ? 11 : 8;
                const blindH = Math.max(minBlindH, covH * (1 - openFrac * 0.94));
                const slatStep = isWood
                  ? slatWidthMm === 27
                    ? 6.5
                    : slatWidthMm === 35
                    ? 7.8
                    : 9.2
                  : slatWidthMm === 50
                  ? 8.5
                  : 5.8;
                const startY = covY + (isWood ? 11 : 9);
                const innerH = Math.max(3, blindH - 3);
                const slatCount = Math.max(1, Math.floor(innerH / slatStep));
                // Horizontal slat thickness reflects cosine/sine rotation:
                // 1.12 overlap factor seals tightly at ±90°.
                const minEdge = isWood ? 2.1 : 1.3;
                const slatFaceH = Math.min(innerH, Math.max(minEdge, slatStep * 1.12 * closedFactor));
                const getSlatColorIdx = (i: number): number => {
                  if (!isVenetian || venetianColorCount <= 1) return 0;
                  if (venetianPattern === 'selang') {
                    return i % venetianColorCount;
                  }
                  // Block pattern matching SharpPoint brochure samples
                  return Math.min(
                    venetianColorCount - 1,
                    Math.floor((i * venetianColorCount) / slatCount)
                  );
                };
                // Cloth string tapes for Wooden (WPS), sleek ladder cords for Venetian
                const cordPositions =
                  covW > 180 ? [0.16, 0.5, 0.84] : [0.16, 0.84];
                return (
                  <g>
                    {/* Soft ambient shading on glass behind closed slats */}
                    {lightMode !== 'malam' && closedFactor > 0.2 && (
                      <rect
                        x={covX + 2}
                        y={startY}
                        width={covW - 4}
                        height={innerH}
                        fill="#0F172A"
                        fillOpacity={closedFactor * 0.14}
                      />
                    )}
                    {/* Rotating horizontal slats */}
                    {Array.from({ length: slatCount }).map((_, i) => {
                      const cIdx = getSlatColorIdx(i);
                      const shade = paletteShades[cIdx] || paletteShades[0];
                      const slatFill =
                        Math.abs(slatTilt) <= 4
                          ? shade.edge
                          : tiltDir < 0
                          ? `url(#slatGradDown-${cIdx})`
                          : `url(#slatGradUp-${cIdx})`;
                      const edgeLipFill = tiltDir < 0 ? shade.deep : shade.light;
                      const cy = startY + i * slatStep + slatStep / 2;
                      const sy = cy - slatFaceH / 2;
                      const lipY = tiltDir < 0 ? sy + slatFaceH - 1 : sy;
                      return (
                        <g key={`sl-${i}`}>
                          {/* Subtle slat cast shadow downward when closed/angled */}
                          {lightMode !== 'malam' && closedFactor > 0.25 && (
                            <rect
                              x={covX + 2}
                              y={sy + (tiltDir < 0 ? 1.4 : -0.8)}
                              width={covW - 4}
                              height={slatFaceH}
                              fill="#0F172A"
                              fillOpacity={0.08}
                            />
                          )}
                          <rect
                            x={covX + 2}
                            y={sy}
                            width={covW - 4}
                            height={slatFaceH}
                            rx={isWood ? 0.4 : 0.2}
                            fill={slatFill}
                          />
                          {/* Crisp front edge lip makes up vs down tilt unmistakable */}
                          {closedFactor > 0.2 && (
                            <rect
                              x={covX + 2}
                              y={lipY}
                              width={covW - 4}
                              height={isWood ? 1.15 : 0.85}
                              fill={edgeLipFill}
                              fillOpacity={tiltDir < 0 ? 0.65 : 0.48}
                            />
                          )}
                          {/* Subtle wood grain line on thick wooden slats */}
                          {isWood && slatFaceH >= 4.2 && (
                            <line
                              x1={covX + 4}
                              y1={cy + (tiltDir < 0 ? -0.4 : 0.4)}
                              x2={covX + covW - 4}
                              y2={cy + (tiltDir < 0 ? -0.4 : 0.4)}
                              stroke={shade.deep}
                              strokeOpacity={0.16}
                              strokeWidth="0.6"
                            />
                          )}
                        </g>
                      );
                    })}
                    {/* Ladder cords / Wooden cloth string tapes */}
                    {cordPositions.map((pos, idx) =>
                      isWood ? (
                        <rect
                          key={`cord-${idx}`}
                          x={covX + covW * pos - 1.7}
                          y={covY + 8}
                          width="3.4"
                          height={innerH + 4}
                          fill={tapeColor}
                          fillOpacity="0.65"
                        />
                      ) : (
                        <line
                          key={`cord-${idx}`}
                          x1={covX + covW * pos}
                          y1={covY + 8}
                          x2={covX + covW * pos}
                          y2={covY + 8 + innerH + 4}
                          stroke="#3B2F28"
                          strokeOpacity="0.48"
                          strokeWidth="1.1"
                        />
                      )
                    )}
                    {/* Tilt wand / draw cord on right side */}
                    <line
                      x1={covX + covW - 6}
                      y1={covY + 9}
                      x2={covX + covW - 6}
                      y2={covY + Math.min(covH - 12, innerH + 16)}
                      stroke={isWood ? shadeColor(baseColor, -18) : '#CBD2DC'}
                      strokeWidth={isWood ? 1.8 : 1.1}
                    />
                    <rect
                      x={covX + covW - 7.8}
                      y={covY + Math.min(covH - 14, innerH + 14)}
                      width="3.6"
                      height="6"
                      rx="1.2"
                      fill={isWood ? shadeColor(baseColor, -32) : '#E2E5EC'}
                    />
                    {/* Bottom rail matched to bottom-most slat color */}
                    <rect
                      x={covX + 1}
                      y={startY + innerH}
                      width={covW - 2}
                      height={isWood ? 6 : 4.5}
                      rx="0.5"
                      fill={shadeColor(
                        isVenetian && venetianColorCount > 1 && venetianPattern === 'blok'
                          ? slatPalette[slatPalette.length - 1]
                          : baseColor,
                        -24
                      )}
                      stroke={slatDeep}
                      strokeOpacity="0.35"
                      strokeWidth="0.5"
                    />
                    {/* Valance top */}
                    <rect
                      x={covX - 1.5}
                      y={covY}
                      width={covW + 3}
                      height={isWood ? 11.5 : 9.5}
                      rx="1"
                      fill={shadeColor(baseColor, -14)}
                      stroke={slatDeep}
                      strokeOpacity="0.35"
                      strokeWidth="0.6"
                    />
                  </g>
                );
              })()}
            </g>
          ) : (
            /* Roller & Zebra / Venus / Ares blinds */
            <g>
              {(() => {
                const rollerBaseY = covY + (includeBoxCover ? 13 : 8);
                const maxDrop = Math.max(12, covH - (includeBoxCover ? 13 : 8));
                const dropH = Math.max(2, maxDrop * (1 - openFrac * 0.985));
                const isZebra = product.category === 'zebra';
                const solidOpacity = product.opacityLevel === 'Sunscreen' ? 0.84 : 0.96;
                return (
                  <g>
                    {!isZebra ? (
                      <rect
                        x={covX + 1}
                        y={rollerBaseY}
                        width={covW - 2}
                        height={dropH}
                        fill={baseColor}
                        opacity={product.opacityLevel === 'Sunscreen' ? 0.82 : 0.96}
                      />
                    ) : effectiveZebraFamily === 'zebra' ? (
                      /* Dual-layer Zebra sliding alignment mechanism */
                      <g clipPath="url(#rollerDropClip)">
                        {(() => {
                          const band = 11;
                          const period = band * 2;
                          const rowCount = Math.ceil(dropH / period) + 3;
                          const frontOffsetY = (1 - fabricOpenFrac) * band;
                          return (
                            <>
                              {/* Subtle sheer veil backing visible when aligned */}
                              <rect
                                x={covX + 1}
                                y={rollerBaseY}
                                width={covW - 2}
                                height={dropH}
                                fill="url(#zebraSheerMesh)"
                              />
                              {/* Rear layer solid stripes (stationary) */}
                              {Array.from({ length: rowCount }).map((_, i) => (
                                <rect
                                  key={`zb-back-${i}`}
                                  x={covX + 1}
                                  y={rollerBaseY + (i - 1) * period}
                                  width={covW - 2}
                                  height={band}
                                  fill={shadeColor(baseColor, -10)}
                                  fillOpacity={solidOpacity * 0.92}
                                />
                              ))}
                              {/* Front layer sliding solid stripes */}
                              {Array.from({ length: rowCount }).map((_, i) => (
                                <g key={`zb-front-${i}`}>
                                  <rect
                                    x={covX + 1}
                                    y={rollerBaseY + (i - 1) * period + frontOffsetY}
                                    width={covW - 2}
                                    height={band}
                                    fill={baseColor}
                                    fillOpacity={solidOpacity}
                                  />
                                  <line
                                    x1={covX + 1}
                                    y1={rollerBaseY + (i - 1) * period + frontOffsetY + band}
                                    x2={covX + covW - 1}
                                    y2={rollerBaseY + (i - 1) * period + frontOffsetY + band}
                                    stroke={slatDeep}
                                    strokeOpacity={0.28}
                                    strokeWidth="0.7"
                                  />
                                </g>
                              ))}
                            </>
                          );
                        })()}
                      </g>
                    ) : effectiveZebraFamily === 'venus' ? (
                      /* Triple-layer Venus sheer horizontal vane tilting mechanism */
                      <g clipPath="url(#rollerDropClip)">
                        {(() => {
                          const step = 18;
                          const count = Math.ceil(dropH / step) + 1;
                          const vaneH = Math.max(2.6, step * (0.98 - fabricOpenFrac * 0.8));
                          const veilOpacity = 0.4 - fabricOpenFrac * 0.22;
                          return (
                            <>
                              {/* Outer & inner sheer veil */}
                              <rect
                                x={covX + 1}
                                y={rollerBaseY}
                                width={covW - 2}
                                height={dropH}
                                fill="#FFFFFF"
                                fillOpacity={veilOpacity}
                              />
                              <rect
                                x={covX + 1}
                                y={rollerBaseY}
                                width={covW - 2}
                                height={dropH}
                                fill="url(#zebraSheerMesh)"
                                opacity={0.45}
                              />
                              {/* Tilting suspended fabric vanes */}
                              {Array.from({ length: count }).map((_, i) => {
                                const cy = rollerBaseY + i * step + step / 2;
                                const vy = cy - vaneH / 2;
                                return (
                                  <g key={`vn-vane-${i}`}>
                                    <rect
                                      x={covX + 1}
                                      y={vy}
                                      width={covW - 2}
                                      height={vaneH}
                                      fill="url(#venusVaneGrad)"
                                      opacity={0.94}
                                    />
                                    <line
                                      x1={covX + 1}
                                      y1={vy + vaneH}
                                      x2={covX + covW - 1}
                                      y2={vy + vaneH}
                                      stroke={slatDark}
                                      strokeOpacity={0.32}
                                      strokeWidth="0.7"
                                    />
                                  </g>
                                );
                              })}
                            </>
                          );
                        })()}
                      </g>
                    ) : (
                      /* Ares Blinds folded horizontal panel mechanism (Posisi Tertutup -> Posisi Terbuka) */
                      <g clipPath="url(#rollerDropClip)">
                        {(() => {
                          const panelStep = 28;
                          const count = Math.ceil(dropH / panelStep) + 1;
                          const panelH = Math.max(
                            7.5,
                            panelStep * (0.95 - fabricOpenFrac * 0.62)
                          );
                          const sheerOpacity = 0.28 - fabricOpenFrac * 0.14;
                          return (
                            <>
                              {/* Sheer backing visible when Ares panels fold open */}
                              <rect
                                x={covX + 1}
                                y={rollerBaseY}
                                width={covW - 2}
                                height={dropH}
                                fill="#FFFFFF"
                                fillOpacity={sheerOpacity}
                              />
                              <rect
                                x={covX + 1}
                                y={rollerBaseY}
                                width={covW - 2}
                                height={dropH}
                                fill="url(#zebraSheerMesh)"
                                opacity={0.5}
                              />
                              {/* Side lift cords */}
                              <line
                                x1={covX + covW * 0.14}
                                y1={rollerBaseY}
                                x2={covX + covW * 0.14}
                                y2={rollerBaseY + dropH}
                                stroke="#E2E5EC"
                                strokeWidth="1"
                                strokeOpacity="0.6"
                              />
                              <line
                                x1={covX + covW * 0.86}
                                y1={rollerBaseY}
                                x2={covX + covW * 0.86}
                                y2={rollerBaseY + dropH}
                                stroke="#E2E5EC"
                                strokeWidth="1"
                                strokeOpacity="0.6"
                              />
                              {/* Folding / tilting horizontal fabric panels */}
                              {Array.from({ length: count }).map((_, i) => {
                                const py = rollerBaseY + i * panelStep;
                                const creaseY = py + panelH * 0.56;
                                return (
                                  <g key={`ars-panel-${i}`}>
                                    {/* Drop shadow under folded flap */}
                                    {fabricOpenFrac > 0.15 && (
                                      <rect
                                        x={covX + 1}
                                        y={py + panelH}
                                        width={covW - 2}
                                        height={Math.min(5, 1.5 + fabricOpenFrac * 3.5)}
                                        fill="#0F172A"
                                        fillOpacity={0.08 + fabricOpenFrac * 0.1}
                                      />
                                    )}
                                    <rect
                                      x={covX + 1}
                                      y={py}
                                      width={covW - 2}
                                      height={panelH}
                                      fill="url(#aresPanelGrad)"
                                      fillOpacity={solidOpacity}
                                    />
                                    {/* Subtle horizontal fold crease line */}
                                    {fabricOpenFrac > 0.2 && (
                                      <line
                                        x1={covX + 1}
                                        y1={creaseY}
                                        x2={covX + covW - 1}
                                        y2={creaseY}
                                        stroke={slatLight}
                                        strokeOpacity={0.28 + fabricOpenFrac * 0.2}
                                        strokeWidth="0.9"
                                      />
                                    )}
                                    {/* Lower hem lip of folded panel */}
                                    <rect
                                      x={covX + 1}
                                      y={py + panelH - 1.4}
                                      width={covW - 2}
                                      height="1.4"
                                      fill={slatDeep}
                                      fillOpacity={0.55}
                                    />
                                  </g>
                                );
                              })}
                            </>
                          );
                        })()}
                      </g>
                    )}
                    {/* Pull chain */}
                    <line
                      x1={covX + covW - 5}
                      y1={rollerBaseY}
                      x2={covX + covW - 5}
                      y2={covY + Math.min(covH - 12, Math.max(38, dropH + 40))}
                      stroke="#9DA4AF"
                      strokeWidth="1.4"
                      strokeDasharray="2 2"
                    />
                    {/* Bottom weight bar */}
                    <rect
                      x={covX + 1}
                      y={rollerBaseY + dropH}
                      width={covW - 2}
                      height="4.5"
                      fill="#E6E8EC"
                      stroke="#8C939E"
                      strokeWidth="0.6"
                    />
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
        {/* Kombinasi Warna Slat (khusus Venetian Blinds) */}
        {isVenetian && (
          <div className="pb-2.5 border-b border-[#E2E5EC] space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-medium text-[#525B6B]">
                Kombinasi Warna Slat
              </span>
              <div className="flex items-center gap-1 p-0.5 bg-[#EEF0F4] rounded-md">
                {(
                  [
                    { id: 'standard', label: '1 Warna' },
                    { id: 'combo_3', label: '3 Warna' },
                    { id: 'combo_5', label: '5 Warna' },
                  ] as { id: VenetianColorCombo; label: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setVenetianCombo(opt.id)}
                    className={`px-2 py-0.5 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                      activeVenetianCombo === opt.id
                        ? 'bg-white text-[#141921] shadow-xs'
                        : 'text-[#525B6B] hover:text-[#141921]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {venetianColorCount > 1 && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {slatPalette.map((hex, idx) => {
                    const isSelected = safeActiveSlotIdx === idx;
                    return (
                      <button
                        key={`slot-${idx}`}
                        type="button"
                        onClick={() => setActiveSlotIdx(idx)}
                        className={`inline-flex items-center gap-1.5 px-2 py-1 text-[11px] font-medium rounded-md border transition-colors ${
                          isSelected
                            ? 'bg-white border-[#1E5C53] text-[#141921] ring-1 ring-[#1E5C53]/30'
                            : 'bg-white/70 border-[#D4D8E1] text-[#525B6B] hover:border-[#1E5C53]'
                        }`}
                        title={`Atur warna slot ${idx + 1}`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: hex }}
                        />
                        <span>#{idx + 1}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-1 p-0.5 bg-[#EEF0F4] rounded-md">
                  {(
                    [
                      { id: 'blok', label: 'Blok' },
                      { id: 'selang', label: 'Selang' },
                    ] as { id: VenetianComboPattern; label: string }[]
                  ).map((pat) => (
                    <button
                      key={pat.id}
                      type="button"
                      onClick={() => setVenetianPattern(pat.id)}
                      className={`px-2 py-0.5 text-[10.5px] font-medium rounded transition-colors whitespace-nowrap ${
                        venetianPattern === pat.id
                          ? 'bg-white text-[#141921] shadow-xs'
                          : 'text-[#525B6B] hover:text-[#141921]'
                      }`}
                    >
                      {pat.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Warna Kain / Slat */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[11px] font-medium text-[#525B6B]">
              {isVenetian && venetianColorCount > 1
                ? `Warna Slat #${safeActiveSlotIdx + 1}`
                : `Warna ${isCurtain ? 'Kain Gorden' : 'Bahan / Slat Blinds'}`}
              <span className="font-mono text-[#141921] ml-1.5 uppercase">
                {activeSlotColor}
              </span>
            </span>
            {(activeFabricOverride || (isVenetian && hasCustomExtras)) && (
              <button
                type="button"
                onClick={() => {
                  setFabricColor(null);
                  if (isVenetian) setExtraSlatColors(DEFAULT_VENETIAN_EXTRAS);
                }}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1E5C53] hover:underline"
              >
                <RotateCcw className="w-3 h-3" />
                Reset warna
              </button>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {FABRIC_PRESETS.map((fabric) => {
              const selected = activeSlotColor.toLowerCase() === fabric.hex.toLowerCase();
              return (
                <button
                  key={fabric.id}
                  type="button"
                  title={fabric.name}
                  aria-label={`Warna ${fabric.name}`}
                  onClick={() => updateActiveSlotColor(fabric.hex)}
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
              title="Pilih warna bebas"
              className="w-6 h-6 rounded-full border border-dashed border-[#94A3B8] overflow-hidden cursor-pointer flex items-center justify-center bg-white hover:border-[#1E5C53]"
            >
              <input
                type="color"
                value={activeSlotColor.length === 7 ? activeSlotColor : '#4B5056'}
                onChange={(e) => updateActiveSlotColor(e.target.value)}
                aria-label="Pilih warna kustom"
                className="w-8 h-8 cursor-pointer opacity-100 border-0 p-0 bg-transparent"
              />
            </label>
          </div>
        </div>

        {/* Wall color + Openness (+ Slat tilt for Vertical/Venetian/Wooden) */}
        <div className="pt-2.5 border-t border-[#E2E5EC] space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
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
                <span>
                  {isVertical
                    ? 'Simulasi Geser Daun'
                    : isHorizontalBlind || isZebraCategory || product.category === 'roller'
                    ? 'Simulasi Tarik Naik'
                    : 'Simulasi Bukaan'}
                </span>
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

          {hasTiltControl && (
            <div className="pt-2.5 border-t border-[#E2E5EC]">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-[#525B6B] mb-1.5">
                <span>
                  {isVertical ? 'Putar Bilah Vertikal' : 'Sudut Daun / Slat'}
                </span>
                <span className="font-mono tabular-nums text-[#141921]">
                  {slatTilt > 0 ? `+${slatTilt}°` : `${slatTilt}°`} · {tiltStatusLabel}
                </span>
              </div>
              <input
                type="range"
                min={-90}
                max={90}
                step={5}
                value={slatTilt}
                onChange={(e) => setSlatTilt(Number(e.target.value))}
                className="w-full accent-[#1E5C53] h-1.5 bg-[#DCE0E7] rounded-lg cursor-pointer"
                aria-label={isVertical ? 'Sudut putar bilah vertical blinds' : 'Sudut buka tutup daun blinds'}
              />
              <div className="mt-2 grid grid-cols-3 gap-1.5">
                {[
                  { val: -90, label: isVertical ? 'Tutup Kiri' : 'Tutup Bawah' },
                  { val: 0, label: 'Terbuka' },
                  { val: 90, label: isVertical ? 'Tutup Kanan' : 'Tutup Atas' },
                ].map((preset) => {
                  const isActive =
                    preset.val === 0
                      ? Math.abs(slatTilt) <= 5
                      : preset.val < 0
                      ? slatTilt <= -85
                      : slatTilt >= 85;
                  return (
                    <button
                      key={preset.val}
                      type="button"
                      onClick={() => setSlatTilt(preset.val)}
                      className={`px-2 py-1 text-[11px] font-medium rounded border transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-[#1E5C53] border-[#1E5C53] text-white'
                          : 'bg-white border-[#D4D8E1] text-[#525B6B] hover:border-[#1E5C53] hover:text-[#141921]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          {isZebraCategory && (
            <div className="pt-2.5 border-t border-[#E2E5EC]">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-[#525B6B] mb-1.5">
                <span>{zebraMechanismLabel}</span>
                <span className="font-mono tabular-nums text-[#141921]">
                  {fabricOpen}% · {zebraStatusLabel}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={fabricOpen}
                onChange={(e) => setFabricOpen(Number(e.target.value))}
                className="w-full accent-[#1E5C53] h-1.5 bg-[#DCE0E7] rounded-lg cursor-pointer"
                aria-label={zebraMechanismLabel}
              />
              <div className="mt-2 grid grid-cols-3 gap-1.5">
                {[
                  { val: 0, label: 'Tertutup' },
                  { val: 50, label: 'Semi' },
                  { val: 100, label: 'Terbuka' },
                ].map((preset) => {
                  const isActive =
                    preset.val === 0
                      ? fabricOpen <= 10
                      : preset.val === 100
                      ? fabricOpen >= 90
                      : fabricOpen > 10 && fabricOpen < 90;
                  return (
                    <button
                      key={preset.val}
                      type="button"
                      onClick={() => setFabricOpen(preset.val)}
                      className={`px-2 py-1 text-[11px] font-medium rounded border transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-[#1E5C53] border-[#1E5C53] text-white'
                          : 'bg-white border-[#D4D8E1] text-[#525B6B] hover:border-[#1E5C53] hover:text-[#141921]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
