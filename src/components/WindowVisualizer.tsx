import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  CatalogItem,
  CurtainMountingType,
  CurtainOpeningType,
  CurtainStyle,
  FABRIC_PRESETS,
  MountType,
  RomanProductMode,
  RomanValanceStyle,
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
  curtainOpeningType?: CurtainOpeningType;
  curtainMountingType?: CurtainMountingType;
  curtainIncludeTassel?: boolean;
  slatWidthMm?: number;
  zebraFamily?: ZebraFamilyId;
  isMonsoon?: boolean;
  isRollerOutdoor?: boolean;
  outdoorOperation?: 'manual_crank' | 'motorized';
  onChangeOutdoorOperation?: (op: 'manual_crank' | 'motorized') => void;
  monsoonModel?: 'roman' | 'roller';
  onChangeMonsoonModel?: (model: 'roman' | 'roller') => void;
  monsoonBackingCount?: number;
  isPvcStrip?: boolean;
  pvcStripModel?: 'reguler' | 'magnetic';
  onChangePvcStripModel?: (model: 'reguler' | 'magnetic') => void;
  pvcStripCount?: number;
  pvcStripIncludeCoverPlate?: boolean;
  pvcStripIncludeBottomCover?: boolean;
  isSkylight?: boolean;
  skylightModel?: 'flat' | 'roman';
  onChangeSkylightModel?: (model: 'flat' | 'roman') => void;
  skylightBackingCount?: number;
  skylightIsMotorized?: boolean;
  isJipproll?: boolean;
  jipprollModel?: '110' | '120';
  onChangeJipprollModel?: (model: '110' | '120') => void;
  jipprollIsMotorized?: boolean;
  isHnh?: boolean;
  hnhShape?: 'straight' | 'l_type' | 'u_type';
  onChangeHnhShape?: (shape: 'straight' | 'l_type' | 'u_type') => void;
  hnhProfileLabel?: string;
  hnhHasMeshTop?: boolean;
  hnhSideDepthCm?: number;
  hnhHasPipes?: boolean;
  isAwning?: boolean;
  awningValanceStyle?: 'wave' | 'straight';
  onChangeAwningValanceStyle?: (style: 'wave' | 'straight') => void;
  awningStriped?: boolean;
  onChangeAwningStriped?: (striped: boolean) => void;
  awningHasBoxCover?: boolean;
  awningIsMotorized?: boolean;
  isKanopi?: boolean;
  kanopiKind?: 'lipat' | 'permanen';
  kanopiLipatModel?: 'lengkung' | 'standart';
  onChangeKanopiLipatModel?: (m: 'lengkung' | 'standart') => void;
  kanopiPermanenModel?: 1 | 2 | 3 | 4 | 5 | 6;
  onChangeKanopiPermanenModel?: (m: 1 | 2 | 3 | 4 | 5 | 6) => void;
  kanopiFrameLabel?: string;
  kanopiPipingWhite?: boolean;
  onChangeKanopiPipingWhite?: (v: boolean) => void;
  kanopiSideHeightCm?: number;
  kanopiSlopeDepthCm?: number;
  isRoman?: boolean;
  romanMode?: RomanProductMode;
  romanValanceStyle?: RomanValanceStyle;
  romanIsMotorized?: boolean;
  venetianColorCombo?: VenetianColorCombo;
  onChangeVenetianColorCombo?: (combo: VenetianColorCombo) => void;
  fabricColorOverride?: string | null;
  onChangeFabricColor?: (hex: string | null) => void;
}

type DayLight = 'siang' | 'sore' | 'malam';
type OutdoorWeather = 'cerah' | 'hujan';
type MonsoonVisualModel = 'roman' | 'roller';
type PvcStripTint = 'clear' | 'cool_blue' | 'amber';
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
  curtainOpeningType,
  curtainMountingType,
  curtainIncludeTassel,
  slatWidthMm,
  zebraFamily,
  isMonsoon,
  isRollerOutdoor,
  outdoorOperation,
  onChangeOutdoorOperation,
  monsoonModel,
  onChangeMonsoonModel,
  monsoonBackingCount,
  isPvcStrip,
  pvcStripModel,
  onChangePvcStripModel,
  pvcStripCount,
  pvcStripIncludeCoverPlate,
  pvcStripIncludeBottomCover,
  isSkylight,
  skylightModel,
  onChangeSkylightModel,
  skylightBackingCount,
  skylightIsMotorized,
  isJipproll,
  jipprollModel,
  onChangeJipprollModel,
  jipprollIsMotorized,
  isHnh,
  hnhShape,
  onChangeHnhShape,
  hnhProfileLabel,
  hnhHasMeshTop,
  hnhSideDepthCm,
  hnhHasPipes,
  isAwning,
  awningValanceStyle,
  onChangeAwningValanceStyle,
  awningStriped,
  onChangeAwningStriped,
  awningHasBoxCover,
  awningIsMotorized,
  isKanopi,
  kanopiKind,
  kanopiLipatModel,
  onChangeKanopiLipatModel,
  kanopiPermanenModel,
  onChangeKanopiPermanenModel,
  kanopiFrameLabel,
  kanopiPipingWhite,
  onChangeKanopiPipingWhite,
  kanopiSideHeightCm,
  kanopiSlopeDepthCm,
  isRoman,
  romanMode,
  romanValanceStyle,
  romanIsMotorized,
  venetianColorCombo,
  onChangeVenetianColorCombo,
  fabricColorOverride,
  onChangeFabricColor,
}: WindowVisualizerProps) {
  const [wallHex, setWallHex] = useState(WALL_PRESETS[0].hex);
  const [localFabricHex, setLocalFabricHex] = useState<string | null>(null);
  const [lightMode, setLightMode] = useState<DayLight>('siang');
  const [weatherMode, setWeatherMode] = useState<OutdoorWeather>('hujan');
  const [coldRoomOn, setColdRoomOn] = useState(true);
  const [stripTint, setStripTint] = useState<PvcStripTint>('clear');
  const [localPvcStripModel, setLocalPvcStripModel] = useState<'reguler' | 'magnetic'>('reguler');
  const [localSkylightModel, setLocalSkylightModel] = useState<'flat' | 'roman'>('flat');
  const [localJipprollModel, setLocalJipprollModel] = useState<'110' | '120'>('110');
  const [localHnhShape, setLocalHnhShape] = useState<'straight' | 'l_type' | 'u_type'>('u_type');
  const [localAwningValance, setLocalAwningValance] = useState<'wave' | 'straight'>('wave');
  const [localAwningStriped, setLocalAwningStriped] = useState(false);
  const [localKanopiLipatModel, setLocalKanopiLipatModel] = useState<'lengkung' | 'standart'>('standart');
  const [localKanopiPermanenModel, setLocalKanopiPermanenModel] = useState<1 | 2 | 3 | 4 | 5 | 6>(1);
  const [localKanopiPiping, setLocalKanopiPiping] = useState(true);
  const [localMonsoonModel, setLocalMonsoonModel] = useState<MonsoonVisualModel>('roman');
  const [localOutdoorOp, setLocalOutdoorOp] = useState<'manual_crank' | 'motorized'>('manual_crank');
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

  const activeAwningValance: 'wave' | 'straight' =
    awningValanceStyle !== undefined ? awningValanceStyle : localAwningValance;
  const setAwningValance = (s: 'wave' | 'straight') => {
    setLocalAwningValance(s);
    if (onChangeAwningValanceStyle) onChangeAwningValanceStyle(s);
  };
  const activeAwningStriped =
    awningStriped !== undefined ? awningStriped : localAwningStriped;
  const setAwningStriped = (v: boolean) => {
    setLocalAwningStriped(v);
    if (onChangeAwningStriped) onChangeAwningStriped(v);
  };
  const activeKanopiKind: 'lipat' | 'permanen' = kanopiKind || 'lipat';
  const activeKanopiLipatModel: 'lengkung' | 'standart' =
    kanopiLipatModel !== undefined ? kanopiLipatModel : localKanopiLipatModel;
  const setKanopiLipatModel = (m: 'lengkung' | 'standart') => {
    setLocalKanopiLipatModel(m);
    if (onChangeKanopiLipatModel) onChangeKanopiLipatModel(m);
  };
  const activeKanopiPermanenModel: 1 | 2 | 3 | 4 | 5 | 6 =
    kanopiPermanenModel !== undefined ? kanopiPermanenModel : localKanopiPermanenModel;
  const setKanopiPermanenModel = (m: 1 | 2 | 3 | 4 | 5 | 6) => {
    setLocalKanopiPermanenModel(m);
    if (onChangeKanopiPermanenModel) onChangeKanopiPermanenModel(m);
  };
  const activeKanopiPiping =
    kanopiPipingWhite !== undefined ? kanopiPipingWhite : localKanopiPiping;
  const setKanopiPiping = (v: boolean) => {
    setLocalKanopiPiping(v);
    if (onChangeKanopiPipingWhite) onChangeKanopiPipingWhite(v);
  };
  const activeSkylightModel: 'flat' | 'roman' =
    skylightModel !== undefined ? skylightModel : localSkylightModel;
  const setSkylightModel = (model: 'flat' | 'roman') => {
    setLocalSkylightModel(model);
    if (onChangeSkylightModel) onChangeSkylightModel(model);
  };

  const activeJipprollModel: '110' | '120' =
    jipprollModel !== undefined ? jipprollModel : localJipprollModel;
  const setJipprollModel = (model: '110' | '120') => {
    setLocalJipprollModel(model);
    if (onChangeJipprollModel) onChangeJipprollModel(model);
  };

  const activeHnhShape: 'straight' | 'l_type' | 'u_type' =
    hnhShape !== undefined ? hnhShape : localHnhShape;
  const setHnhShape = (shape: 'straight' | 'l_type' | 'u_type') => {
    setLocalHnhShape(shape);
    if (onChangeHnhShape) onChangeHnhShape(shape);
  };

  const activePvcStripModel: 'reguler' | 'magnetic' =
    pvcStripModel !== undefined ? pvcStripModel : localPvcStripModel;
  const setPvcStripModel = (model: 'reguler' | 'magnetic') => {
    if (onChangePvcStripModel) onChangePvcStripModel(model);
    else setLocalPvcStripModel(model);
  };

  const activeMonsoonModel: MonsoonVisualModel =
    monsoonModel !== undefined ? monsoonModel : localMonsoonModel;
  const activeOutdoorOp: 'manual_crank' | 'motorized' =
    outdoorOperation !== undefined ? outdoorOperation : localOutdoorOp;
  const setOutdoorOp = (op: 'manual_crank' | 'motorized') => {
    setLocalOutdoorOp(op);
    if (onChangeOutdoorOperation) onChangeOutdoorOperation(op);
  };
  const setMonsoonModel = (model: MonsoonVisualModel) => {
    if (onChangeMonsoonModel) onChangeMonsoonModel(model);
    else setLocalMonsoonModel(model);
  };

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
  const maxWinW = 316;
  const maxWinH = 204;
  const ratio = Math.min(2.2, Math.max(0.75, safeW / safeH));

  let winW = maxWinW;
  let winH = winW / ratio;
  if (winH > maxWinH) {
    winH = maxWinH;
    winW = winH * ratio;
  }

  const winX = (canvasW - winW) / 2;
  const winY = 36 + (maxWinH - winH) / 2;

  const isCurtain = product.category === 'gorden' || product.category === 'vitrase';
  const coverPadX = mountType === 'outside' ? 12 : 0;
  const coverPadTop = mountType === 'outside' ? 14 : 0;
  const coverPadBottom = mountType === 'outside' ? (isCurtain ? 20 : 8) : 0;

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
          <h3 className="text-sm font-semibold text-[#141921]">
            {isKanopi
              ? activeKanopiKind === 'lipat'
                ? `Simulasi Kanopi Lipat ${
                    activeKanopiLipatModel === 'lengkung' ? 'Lengkung' : 'Standart'
                  }`
                : `Simulasi Kanopi Permanen (Model ${activeKanopiPermanenModel})`
              : isAwning
              ? 'Simulasi Awning Retractable'
              : isHnh
              ? 'Simulasi Rel H&H (RS / Hotel)'
              : isJipproll
              ? `Simulasi Jipproll ${activeJipprollModel}`
              : isSkylight
              ? 'Simulasi Atap Kaca Skylight'
              : isPvcStrip
              ? 'Simulasi Pintu Ruang Pendingin'
              : isRollerOutdoor
              ? 'Simulasi Roller Outdoor'
              : isMonsoon
              ? 'Simulasi Outdoor Teras'
              : isRoman
              ? romanMode === 'bars'
                ? 'Simulasi Roman Bars'
                : romanMode === 'tracks'
                ? 'Simulasi Rel / Track Roman Shade'
                : 'Simulasi Roman Shade'
              : 'Simulasi Visual Jendela'}
          </h3>
          <p className="text-xs text-[#525B6B] tabular-nums">
            {isKanopi
              ? activeKanopiKind === 'lipat'
                ? `Lebar ${Math.max(100, Number(widthCm) || 300)} × Depan ${Math.max(60, Number(heightCm) || 120)} cm · Dickson / Mehler`
                : `L ${Math.max(100, Number(widthCm) || 250)} cm · ${
                    kanopiFrameLabel || 'Alumunium'
                  } · ${activeKanopiPermanenModel >= 5 ? 'Model Kubah' : 'Rangka Permanen'}`
              : isAwning
              ? `Lebar ${Math.max(100, Number(widthCm) || 300)} × Proyeksi ${Math.max(100, Number(heightCm) || 200)} cm · ${
                  awningIsMotorized ? 'Motorized (Remote)' : 'Manual Hand Crank'
                }${awningHasBoxCover ? ' · Cover Box' : ''}`
              : isHnh
              ? `${hnhProfileLabel || 'H&H Track'} · Model ${
                  activeHnhShape === 'u_type'
                    ? 'U Type (2 sudut)'
                    : activeHnhShape === 'l_type'
                    ? 'L Type (1 sudut)'
                    : 'Lurus (--)'
                } · ${hnhHasMeshTop ? 'Kain RS (Jaring Atas)' : 'Kain Gorden Ekonomis'}`
              : isJipproll
              ? `Proporsi ${safeW} × ${safeH} cm · Frame Keliling ${
                  activeJipprollModel === '120' ? '120 mm' : '110 mm'
                } · ${jipprollIsMotorized ? 'Motorized' : 'Manual'}`
              : isSkylight
              ? `Lebar ${safeW} × Panjang ${safeH} cm · Model ${
                  activeSkylightModel === 'roman' ? 'Roman' : 'Flat'
                }${
                  activeSkylightModel === 'roman' && skylightBackingCount
                    ? ` · ${skylightBackingCount} backing bar`
                    : ''
                } · ${skylightIsMotorized ? 'Motorized' : 'Manual Spring'}`
              : isPvcStrip
              ? `Proporsi ${safeW} × ${safeH} cm · ${
                  activePvcStripModel === 'magnetic' ? 'Magnetic 35cm' : 'Reguler 20cm'
                } · ${pvcStripCount || (activePvcStripModel === 'magnetic' ? Math.max(1, Math.ceil(safeW / 35)) : Math.max(1, Math.ceil(safeW / 15)))} daun`
              : isRollerOutdoor
              ? `Proporsi ${safeW} × ${safeH} cm · Serge Ferrari · ${
                  activeOutdoorOp === 'motorized' ? 'Motorized (Remote)' : 'Manual Hand Crank'
                }`
              : isMonsoon
              ? `Proporsi ${safeW} × ${safeH} cm · Model ${
                  activeMonsoonModel === 'roman' ? 'Roman' : 'Roller'
                } · Kawat Sling`
              : isRoman
              ? `Proporsi ${safeW} × ${safeH} cm · ${
                  romanValanceStyle && romanValanceStyle !== 'none'
                    ? `Poni Tipe ${romanValanceStyle}`
                    : 'Tanpa Poni (Polos)'
                } · ${romanIsMotorized ? 'Motorized' : 'Manual'}`
              : `Proporsi ${safeW} × ${safeH} cm · ${
                  mountType === 'inside' ? 'Dalam Kusen' : 'Luar Kusen'
                }`}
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

      <div
        className="relative [&>svg]:max-h-[600px] [&>svg]:mx-auto"
        style={{ backgroundColor: wallHex }}
      >
        {isKanopi ? (
          /* Dedicated SharpPoint Kanopi Lipat & Permanen Architectural SVG Scene */
          <svg
            viewBox={`0 0 ${canvasW} ${canvasH}`}
            className="w-full h-auto block"
            style={{ filter: `brightness(${wallAmbient})` }}
            role="img"
            aria-label={`Simulasi Kanopi ${activeKanopiKind}`}
          >
            {(() => {
              const dispW = Math.max(120, Number(widthCm) || 300);
              const dispP = Math.max(80, Number(heightCm) || 120);
              const canopyBase = activeFabricOverride || '#008C6A';
              const canopyDark = shadeColor(canopyBase, -32);
              const canopyShadow = shadeColor(canopyBase, -52);
              const canopyLight = shadeColor(canopyBase, 24);
              const pipingColor = activeKanopiPiping ? '#F8FAFC' : canopyDark;
              const pipingW = activeKanopiPiping ? 1.5 : 0.8;

              // openness: 0 = Terbuka penuh (100% bentang), 100 = Terlipat rapat ke dinding (22% bentang)
              const extFrac =
                activeKanopiKind === 'permanen'
                  ? 1
                  : Math.max(0.22, 1 - (openness / 100) * 0.78);

              const skyTop =
                lightMode === 'malam' ? '#131D2B' : lightMode === 'sore' ? '#C97B57' : '#8EC5E8';
              const skyBot =
                lightMode === 'malam' ? '#243449' : lightMode === 'sore' ? '#F3CBA1' : '#DFEFF9';
              const wallTone =
                lightMode === 'malam' ? '#4C4A45' : lightMode === 'sore' ? '#E8D9C5' : '#EFECE5';
              const glassColor =
                lightMode === 'malam' ? '#F8DDA4' : lightMode === 'sore' ? '#95AEC1' : '#A9C8D9';

              const isRimpel =
                (activeKanopiKind === 'lipat' && activeKanopiLipatModel === 'standart') ||
                (activeKanopiKind === 'permanen' &&
                  (activeKanopiPermanenModel === 2 ||
                    activeKanopiPermanenModel === 4 ||
                    activeKanopiPermanenModel === 6));

              // Helper to create wavy scallop bottom valance
              const buildWavePath = (
                x1: number,
                y1: number,
                x2: number,
                y2: number,
                dropH: number,
                count: number
              ) => {
                const dx = (x2 - x1) / count;
                const dy = (y2 - y1) / count;
                let d = `M ${x1} ${y1} L ${x2} ${y2} L ${x2} ${y2 + dropH - 4}`;
                for (let i = count - 1; i >= 0; i--) {
                  const nx = x1 + i * dx;
                  const ny = y1 + i * dy;
                  const mx = nx + dx / 2;
                  const my = ny + dy / 2;
                  d += ` Q ${mx} ${my + dropH + 4} ${nx} ${ny + dropH - 4}`;
                }
                return `${d} Z`;
              };

              // Render shape geometry
              const wallX1 = 54;
              const wallX2 = 366;
              const isDome = activeKanopiKind === 'permanen' && activeKanopiPermanenModel === 6;
              const isTunnel = activeKanopiKind === 'permanen' && activeKanopiPermanenModel === 5;
              const isCurve =
                (activeKanopiKind === 'lipat' && activeKanopiLipatModel === 'lengkung') ||
                (activeKanopiKind === 'permanen' &&
                  (activeKanopiPermanenModel === 3 || activeKanopiPermanenModel === 4));

              // Anchor coordinates on facade window
              const cL = 94;
              const cR = 326;
              const topY = 74;
              const botYBase = topY + 62 * extFrac;
              const frontDropY = 18 * extFrac;
              const sideShiftX = 16 * extFrac;

              return (
                <>
                  <defs>
                    <linearGradient id="kpSky" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={skyTop} />
                      <stop offset="100%" stopColor={skyBot} />
                    </linearGradient>
                    <linearGradient id="kpShade" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={canopyLight} stopOpacity="0.22" />
                      <stop offset="100%" stopColor={canopyShadow} stopOpacity="0.28" />
                    </linearGradient>
                  </defs>

                  {/* Sky */}
                  <rect x="0" y="0" width={canvasW} height="244" fill="url(#kpSky)" />
                  {/* Ground / Terrace */}
                  <rect x="0" y="244" width={canvasW} height="41" fill={lightMode === 'malam' ? '#2A2D34' : '#CBC4B8'} />
                  {/* Residential Facade Wall */}
                  <rect x={wallX1} y="18" width={wallX2 - wallX1} height="226" fill={wallTone} stroke="#9E978B" strokeWidth="1" />
                  {/* Classic Crown Molding */}
                  <rect x={wallX1 - 6} y="14" width={wallX2 - wallX1 + 12} height="9" fill="#DDD7CB" stroke="#9E978B" strokeWidth="0.8" />
                  <rect x={wallX1 - 3} y="23" width={wallX2 - wallX1 + 6} height="4" fill="#E8E3D9" stroke="#9E978B" strokeWidth="0.6" />

                  {/* Residential Multi-pane Windows behind canopy */}
                  {[108, 178, 248].map((wx) => (
                    <g key={wx}>
                      <rect x={wx} y="106" width="60" height="114" fill="#FFFFFF" stroke="#9E978B" strokeWidth="1" />
                      <rect x={wx + 5} y="112" width="50" height="102" fill={glassColor} opacity={lightMode === 'malam' ? 0.85 : 0.78} />
                      <line x1={wx + 5} y1="163" x2={wx + 55} y2="163" stroke="#FFFFFF" strokeWidth="2.5" />
                      <line x1={wx + 30} y1="112" x2={wx + 30} y2="214" stroke="#FFFFFF" strokeWidth="2" />
                    </g>
                  ))}

                  {/* Cast shadow under canopy */}
                  <polygon
                    points={`${cL + 4},${topY + 12} ${cR - 4},${topY + 12} ${cR - 4},${botYBase + 26 * extFrac} ${cL + 4},${botYBase + 26 * extFrac}`}
                    fill="#141921"
                    opacity={0.14 + 0.14 * extFrac}
                  />

                  {/* KANOPI GEOMETRY */}
                  {isDome ? (
                    /* Model 6 — Kubah Bundar / Dome */
                    <g>
                      <path
                        d={`M 122 140 A 88 76 0 0 1 298 140 Z`}
                        fill={canopyBase}
                        stroke={canopyShadow}
                        strokeWidth="1"
                      />
                      <path
                        d={`M 122 140 A 88 76 0 0 1 298 140 Z`}
                        fill="url(#kpShade)"
                      />
                      {/* Dome ribs */}
                      {[-0.65, -0.32, 0, 0.32, 0.65].map((f, i) => (
                        <path
                          key={i}
                          d={`M 210 64 Q ${210 + f * 96} 102 ${210 + f * 88} 140`}
                          fill="none"
                          stroke={pipingColor}
                          strokeWidth={pipingW}
                        />
                      ))}
                      <ellipse cx="210" cy="140" rx="88" ry="12" fill={canopyShadow} stroke={pipingColor} strokeWidth={pipingW} />
                      {/* Rimpel around dome base */}
                      <path
                        d={buildWavePath(122, 140, 298, 140, 14, 12)}
                        fill={canopyDark}
                        stroke={pipingColor}
                        strokeWidth="1"
                      />
                    </g>
                  ) : isTunnel ? (
                    /* Model 5 — Kubah Panjang / Oval (Tunnel) */
                    <g>
                      {/* Main tunnel barrel */}
                      <path
                        d={`M 90 144 C 90 76, 130 68, 150 68 L 270 68 C 290 68, 330 76, 330 144 Z`}
                        fill={canopyBase}
                        stroke={canopyShadow}
                        strokeWidth="1"
                      />
                      <path
                        d={`M 90 144 C 90 76, 130 68, 150 68 L 270 68 C 290 68, 330 76, 330 144 Z`}
                        fill="url(#kpShade)"
                      />
                      {/* Horizontal & radial ribs */}
                      {[150, 190, 230, 270].map((rx) => (
                        <line key={rx} x1={rx} y1="68" x2={rx} y2="144" stroke={pipingColor} strokeWidth={pipingW} />
                      ))}
                      <path d="M 102 108 Q 210 92 318 108" fill="none" stroke={pipingColor} strokeWidth={pipingW} />
                      {/* Side arch curve */}
                      <path d="M 90 144 C 90 76, 130 68, 150 68" fill="none" stroke={pipingColor} strokeWidth={pipingW} />
                      <path d="M 330 144 C 330 76, 290 68, 270 68" fill="none" stroke={pipingColor} strokeWidth={pipingW} />
                      <line x1="90" y1="144" x2="330" y2="144" stroke={pipingColor} strokeWidth={pipingW} />
                    </g>
                  ) : isCurve ? (
                    /* Lengkung (Lipat Lengkung / Permanen Model 3 & 4) */
                    <g>
                      {/* Underside dark shadow arc */}
                      <path
                        d={`M ${cL} ${botYBase} Q ${cL + 12} ${topY} ${cL + 42} ${topY} L ${cR - 42} ${topY} Q ${cR - 12} ${topY} ${cR} ${botYBase} Z`}
                        fill={canopyShadow}
                      />
                      {/* Curved canopy body */}
                      <path
                        d={`M ${cL} ${botYBase} C ${cL - 4} ${topY + 4}, ${cL + 18} ${topY}, ${cL + 36} ${topY} L ${cR - 36} ${topY} C ${cR - 18} ${topY}, ${cR + 4} ${topY + 4}, ${cR} ${botYBase} Z`}
                        fill={canopyBase}
                        stroke={canopyShadow}
                        strokeWidth="1"
                      />
                      <path
                        d={`M ${cL} ${botYBase} C ${cL - 4} ${topY + 4}, ${cL + 18} ${topY}, ${cL + 36} ${topY} L ${cR - 36} ${topY} C ${cR - 18} ${topY}, ${cR + 4} ${topY + 4}, ${cR} ${botYBase} Z`}
                        fill="url(#kpShade)"
                      />
                      {/* Side curved ribs (matches Hal. 36 Lipat Lengkung photo) */}
                      {[0.25, 0.55, 0.8].map((t, i) => {
                        const ry = topY + (botYBase - topY) * t;
                        const pad = 12 * (1 - t);
                        return (
                          <path
                            key={i}
                            d={`M ${cL + pad} ${ry} Q ${(cL + cR) / 2} ${ry - 10 * extFrac} ${cR - pad} ${ry}`}
                            fill="none"
                            stroke={pipingColor}
                            strokeWidth={pipingW}
                            opacity="0.92"
                          />
                        );
                      })}
                      {/* Side pivot fan lines */}
                      <path d={`M ${cL + 3} ${botYBase} Q ${cL + 22} ${topY + 12} ${cL + 36} ${topY}`} fill="none" stroke={pipingColor} strokeWidth={pipingW} />
                      <path d={`M ${cR - 3} ${botYBase} Q ${cR - 22} ${topY + 12} ${cR - 36} ${topY}`} fill="none" stroke={pipingColor} strokeWidth={pipingW} />
                      {/* Front edge piping */}
                      <line x1={cL} y1={botYBase} x2={cR} y2={botYBase} stroke={pipingColor} strokeWidth={pipingW} />
                      {/* Optional Rimpel (Model 4) */}
                      {isRimpel && (
                        <path
                          d={buildWavePath(cL, botYBase, cR, botYBase, 14, 14)}
                          fill={canopyDark}
                          stroke={pipingColor}
                          strokeWidth="1"
                        />
                      )}
                    </g>
                  ) : (
                    /* Segitiga / Standart (Lipat Standart / Permanen Model 1 & 2) */
                    <g>
                      {/* Main sloped trapezoid front face */}
                      <polygon
                        points={`${cL + sideShiftX * 0.35},${topY} ${cR - sideShiftX * 0.35},${topY} ${cR},${botYBase} ${cL},${botYBase}`}
                        fill={canopyBase}
                        stroke={canopyShadow}
                        strokeWidth="1"
                      />
                      <polygon
                        points={`${cL + sideShiftX * 0.35},${topY} ${cR - sideShiftX * 0.35},${topY} ${cR},${botYBase} ${cL},${botYBase}`}
                        fill="url(#kpShade)"
                      />
                      {/* Horizontal white piping seams (just like SharpPoint Residential photo) */}
                      {[0.35, 0.72].map((t, i) => {
                        const ry = topY + (botYBase - topY) * t;
                        const inset = sideShiftX * 0.35 * (1 - t);
                        return (
                          <line
                            key={i}
                            x1={cL + inset}
                            y1={ry}
                            x2={cR - inset}
                            y2={ry}
                            stroke={pipingColor}
                            strokeWidth={pipingW}
                          />
                        );
                      })}
                      {/* Side triangular gussets showing folding structure */}
                      <polygon
                        points={`${cL + sideShiftX * 0.35},${topY} ${cL},${botYBase} ${cL + sideShiftX * 0.35},${botYBase - frontDropY * 0.2}`}
                        fill={canopyDark}
                        stroke={pipingColor}
                        strokeWidth={pipingW}
                      />
                      <polygon
                        points={`${cR - sideShiftX * 0.35},${topY} ${cR},${botYBase} ${cR - sideShiftX * 0.35},${botYBase - frontDropY * 0.2}`}
                        fill={canopyDark}
                        stroke={pipingColor}
                        strokeWidth={pipingW}
                      />
                      {/* Folding frame indicator lines on side */}
                      {activeKanopiKind === 'lipat' && (
                        <>
                          <line
                            x1={cL + sideShiftX * 0.35}
                            y1={topY + (botYBase - topY) * 0.5}
                            x2={cL + sideShiftX * 0.15}
                            y2={botYBase}
                            stroke="#CBD2DC"
                            strokeWidth="1.2"
                            opacity="0.85"
                          />
                          <line
                            x1={cR - sideShiftX * 0.35}
                            y1={topY + (botYBase - topY) * 0.5}
                            x2={cR - sideShiftX * 0.15}
                            y2={botYBase}
                            stroke="#CBD2DC"
                            strokeWidth="1.2"
                            opacity="0.85"
                          />
                        </>
                      )}
                      {/* Front valance edge */}
                      <line x1={cL} y1={botYBase} x2={cR} y2={botYBase} stroke={pipingColor} strokeWidth={pipingW} />
                      {/* Optional Rimpel Gelombang (Lipat Standart / Permanen Model 2) */}
                      {isRimpel && (
                        <path
                          d={buildWavePath(cL, botYBase, cR, botYBase, 14, 15)}
                          fill={canopyDark}
                          stroke={pipingColor}
                          strokeWidth="1"
                        />
                      )}
                    </g>
                  )}

                  {/* Dimension Badge */}
                  <g>
                    <rect
                      x={canvasW / 2 - 72}
                      y="254"
                      width="144"
                      height="19"
                      rx="4"
                      fill="#FFFFFF"
                      fillOpacity="0.92"
                      stroke="#D4D8E1"
                      strokeWidth="0.8"
                    />
                    <text
                      x={canvasW / 2}
                      y="267"
                      textAnchor="middle"
                      fill="#141921"
                      fontSize="9.5"
                      fontWeight="600"
                      fontFamily="ui-monospace, monospace"
                    >
                      {activeKanopiKind === 'lipat'
                        ? `L ${dispW} × P ${dispP} cm`
                        : `L ${dispW} · A ${kanopiSideHeightCm || 100} · B ${kanopiSlopeDepthCm || 120} cm`}
                    </text>
                  </g>
                </>
              );
            })()}
          </svg>
        ) : isAwning ? (
          /* Dedicated Retractable Cafe/Terrace Awning Perspective SVG Scene */
          <svg
            viewBox={`0 0 ${canvasW} ${canvasH}`}
            className="w-full h-auto block"
            style={{ filter: `brightness(${wallAmbient})` }}
            role="img"
            aria-label={`Simulasi Awning lebar ${widthCm} cm proyeksi ${heightCm} cm`}
          >
            {(() => {
              const dispW = Math.max(155, Number(widthCm) || 350);
              const dispP = Math.max(150, Number(heightCm) || 250);
              // openness: 0 = terbentang penuh (100% proyeksi), 100 = tergulung rapat ke dinding (12% proyeksi)
              const extFrac = Math.max(0.12, 1 - (openness / 100) * 0.88);
              const canopyBaseColor = activeFabricOverride || '#EAB308';
              const canopyDark = shadeColor(canopyBaseColor, -34);
              const canopyShadow = shadeColor(canopyBaseColor, -55);
              const canopyLight = shadeColor(canopyBaseColor, 26);

              // Sky gradient colors based on lightMode
              const awSkyTop =
                lightMode === 'malam' ? '#131D2B' : lightMode === 'sore' ? '#C97B57' : '#8EC5E8';
              const awSkyBot =
                lightMode === 'malam' ? '#243449' : lightMode === 'sore' ? '#F3CBA1' : '#DFEFF9';
              const wallTone =
                lightMode === 'malam' ? '#4C4A45' : lightMode === 'sore' ? '#E4D5C1' : '#EDE8DF';
              const glassColor =
                lightMode === 'malam' ? '#F8DDA4' : lightMode === 'sore' ? '#95AEC1' : '#A9C8D9';

              // Perspective Awning Anchor (mounted on right-angled storefront facade)
              const backLeftX = 88;
              const backRightX = 332;
              const mountY = 82;
              const maxOutLeftX = 44;
              const maxOutRightX = 376;
              const maxDropY = 148;

              const projRatio = Math.min(1.15, Math.max(0.7, dispP / 250));
              const frontLeftX = backLeftX - (backLeftX - maxOutLeftX) * extFrac * Math.min(1, projRatio);
              const frontRightX = backRightX + (maxOutRightX - backRightX) * extFrac * Math.min(1, projRatio);
              const frontY = mountY + (maxDropY - mountY) * extFrac * Math.min(1.12, projRatio);
              const valanceH = activeAwningValance === 'wave' ? 18 : 14;

              // Number of fabric stripes across width
              const stripeCount = Math.max(8, Math.min(18, Math.round(dispW / 32)));
              const stripes = Array.from({ length: stripeCount }, (_, i) => i);

              // Articulated folding arm coordinates (left & right)
              const armMountLX = backLeftX + 18;
              const armMountRX = backRightX - 18;
              const armFrontLX = frontLeftX + 20;
              const armFrontRX = frontRightX - 20;
              const elbowLX = (armMountLX + armFrontLX) / 2 + 8 * (1 - extFrac * 0.5);
              const elbowRX = (armMountRX + armFrontRX) / 2 - 8 * (1 - extFrac * 0.5);
              const elbowY = mountY + (frontY - mountY) * 0.52 + 12 * extFrac + 18 * (1 - extFrac);

              // Ground shadow cast by extended canopy
              const shadowDropX = 12 * extFrac;
              const shadowY = 236;

              // Wave valance path along front bar
              const waveCount = 12;
              const segW = (frontRightX - frontLeftX) / waveCount;
              let valancePath = `M ${frontLeftX} ${frontY} L ${frontRightX} ${frontY} `;
              if (activeAwningValance === 'wave') {
                valancePath += `L ${frontRightX} ${frontY + valanceH - 5}`;
                for (let i = waveCount - 1; i >= 0; i--) {
                  const x1 = frontLeftX + i * segW;
                  const xm = x1 + segW / 2;
                  valancePath += ` Q ${xm} ${frontY + valanceH + 4} ${x1} ${frontY + valanceH - 5}`;
                }
                valancePath += ' Z';
              } else {
                valancePath += `L ${frontRightX} ${frontY + valanceH} L ${frontLeftX} ${frontY + valanceH} Z`;
              }

              return (
                <>
                  <defs>
                    <linearGradient id="awningSky" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={awSkyTop} />
                      <stop offset="100%" stopColor={awSkyBot} />
                    </linearGradient>
                    <linearGradient id="awningCanopyShade" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={canopyLight} stopOpacity="0.18" />
                      <stop offset="100%" stopColor={canopyShadow} stopOpacity="0.28" />
                    </linearGradient>
                    <clipPath id="awningCanopyClip">
                      <polygon
                        points={`${backLeftX},${mountY} ${backRightX},${mountY} ${frontRightX},${frontY} ${frontLeftX},${frontY}`}
                      />
                    </clipPath>
                    <clipPath id="awningValanceClip">
                      <path d={valancePath} />
                    </clipPath>
                  </defs>

                  {/* Sky Background */}
                  <rect x="0" y="0" width={canvasW} height="236" fill="url(#awningSky)" />
                  {/* Distant Ground / Terrace Deck */}
                  <rect x="0" y="236" width={canvasW} height="49" fill={lightMode === 'malam' ? '#2A2D34' : '#CFC8BD'} />
                  <line x1="0" y1="236" x2={canvasW} y2="236" stroke="#9D968A" strokeWidth="1" />
                  {/* Sidewalk paving lines */}
                  <path d="M 60 236 L 20 285 M 160 236 L 145 285 M 260 236 L 275 285 M 360 236 L 400 285" stroke={lightMode === 'malam' ? '#393E47' : '#BCB4A7'} strokeWidth="1" opacity="0.65" />

                  {/* Building Storefront Wall */}
                  <rect x="52" y="22" width="316" height="214" fill={wallTone} stroke="#8B8378" strokeWidth="1" />
                  {/* Subtle roof parapet trim */}
                  <rect x="46" y="16" width="328" height="10" rx="1" fill={lightMode === 'malam' ? '#34363C' : '#D2C8B8'} stroke="#8B8378" strokeWidth="0.8" />
                  {/* Upper facade texture lines */}
                  {[40, 56, 72].map((ly) => (
                    <line key={ly} x1="56" y1={ly} x2="364" y2={ly} stroke="#000" strokeOpacity="0.04" strokeWidth="1" />
                  ))}

                  {/* Cafe / Shop Window & Door Frame behind awning */}
                  <rect x="92" y="114" width="236" height="122" fill="#3B3A38" rx="2" />
                  {/* Left window pane */}
                  <rect x="98" y="120" width="76" height="86" fill={glassColor} opacity={lightMode === 'malam' ? 0.85 : 0.78} />
                  <line x1="98" y1="163" x2="174" y2="163" stroke="#3B3A38" strokeWidth="2.5" />
                  {/* Right window pane */}
                  <rect x="246" y="120" width="76" height="86" fill={glassColor} opacity={lightMode === 'malam' ? 0.85 : 0.78} />
                  <line x1="246" y1="163" x2="322" y2="163" stroke="#3B3A38" strokeWidth="2.5" />
                  {/* Center Glass Entry Door */}
                  <rect x="180" y="120" width="60" height="112" fill={glassColor} opacity={lightMode === 'malam' ? 0.92 : 0.72} />
                  <line x1="210" y1="120" x2="210" y2="232" stroke="#3B3A38" strokeWidth="2" />
                  <rect x="204" y="172" width="3" height="16" rx="1" fill="#D4D8E1" />
                  <rect x="213" y="172" width="3" height="16" rx="1" fill="#D4D8E1" />

                  {/* Under-canopy cast shadow on storefront wall */}
                  <polygon
                    points={`${backLeftX},${mountY + 4} ${backRightX},${mountY + 4} ${backRightX},${frontY + 26 * extFrac} ${backLeftX},${frontY + 26 * extFrac}`}
                    fill="#141921"
                    opacity={0.14 + 0.14 * extFrac}
                  />

                  {/* Ground shadow on patio */}
                  <polygon
                    points={`${frontLeftX},${shadowY} ${frontRightX},${shadowY} ${frontRightX + shadowDropX},${shadowY + 22 * extFrac} ${frontLeftX + shadowDropX},${shadowY + 22 * extFrac}`}
                    fill="#141921"
                    opacity={0.1 + 0.12 * extFrac}
                  />

                  {/* Articulated Folding Scissor Arms (underneath canopy) */}
                  <g opacity={0.95}>
                    {/* Left Arm */}
                    <line x1={armMountLX} y1={mountY + 6} x2={elbowLX} y2={elbowY} stroke="#B8C0CC" strokeWidth="5" strokeLinecap="round" />
                    <line x1={armMountLX} y1={mountY + 6} x2={elbowLX} y2={elbowY} stroke="#5F6773" strokeWidth="1.2" strokeLinecap="round" />
                    <line x1={elbowLX} y1={elbowY} x2={armFrontLX} y2={frontY + 1} stroke="#CBD2DC" strokeWidth="4.2" strokeLinecap="round" />
                    <circle cx={elbowLX} cy={elbowY} r="3.4" fill="#3B424C" stroke="#E2E5EC" strokeWidth="0.9" />
                    {/* Right Arm */}
                    <line x1={armMountRX} y1={mountY + 6} x2={elbowRX} y2={elbowY} stroke="#B8C0CC" strokeWidth="5" strokeLinecap="round" />
                    <line x1={armMountRX} y1={mountY + 6} x2={elbowRX} y2={elbowY} stroke="#5F6773" strokeWidth="1.2" strokeLinecap="round" />
                    <line x1={elbowRX} y1={elbowY} x2={armFrontRX} y2={frontY + 1} stroke="#CBD2DC" strokeWidth="4.2" strokeLinecap="round" />
                    <circle cx={elbowRX} cy={elbowY} r="3.4" fill="#3B424C" stroke="#E2E5EC" strokeWidth="0.9" />
                  </g>

                  {/* Canopy Underside lip for 3D thickness */}
                  <polygon
                    points={`${frontLeftX},${frontY - 2} ${frontRightX},${frontY - 2} ${frontRightX},${frontY + 4} ${frontLeftX},${frontY + 4}`}
                    fill={canopyShadow}
                  />

                  {/* Main Sloped Canopy Surface */}
                  <polygon
                    points={`${backLeftX},${mountY} ${backRightX},${mountY} ${frontRightX},${frontY} ${frontLeftX},${frontY}`}
                    fill={canopyBaseColor}
                    stroke={canopyShadow}
                    strokeWidth="0.8"
                  />

                  {/* Optional Striped Pattern across sloped canopy */}
                  {activeAwningStriped && (
                    <g clipPath="url(#awningCanopyClip)">
                      {stripes.map((idx) => {
                        if (idx % 2 === 1) return null;
                        const t0 = idx / stripeCount;
                        const t1 = (idx + 1) / stripeCount;
                        const bx0 = backLeftX + (backRightX - backLeftX) * t0;
                        const bx1 = backLeftX + (backRightX - backLeftX) * t1;
                        const fx0 = frontLeftX + (frontRightX - frontLeftX) * t0;
                        const fx1 = frontLeftX + (frontRightX - frontLeftX) * t1;
                        return (
                          <polygon
                            key={idx}
                            points={`${bx0},${mountY} ${bx1},${mountY} ${fx1},${frontY} ${fx0},${frontY}`}
                            fill="#F8FAFC"
                            opacity="0.88"
                          />
                        );
                      })}
                    </g>
                  )}

                  {/* Shading gradient overlay on canopy */}
                  <polygon
                    points={`${backLeftX},${mountY} ${backRightX},${mountY} ${frontRightX},${frontY} ${frontLeftX},${frontY}`}
                    fill="url(#awningCanopyShade)"
                  />

                  {/* Subtle front roller bar */}
                  <line
                    x1={frontLeftX}
                    y1={frontY}
                    x2={frontRightX}
                    y2={frontY}
                    stroke={canopyDark}
                    strokeWidth="2.5"
                  />

                  {/* Valance Flap (Gelombang / Lurus) */}
                  <path d={valancePath} fill={canopyDark} stroke={canopyShadow} strokeWidth="0.8" />
                  {activeAwningStriped && (
                    <g clipPath="url(#awningValanceClip)">
                      {stripes.map((idx) => {
                        if (idx % 2 === 1) return null;
                        const x0 = frontLeftX + (frontRightX - frontLeftX) * (idx / stripeCount);
                        const w = (frontRightX - frontLeftX) / stripeCount;
                        return (
                          <rect
                            key={idx}
                            x={x0}
                            y={frontY}
                            width={w}
                            height={valanceH + 6}
                            fill="#E2E8F0"
                            opacity="0.88"
                          />
                        );
                      })}
                    </g>
                  )}
                  {/* Decorative trim border along valance bottom */}
                  <path
                    d={valancePath}
                    fill="none"
                    stroke="#F8FAFC"
                    strokeOpacity="0.65"
                    strokeWidth="1.2"
                  />

                  {/* Top Wall Mount Roller Bar / Optional Aluminum Cover Box (Flassing) */}
                  {awningHasBoxCover ? (
                    <g>
                      <rect
                        x={backLeftX - 8}
                        y={mountY - 12}
                        width={backRightX - backLeftX + 16}
                        height="15"
                        rx="3"
                        fill="#3B424C"
                        stroke="#1F252E"
                        strokeWidth="1"
                      />
                      <rect
                        x={backLeftX - 6}
                        y={mountY - 10}
                        width={backRightX - backLeftX + 12}
                        height="3.5"
                        rx="1"
                        fill="#64748B"
                        opacity="0.55"
                      />
                      {/* End caps */}
                      <rect x={backLeftX - 10} y={mountY - 12} width="4" height="15" rx="1" fill="#1F252E" />
                      <rect x={backRightX + 6} y={mountY - 12} width="4" height="15" rx="1" fill="#1F252E" />
                    </g>
                  ) : (
                    <rect
                      x={backLeftX - 3}
                      y={mountY - 6}
                      width={backRightX - backLeftX + 6}
                      height="8"
                      rx="3"
                      fill="#4B5563"
                      stroke="#1F2937"
                      strokeWidth="0.9"
                    />
                  )}

                  {/* Motor indicator badge when motorized */}
                  {awningIsMotorized && (
                    <g>
                      <rect x={backRightX - 38} y={mountY - 29} width="42" height="14" rx="3" fill="#1E5C53" />
                      <text
                        x={backRightX - 17}
                        y={mountY - 19}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="7.5"
                        fontWeight="700"
                        fontFamily="ui-monospace, monospace"
                      >
                        MOTOR
                      </text>
                    </g>
                  )}

                  {/* Dimension Callout */}
                  <g>
                    <line
                      x1={frontLeftX}
                      y1="262"
                      x2={frontRightX}
                      y2="262"
                      stroke="#141921"
                      strokeWidth="1"
                      strokeOpacity="0.55"
                    />
                    <line x1={frontLeftX} y1="257" x2={frontLeftX} y2="267" stroke="#141921" strokeWidth="1" strokeOpacity="0.55" />
                    <line x1={frontRightX} y1="257" x2={frontRightX} y2="267" stroke="#141921" strokeWidth="1" strokeOpacity="0.55" />
                    <rect x={canvasW / 2 - 58} y="253" width="116" height="18" rx="4" fill="#FFFFFF" fillOpacity="0.92" stroke="#D4D8E1" strokeWidth="0.8" />
                    <text
                      x={canvasW / 2}
                      y="265"
                      textAnchor="middle"
                      fill="#141921"
                      fontSize="9.5"
                      fontWeight="600"
                      fontFamily="ui-monospace, monospace"
                    >
                      L {dispW} × P {dispP} cm
                    </text>
                  </g>
                </>
              );
            })()}
          </svg>
        ) : isHnh ? (
          /* Dedicated Hospital & Hotel Track (H&H) 3D Perspective Room Divider SVG Scene */
          <svg
            viewBox={`0 0 ${canvasW} ${canvasH}`}
            className="w-full h-auto block"
            style={{ filter: `brightness(${wallAmbient})` }}
            role="img"
            aria-label={`Simulasi rel H&H model ${activeHnhShape} lebar ${safeW} cm`}
          >
            {(() => {
              const isU = activeHnhShape === 'u_type';
              const isL = activeHnhShape === 'l_type';
              const ceilY = 26;
              const trackY = hnhHasPipes ? 74 : 38;
              const floorY = 248;
              const curBottomY = floorY - 10;

              const fx1 = isU ? 82 : isL ? 72 : 52;
              const fx2 = isU ? 338 : isL ? 302 : 368;
              const bx1 = 128;
              const bx2 = 292;
              const backY = trackY - 14;

              const drawRatio = Math.max(0.18, Math.min(1, 1 - openness / 100));
              const curtainSpan = (fx2 - fx1) * drawRatio;
              const curtainX1 = fx1;
              const curtainX2 = fx1 + curtainSpan;
              const folds = Math.max(4, Math.round(curtainSpan / 13));
              const foldW = curtainSpan / folds;

              const fabLight = shadeColor(baseColor, 22);
              const fabDark = shadeColor(baseColor, -26);
              const meshH = hnhHasMeshTop ? 34 : 0;

              const sideLabel =
                hnhSideDepthCm && hnhSideDepthCm > 0 ? `Sisi ${hnhSideDepthCm} cm` : '';
              const roomWall =
                lightMode === 'malam'
                  ? '#1E2733'
                  : lightMode === 'sore'
                  ? '#EFE4D6'
                  : '#F2F5F7';
              const floorColor =
                lightMode === 'malam'
                  ? '#141B23'
                  : lightMode === 'sore'
                  ? '#D8C8B4'
                  : '#E2E7EA';

              return (
                <>
                  <defs>
                    <linearGradient id="hnhCeil" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={lightMode === 'malam' ? '#253140' : '#FFFFFF'} />
                      <stop offset="100%" stopColor={lightMode === 'malam' ? '#1B2430' : '#E9EEF2'} />
                    </linearGradient>
                    <linearGradient id="hnhFabFold" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor={fabDark} />
                      <stop offset="42%" stopColor={fabLight} />
                      <stop offset="75%" stopColor={baseColor} />
                      <stop offset="100%" stopColor={fabDark} />
                    </linearGradient>
                    <pattern id="hnhMeshPat" width="5" height="5" patternUnits="userSpaceOnUse">
                      <path
                        d="M 0 0 L 5 5 M 5 0 L 0 5"
                        stroke={shadeColor(baseColor, -35)}
                        strokeWidth={0.55}
                        opacity={0.55}
                      />
                    </pattern>
                  </defs>

                  <rect x={0} y={0} width={canvasW} height={ceilY + 26} fill="url(#hnhCeil)" />
                  <rect x={0} y={ceilY + 26} width={canvasW} height={floorY - ceilY - 26} fill={roomWall} />
                  <rect x={0} y={floorY} width={canvasW} height={canvasH - floorY} fill={floorColor} />
                  <line x1={0} y1={floorY} x2={canvasW} y2={floorY} stroke="#CBD5E1" strokeWidth={1} />

                  {[85, 165, 255, 335].map((gx) => (
                    <line
                      key={gx}
                      x1={gx}
                      y1={0}
                      x2={canvasW / 2 + (gx - canvasW / 2) * 0.72}
                      y2={ceilY + 26}
                      stroke="#CBD5E1"
                      strokeWidth={0.6}
                      opacity={lightMode === 'malam' ? 0.15 : 0.45}
                    />
                  ))}

                  {/* Hospital bed silhouette behind divider */}
                  <g opacity={lightMode === 'malam' ? 0.35 : 0.65}>
                    <rect x={156} y={196} width={108} height={38} rx={4} fill="#FFFFFF" stroke="#CBD5E1" />
                    <rect x={162} y={188} width={32} height={11} rx={3} fill="#E2E8F0" />
                    <line x1={164} y1={234} x2={164} y2={248} stroke="#94A3B8" strokeWidth={3} />
                    <line x1={256} y1={234} x2={256} y2={248} stroke="#94A3B8" strokeWidth={3} />
                    <rect x={282} y={206} width={22} height={42} rx={2} fill="#CBD5E1" />
                  </g>

                  {isU && (
                    <g>
                      {hnhHasPipes && (
                        <>
                          <line x1={bx1} y1={ceilY - 4} x2={bx1} y2={backY} stroke="#B8C2CC" strokeWidth={3} />
                          <circle cx={bx1} cy={ceilY - 4} r={3.5} fill="#94A3B8" />
                        </>
                      )}
                      <polygon
                        points={`${fx1},${trackY + 4} ${bx1},${backY + 4} ${bx1},${curBottomY - 18} ${fx1},${curBottomY}`}
                        fill={shadeColor(baseColor, -14)}
                        opacity={0.78}
                      />
                      {hnhHasMeshTop && (
                        <polygon
                          points={`${fx1},${trackY + 4} ${bx1},${backY + 4} ${bx1},${backY + 4 + meshH * 0.72} ${fx1},${trackY + 4 + meshH}`}
                          fill="url(#hnhMeshPat)"
                        />
                      )}
                      <line x1={bx1} y1={backY} x2={fx1 + 14} y2={trackY} stroke="#D8DEE6" strokeWidth={5.5} strokeLinecap="round" />
                      <line x1={bx1} y1={backY} x2={fx1 + 14} y2={trackY} stroke="#FFFFFF" strokeWidth={2} />
                    </g>
                  )}

                  {(isL || isU) && (
                    <g>
                      {hnhHasPipes && (
                        <>
                          <line x1={bx2} y1={ceilY - 4} x2={bx2} y2={backY} stroke="#B8C2CC" strokeWidth={3} />
                          <circle cx={bx2} cy={ceilY - 4} r={3.5} fill="#94A3B8" />
                        </>
                      )}
                      <polygon
                        points={`${fx2},${trackY + 4} ${bx2},${backY + 4} ${bx2},${curBottomY - 18} ${fx2},${curBottomY}`}
                        fill={shadeColor(baseColor, -18)}
                        opacity={0.82}
                      />
                      {hnhHasMeshTop && (
                        <polygon
                          points={`${fx2},${trackY + 4} ${bx2},${backY + 4} ${bx2},${backY + 4 + meshH * 0.72} ${fx2},${trackY + 4 + meshH}`}
                          fill="url(#hnhMeshPat)"
                        />
                      )}
                      <line x1={bx2} y1={backY} x2={fx2 - 14} y2={trackY} stroke="#D8DEE6" strokeWidth={5.5} strokeLinecap="round" />
                      <line x1={bx2} y1={backY} x2={fx2 - 14} y2={trackY} stroke="#FFFFFF" strokeWidth={2} />
                    </g>
                  )}

                  {hnhHasPipes && (
                    <g>
                      {[0, 0.33, 0.67, 1].map((t, i) => {
                        const px = fx1 + (fx2 - fx1) * t;
                        return (
                          <g key={i}>
                            <line x1={px} y1={ceilY - 2} x2={px} y2={trackY} stroke="#AEB8C4" strokeWidth={3.2} />
                            <line x1={px - 0.6} y1={ceilY - 2} x2={px - 0.6} y2={trackY} stroke="#FFFFFF" strokeWidth={0.9} opacity={0.7} />
                            <rect x={px - 5} y={ceilY - 5} width={10} height={4} rx={1} fill="#94A3B8" />
                            <rect x={px - 4} y={trackY - 5} width={8} height={5} rx={1} fill="#94A3B8" />
                          </g>
                        );
                      })}
                    </g>
                  )}

                  <rect x={fx1 - 2} y={trackY - 3.5} width={fx2 - fx1 + 4} height={7} rx={3} fill="#DCE2E8" stroke="#94A3B8" strokeWidth={0.8} />
                  <line x1={fx1} y1={trackY - 1.2} x2={fx2} y2={trackY - 1.2} stroke="#FFFFFF" strokeWidth={1.6} />

                  {Array.from({ length: Math.max(4, Math.floor((fx2 - fx1) / 14)) }).map((_, i) => {
                    const cx = fx1 + 8 + i * 14;
                    if (cx > fx2 - 6) return null;
                    return <circle key={i} cx={cx} cy={trackY + 4.5} r={1.8} fill="#64748B" />;
                  })}

                  <g>
                    {Array.from({ length: folds }).map((_, idx) => {
                      const x = curtainX1 + idx * foldW;
                      return (
                        <g key={idx}>
                          <rect
                            x={x}
                            y={trackY + 6 + meshH}
                            width={foldW + 0.6}
                            height={curBottomY - (trackY + 6 + meshH)}
                            fill="url(#hnhFabFold)"
                          />
                          {hnhHasMeshTop ? (
                            <>
                              <rect x={x} y={trackY + 6} width={foldW + 0.6} height={meshH} fill={shadeColor(baseColor, 26)} opacity={0.45} />
                              <rect x={x} y={trackY + 6} width={foldW + 0.6} height={meshH} fill="url(#hnhMeshPat)" />
                            </>
                          ) : (
                            <rect x={x} y={trackY + 6} width={foldW + 0.6} height={12} fill="url(#hnhFabFold)" />
                          )}
                          <line x1={x + foldW * 0.5} y1={trackY + 6} x2={x + foldW * 0.5} y2={trackY + 13} stroke={fabDark} strokeWidth={0.9} opacity={0.55} />
                        </g>
                      );
                    })}
                    {hnhHasMeshTop && (
                      <line x1={curtainX1} y1={trackY + 6 + meshH} x2={curtainX2} y2={trackY + 6 + meshH} stroke={shadeColor(baseColor, -22)} strokeWidth={1.3} opacity={0.65} />
                    )}
                    <rect x={curtainX1} y={curBottomY + 2} width={curtainSpan} height={5} rx={2} fill="#000000" opacity={0.09} />
                  </g>

                  <g transform="translate(14, 14)">
                    <rect x={0} y={0} width={78} height={54} rx={5} fill="#FFFFFF" opacity={0.92} stroke="#DCE2E8" />
                    <text x={39} y={11} textAnchor="middle" fontSize={7.5} fontWeight={700} fill="#1E5C53">
                      DENAH {activeHnhShape === 'u_type' ? 'U' : activeHnhShape === 'l_type' ? 'L' : 'LURUS'}
                    </text>
                    {isU ? (
                      <path d="M 20 20 L 20 38 Q 20 44 26 44 L 52 44 Q 58 44 58 38 L 58 20" fill="none" stroke="#1E5C53" strokeWidth={2.8} strokeLinecap="round" />
                    ) : isL ? (
                      <path d="M 20 40 L 50 40 Q 58 40 58 32 L 58 20" fill="none" stroke="#1E5C53" strokeWidth={2.8} strokeLinecap="round" />
                    ) : (
                      <line x1={16} y1={34} x2={62} y2={34} stroke="#1E5C53" strokeWidth={2.8} strokeLinecap="round" />
                    )}
                    <rect x={16} y={18} width={5} height={4} fill="#EAB308" opacity={isU ? 1 : 0} />
                    <rect x={56} y={18} width={5} height={4} fill="#EAB308" opacity={isU || isL ? 1 : 0} />
                  </g>

                  <g>
                    <rect x={canvasW / 2 - 74} y={floorY + 11} width={148} height={16} rx={4} fill="#FFFFFF" stroke="#E2E5EC" />
                    <text x={canvasW / 2} y={floorY + 22} textAnchor="middle" fontSize={9} fontWeight={600} fill="#141921" fontFamily="monospace">
                      L {safeW} cm{sideLabel ? ` · ${sideLabel}` : ''}
                    </text>
                  </g>
                </>
              );
            })()}
          </svg>
        ) : isJipproll ? (
          /* Dedicated Jipproll Framed Roller Blinds SVG Scene (Top Cassette + Full Perimeter Frame) */
          <svg
            viewBox={`0 0 ${canvasW} ${canvasH}`}
            className="w-full h-auto block"
            style={{ filter: `brightness(${wallAmbient})` }}
            role="img"
            aria-label={`Simulasi Jipproll ${activeJipprollModel} lebar ${safeW} kali tinggi ${safeH} cm`}
          >
            {(() => {
              const aspect = Math.min(2.15, Math.max(0.85, safeW / Math.max(100, safeH)));
              const maxFrameW = 336;
              const maxFrameH = 202;
              let frameW = maxFrameW;
              let frameH = frameW / aspect;
              if (frameH > maxFrameH) {
                frameH = maxFrameH;
                frameW = frameH * aspect;
              }
              const fx = (canvasW - frameW) / 2;
              const fy = 36 + (maxFrameH - frameH) / 2;

              const is120 = activeJipprollModel === '120';
              const boxH = is120 ? 22 : 18;
              const sideW = is120 ? 11 : 9;
              const bottomFrameH = is120 ? 9 : 7;

              const innerX = fx + sideW;
              const innerY = fy + boxH;
              const innerW = frameW - sideW * 2;
              const innerH = frameH - boxH - bottomFrameH;

              const closeRatio = Math.max(0, Math.min(1, 1 - openness / 100));
              const fabricH = Math.max(10, innerH * closeRatio);
              const railH = 11;
              const fabricBodyH = Math.max(0, fabricH - railH);

              const skyTop =
                lightMode === 'malam'
                  ? '#111827'
                  : lightMode === 'sore'
                  ? '#EB9460'
                  : '#9AD0F5';
              const skyBottom =
                lightMode === 'malam'
                  ? '#263348'
                  : lightMode === 'sore'
                  ? '#FCE0B2'
                  : '#EAF6FD';

              const fabDark = shadeColor(baseColor, -24);
              const fabLight = shadeColor(baseColor, 16);

              return (
                <>
                  <defs>
                    <linearGradient id="jippSky" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={skyTop} />
                      <stop offset="100%" stopColor={skyBottom} />
                    </linearGradient>
                    <linearGradient id="jippBox" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#464D52" />
                      <stop offset="45%" stopColor="#2F3539" />
                      <stop offset="100%" stopColor="#1F2427" />
                    </linearGradient>
                    <linearGradient id="jippSideL" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#202528" />
                      <stop offset="55%" stopColor="#3B4247" />
                      <stop offset="100%" stopColor="#252B2F" />
                    </linearGradient>
                    <linearGradient id="jippFabric" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor={fabDark} />
                      <stop offset="12%" stopColor={baseColor} />
                      <stop offset="50%" stopColor={fabLight} />
                      <stop offset="88%" stopColor={baseColor} />
                      <stop offset="100%" stopColor={fabDark} />
                    </linearGradient>
                    <clipPath id="jippOpenClip">
                      <rect x={innerX} y={innerY} width={innerW} height={innerH} />
                    </clipPath>
                  </defs>

                  {/* Soft architectural shadow behind perimeter frame */}
                  <rect
                    x={fx - 2}
                    y={fy + 4}
                    width={frameW + 4}
                    height={frameH + 6}
                    rx={2}
                    fill="#000000"
                    opacity={0.14}
                  />

                  {/* Wall recess / window opening behind Jipproll */}
                  <g clipPath="url(#jippOpenClip)">
                    <rect x={innerX} y={innerY} width={innerW} height={innerH} fill="url(#jippSky)" />
                    {/* Subtle distant exterior horizon / greenery */}
                    <path
                      d={`M ${innerX} ${innerY + innerH * 0.78} Q ${innerX + innerW * 0.3} ${innerY + innerH * 0.72} ${innerX + innerW * 0.6} ${innerY + innerH * 0.79} T ${innerX + innerW} ${innerY + innerH * 0.74} L ${innerX + innerW} ${innerY + innerH} L ${innerX} ${innerY + innerH} Z`}
                      fill={lightMode === 'malam' ? '#1A2634' : lightMode === 'sore' ? '#6D685A' : '#8BA98D'}
                      opacity={0.55}
                    />
                    <rect
                      x={innerX}
                      y={innerY + innerH * 0.85}
                      width={innerW}
                      height={innerH * 0.15}
                      fill={lightMode === 'malam' ? '#151D26' : '#C8C5BC'}
                      opacity={0.45}
                    />
                    {/* Faint glass diagonal sheen */}
                    <polygon
                      points={`${innerX + innerW * 0.12},${innerY} ${innerX + innerW * 0.32},${innerY} ${innerX + innerW * 0.08},${innerY + innerH} ${innerX},${innerY + innerH}`}
                      fill="#FFFFFF"
                      opacity={lightMode === 'malam' ? 0.05 : 0.18}
                    />
                    {/* Interior window mullion hint */}
                    <line
                      x1={innerX + innerW * 0.5}
                      y1={innerY}
                      x2={innerX + innerW * 0.5}
                      y2={innerY + innerH}
                      stroke={lightMode === 'malam' ? '#364152' : '#FFFFFF'}
                      strokeWidth={1.2}
                      opacity={0.45}
                    />

                    {/* Taut Roller Fabric Sheet rolling cleanly inside perimeter frame */}
                    <g>
                      <rect
                        x={innerX}
                        y={innerY}
                        width={innerW}
                        height={fabricBodyH}
                        fill="url(#jippFabric)"
                      />
                      {/* Subtle woven horizontal texture */}
                      {Array.from({ length: Math.max(0, Math.floor(fabricBodyH / 10)) }).map(
                        (_, idx) => (
                          <line
                            key={idx}
                            x1={innerX}
                            y1={innerY + (idx + 1) * 10}
                            x2={innerX + innerW}
                            y2={innerY + (idx + 1) * 10}
                            stroke="#FFFFFF"
                            strokeWidth={0.45}
                            opacity={0.07}
                          />
                        )
                      )}
                      {/* Side sealed guide seam highlights */}
                      <rect
                        x={innerX}
                        y={innerY}
                        width={2.5}
                        height={fabricH}
                        fill="#111518"
                        opacity={0.35}
                      />
                      <rect
                        x={innerX + innerW - 2.5}
                        y={innerY}
                        width={2.5}
                        height={fabricH}
                        fill="#111518"
                        opacity={0.35}
                      />
                      {/* Bottom weighted horizontal bar (roller hem bar) */}
                      <rect
                        x={innerX}
                        y={innerY + fabricBodyH}
                        width={innerW}
                        height={railH}
                        fill="url(#jippBox)"
                      />
                      <line
                        x1={innerX}
                        y1={innerY + fabricBodyH + 1}
                        x2={innerX + innerW}
                        y2={innerY + fabricBodyH + 1}
                        stroke="#6C757D"
                        strokeWidth={0.9}
                        opacity={0.6}
                      />
                      <line
                        x1={innerX}
                        y1={innerY + fabricH}
                        x2={innerX + innerW}
                        y2={innerY + fabricH}
                        stroke="#000000"
                        strokeWidth={1.2}
                        opacity={0.35}
                      />
                    </g>
                  </g>

                  {/* Full Perimeter Aluminum Frame (matches SharpPoint Jipproll Page 5 photo) */}
                  {/* Left Side Channel */}
                  <rect x={fx} y={fy + boxH} width={sideW} height={frameH - boxH} fill="url(#jippSideL)" />
                  <line
                    x1={fx + sideW - 1}
                    y1={fy + boxH}
                    x2={fx + sideW - 1}
                    y2={fy + frameH - bottomFrameH}
                    stroke="#111518"
                    strokeWidth={1}
                  />
                  {/* Right Side Channel */}
                  <rect
                    x={fx + frameW - sideW}
                    y={fy + boxH}
                    width={sideW}
                    height={frameH - boxH}
                    fill="url(#jippSideL)"
                  />
                  <line
                    x1={fx + frameW - sideW + 1}
                    y1={fy + boxH}
                    x2={fx + frameW - sideW + 1}
                    y2={fy + frameH - bottomFrameH}
                    stroke="#111518"
                    strokeWidth={1}
                  />
                  {/* Bottom Frame Sill */}
                  <rect
                    x={fx}
                    y={fy + frameH - bottomFrameH}
                    width={frameW}
                    height={bottomFrameH}
                    fill="url(#jippBox)"
                  />
                  <line
                    x1={fx}
                    y1={fy + frameH - bottomFrameH + 0.8}
                    x2={fx + frameW}
                    y2={fy + frameH - bottomFrameH + 0.8}
                    stroke="#7B848B"
                    strokeWidth={0.8}
                    opacity={0.6}
                  />
                  {/* Top Cassette Box (wider slight overhang lip like brochure) */}
                  <rect
                    x={fx - 3}
                    y={fy}
                    width={frameW + 6}
                    height={boxH}
                    rx={1.5}
                    fill="url(#jippBox)"
                  />
                  <rect
                    x={fx - 4}
                    y={fy - 1}
                    width={frameW + 8}
                    height={3.5}
                    rx={1}
                    fill="#555E64"
                  />
                  <line
                    x1={fx - 2}
                    y1={fy + boxH - 1.5}
                    x2={fx + frameW + 2}
                    y2={fy + boxH - 1.5}
                    stroke="#101315"
                    strokeWidth={1.2}
                  />

                  {/* Manual Stick or Motorized indicator */}
                  {jipprollIsMotorized ? (
                    <g transform={`translate(${fx + frameW - 44}, ${fy + 5})`}>
                      <rect x={0} y={0} width={34} height={11} rx={2.5} fill="#1E5C53" />
                      <text
                        x={17}
                        y={8}
                        textAnchor="middle"
                        fontSize={6.5}
                        fontWeight={700}
                        fill="#FFFFFF"
                        letterSpacing="0.04em"
                      >
                        MOTOR
                      </text>
                    </g>
                  ) : (
                    activeJipprollModel === '110' && (
                      <g>
                        {/* Manual pull stick rod beside right channel */}
                        <line
                          x1={fx + frameW + 9}
                          y1={fy + boxH + 2}
                          x2={fx + frameW + 9}
                          y2={fy + Math.min(frameH - 6, boxH + 78)}
                          stroke="#4A5258"
                          strokeWidth={2.2}
                          strokeLinecap="round"
                        />
                        <circle
                          cx={fx + frameW + 9}
                          cy={fy + Math.min(frameH - 6, boxH + 78)}
                          r={3}
                          fill="#2B3035"
                        />
                        <text
                          x={fx + frameW + 9}
                          y={fy + Math.min(frameH - 6, boxH + 78) + 12}
                          textAnchor="middle"
                          fontSize={7.5}
                          fontWeight={600}
                          fill="#525B6B"
                        >
                          Stick
                        </text>
                      </g>
                    )
                  )}

                  {/* Dimension Labels */}
                  <text
                    x={canvasW / 2}
                    y={fy - 10}
                    textAnchor="middle"
                    fontSize={9.5}
                    fontWeight={600}
                    fill="#1E5C53"
                  >
                    JIPPROLL {activeJipprollModel} · FRAME KELILING {is120 ? '120 MM' : '110 MM'}
                  </text>

                  {/* Width callout bottom */}
                  <g>
                    <line
                      x1={fx}
                      y1={fy + frameH + 16}
                      x2={fx + frameW}
                      y2={fy + frameH + 16}
                      stroke="#525B6B"
                      strokeWidth={0.9}
                    />
                    <line
                      x1={fx}
                      y1={fy + frameH + 12}
                      x2={fx}
                      y2={fy + frameH + 20}
                      stroke="#525B6B"
                      strokeWidth={0.9}
                    />
                    <line
                      x1={fx + frameW}
                      y1={fy + frameH + 12}
                      x2={fx + frameW}
                      y2={fy + frameH + 20}
                      stroke="#525B6B"
                      strokeWidth={0.9}
                    />
                    <rect
                      x={canvasW / 2 - 28}
                      y={fy + frameH + 9}
                      width={56}
                      height={13}
                      rx={3}
                      fill="#FFFFFF"
                      stroke="#E2E5EC"
                    />
                    <text
                      x={canvasW / 2}
                      y={fy + frameH + 18.5}
                      textAnchor="middle"
                      fontSize={9}
                      fontWeight={600}
                      fill="#141921"
                      fontFamily="monospace"
                    >
                      L {safeW} cm
                    </text>
                  </g>

                  {/* Height callout left */}
                  <g>
                    <line
                      x1={fx - 14}
                      y1={fy}
                      x2={fx - 14}
                      y2={fy + frameH}
                      stroke="#525B6B"
                      strokeWidth={0.9}
                    />
                    <line
                      x1={fx - 18}
                      y1={fy}
                      x2={fx - 10}
                      y2={fy}
                      stroke="#525B6B"
                      strokeWidth={0.9}
                    />
                    <line
                      x1={fx - 18}
                      y1={fy + frameH}
                      x2={fx - 10}
                      y2={fy + frameH}
                      stroke="#525B6B"
                      strokeWidth={0.9}
                    />
                    <text
                      x={fx - 21}
                      y={fy + frameH / 2}
                      textAnchor="middle"
                      fontSize={9}
                      fontWeight={600}
                      fill="#141921"
                      fontFamily="monospace"
                      transform={`rotate(-90, ${fx - 21}, ${fy + frameH / 2})`}
                    >
                      T {safeH} cm
                    </text>
                  </g>
                </>
              );
            })()}
          </svg>
        ) : isSkylight ? (
          /* Dedicated Perspective Glass Roof / Skylight Atrium SVG Scene */
          <svg
            viewBox={`0 0 ${canvasW} ${canvasH}`}
            className="w-full h-auto block"
            style={{ filter: `brightness(${wallAmbient})` }}
            role="img"
            aria-label={`Simulasi ${
              activeSkylightModel === 'roman' ? 'Skylight Roman' : 'Skylight Flat'
            } lebar ${safeW} kali panjang ${safeH} cm`}
          >
            {(() => {
              const skyTop =
                lightMode === 'malam'
                  ? '#101A2C'
                  : lightMode === 'sore'
                  ? '#F49D6E'
                  : '#6CB4EE';
              const skyBottom =
                lightMode === 'malam'
                  ? '#243550'
                  : lightMode === 'sore'
                  ? '#FDE1B6'
                  : '#DCF0FA';
              const isRoman = activeSkylightModel === 'roman';
              // Perspective trapezoid fitted cleanly to canvasW=420 x canvasH=285
              const backY = 30;
              const frontY = 186;
              const backL = 96;
              const backR = 324;
              const frontL = 26;
              const frontR = 394;
              const interp = (t: number) => ({
                y: backY + (frontY - backY) * t,
                l: backL + (frontL - backL) * t,
                r: backR + (frontR - backR) * t,
              });
              // openness: 0 = full shade covering roof (tEnd=1), 100 = retracted near rear motor beam (tEnd=0.1)
              const tEnd = Math.max(0.1, 1 - (openness / 100) * 0.9);
              const shadeEnd = interp(tEnd);
              const swags = isRoman
                ? Math.max(3, Math.min(8, skylightBackingCount ? skylightBackingCount - 1 : 5))
                : 0;
              const fabricShadeDark = shadeColor(baseColor, -26);
              const fabricShadeLight = shadeColor(baseColor, 20);
              const beamColor = '#28303B';
              const rafterColor = '#465161';

              return (
                <>
                  <defs>
                    <linearGradient id="skyRoofGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={skyTop} />
                      <stop offset="100%" stopColor={skyBottom} />
                    </linearGradient>
                    <linearGradient id="skyFabricGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={fabricShadeDark} stopOpacity="0.96" />
                      <stop offset="45%" stopColor={baseColor} stopOpacity="0.92" />
                      <stop offset="100%" stopColor={fabricShadeLight} stopOpacity="0.95" />
                    </linearGradient>
                    <linearGradient id="atriumWallGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ECEEF1" />
                      <stop offset="100%" stopColor="#D7DCE3" />
                    </linearGradient>
                  </defs>

                  {/* Interior room backdrop / walls below glass ceiling */}
                  <rect x="0" y="0" width={canvasW} height={canvasH} fill="url(#atriumWallGrad)" />
                  {/* Lower atrium wall & window band */}
                  <polygon points={`0,186 ${canvasW},186 ${canvasW},${canvasH} 0,${canvasH}`} fill="#CBD2DC" />
                  <polygon points="26,186 394,186 404,264 16,264" fill="#E7ECEF" />
                  <rect x="38" y="202" width="104" height="50" fill="#BBD5E8" stroke="#465161" strokeWidth="2" opacity="0.72" />
                  <rect x="158" y="202" width="104" height="50" fill="#BBD5E8" stroke="#465161" strokeWidth="2" opacity="0.72" />
                  <rect x="278" y="202" width="104" height="50" fill="#BBD5E8" stroke="#465161" strokeWidth="2" opacity="0.72" />
                  {/* Soft floor strip */}
                  <rect x="0" y="264" width={canvasW} height="21" fill="#B6BEC8" />

                  {/* Overhead glass roof opening */}
                  <polygon
                    points={`${backL},${backY} ${backR},${backY} ${frontR},${frontY} ${frontL},${frontY}`}
                    fill="url(#skyRoofGrad)"
                  />

                  {/* Sun glare / night stars */}
                  {lightMode === 'malam' ? (
                    <>
                      <circle cx="168" cy="68" r="1.3" fill="#FFFFFF" opacity="0.85" />
                      <circle cx="248" cy="88" r="1.1" fill="#FFFFFF" opacity="0.7" />
                      <circle cx="136" cy="118" r="1.0" fill="#FFFFFF" opacity="0.65" />
                      <circle cx="288" cy="62" r="1.4" fill="#FFFFFF" opacity="0.8" />
                    </>
                  ) : (
                    <>
                      <circle
                        cx={lightMode === 'sore' ? 286 : 240}
                        cy={lightMode === 'sore' ? 116 : 68}
                        r={lightMode === 'sore' ? 22 : 17}
                        fill="#FFF6D6"
                        opacity="0.72"
                      />
                      <polygon
                        points={`${backL + 44},${backY} ${backL + 92},${backY} ${frontL + 120},${frontY} ${frontL + 56},${frontY}`}
                        fill="#FFFFFF"
                        opacity="0.16"
                      />
                    </>
                  )}

                  {/* Structural skylight cross rafters (mullions) */}
                  {[0.25, 0.5, 0.75].map((t) => {
                    const p = interp(t);
                    return (
                      <line
                        key={`rafter-h-${t}`}
                        x1={p.l}
                        y1={p.y}
                        x2={p.r}
                        y2={p.y}
                        stroke="#64748B"
                        strokeWidth="2"
                        opacity="0.55"
                      />
                    );
                  })}
                  <line
                    x1={(backL + backR) / 2}
                    y1={backY}
                    x2={(frontL + frontR) / 2}
                    y2={frontY}
                    stroke="#64748B"
                    strokeWidth="2.4"
                    opacity="0.55"
                  />

                  {/* Steel outer ceiling beams */}
                  <polygon points={`${backL - 12},${backY - 10} ${backR + 12},${backY - 10} ${backR},${backY} ${backL},${backY}`} fill={beamColor} />
                  <polygon points={`${backL - 12},${backY - 10} ${backL},${backY} ${frontL},${frontY} ${frontL - 14},${frontY}`} fill={rafterColor} />
                  <polygon points={`${backR + 12},${backY - 10} ${frontR + 14},${frontY} ${frontR},${frontY} ${backR},${backY}`} fill={rafterColor} />
                  <rect x={frontL - 14} y={frontY} width={frontR - frontL + 28} height="10" fill={beamColor} />

                  {/* Double wire sling tension tracks along left & right edges */}
                  <line x1={backL + 5} y1={backY + 3} x2={frontL + 8} y2={frontY - 2} stroke="#CBD5E1" strokeWidth="1.4" />
                  <line x1={backR - 5} y1={backY + 3} x2={frontR - 8} y2={frontY - 2} stroke="#CBD5E1" strokeWidth="1.4" />
                  {isRoman && (
                    <line
                      x1={(backL + backR) / 2}
                      y1={backY + 3}
                      x2={(frontL + frontR) / 2}
                      y2={frontY - 2}
                      stroke="#CBD5E1"
                      strokeWidth="1"
                      strokeDasharray="4 3"
                    />
                  )}

                  {/* Shading fabric: Flat vs Roman */}
                  {isRoman ? (
                    <g>
                      {Array.from({ length: swags }).map((_, i) => {
                        const t0 = (i / swags) * tEnd;
                        const t1 = ((i + 1) / swags) * tEnd;
                        const p0 = interp(t0);
                        const p1 = interp(t1);
                        const sag = 6 + (t1 - t0) * 86;
                        const midY = (p0.y + p1.y) / 2 + sag;
                        const midL = (p0.l + p1.l) / 2;
                        const midR = (p0.r + p1.r) / 2;
                        return (
                          <g key={`swag-${i}`}>
                            <path
                              d={`M ${p0.l + 3} ${p0.y + 2} L ${p0.r - 3} ${p0.y + 2} L ${p1.r - 3} ${p1.y + 2} Q ${(p1.l + p1.r) / 2} ${midY + 5} ${p1.l + 3} ${p1.y + 2} Z`}
                              fill={i % 2 === 0 ? baseColor : shadeColor(baseColor, -12)}
                              fillOpacity="0.93"
                              stroke={fabricShadeDark}
                              strokeWidth="0.65"
                            />
                            <path
                              d={`M ${midL + 6} ${midY - 5} Q ${(midL + midR) / 2} ${midY + 3} ${midR - 6} ${midY - 5}`}
                              fill="none"
                              stroke={fabricShadeLight}
                              strokeWidth="0.9"
                              opacity="0.35"
                            />
                            <line
                              x1={p1.l + 3}
                              y1={p1.y + 2}
                              x2={p1.r - 3}
                              y2={p1.y + 2}
                              stroke="#E2E8F0"
                              strokeWidth={2 + t1 * 1.4}
                              strokeLinecap="round"
                            />
                            <circle cx={p1.l + 5} cy={p1.y + 2} r="1.9" fill="#475569" />
                            <circle cx={p1.r - 5} cy={p1.y + 2} r="1.9" fill="#475569" />
                          </g>
                        );
                      })}
                    </g>
                  ) : (
                    <g>
                      <polygon
                        points={`${backL + 4},${backY + 3} ${backR - 4},${backY + 3} ${shadeEnd.r - 5},${shadeEnd.y + 2} ${shadeEnd.l + 5},${shadeEnd.y + 2}`}
                        fill="url(#skyFabricGrad)"
                        stroke={fabricShadeDark}
                        strokeWidth="0.7"
                      />
                      {[0.25, 0.5, 0.75].map((u) => {
                        const bx = backL + 4 + (backR - backL - 8) * u;
                        const fx = shadeEnd.l + 5 + (shadeEnd.r - shadeEnd.l - 10) * u;
                        return (
                          <line
                            key={`rib-${u}`}
                            x1={bx}
                            y1={backY + 3}
                            x2={fx}
                            y2={shadeEnd.y + 2}
                            stroke={fabricShadeLight}
                            strokeWidth="0.8"
                            opacity="0.28"
                          />
                        );
                      })}
                      <rect
                        x={shadeEnd.l + 2}
                        y={shadeEnd.y - 2}
                        width={shadeEnd.r - shadeEnd.l - 4}
                        height={6 + tEnd * 2.5}
                        rx="1.8"
                        fill="#334155"
                      />
                      <rect
                        x={shadeEnd.l + 4}
                        y={shadeEnd.y - 1}
                        width={shadeEnd.r - shadeEnd.l - 8}
                        height="1.8"
                        rx="0.9"
                        fill="#94A3B8"
                        opacity="0.7"
                      />
                    </g>
                  )}

                  {/* Rear motorized roller tube & brackets */}
                  <rect x={backL - 4} y={backY - 2} width={backR - backL + 8} height="8" rx="3.5" fill="#1E293B" />
                  <rect x={backL - 2} y={backY - 1} width={backR - backL + 4} height="2.4" rx="1.2" fill="#64748B" opacity="0.65" />
                  {skylightIsMotorized ? (
                    <g>
                      <rect x={backR - 4} y={backY - 3} width="15" height="11" rx="2" fill="#0F172A" />
                      <circle cx={backR + 3.5} cy={backY + 2.5} r="1.9" fill="#22C55E" />
                      <g transform="translate(384, 210)">
                        <rect x="0" y="0" width="16" height="30" rx="4" fill="#1E293B" stroke="#475569" strokeWidth="0.9" />
                        <circle cx="8" cy="7.5" r="2.1" fill="#22C55E" />
                        <circle cx="8" cy="15" r="2" fill="#CBD5E1" />
                        <circle cx="8" cy="22.5" r="2" fill="#94A3B8" />
                      </g>
                    </g>
                  ) : (
                    <g>
                      <rect x={backR - 2} y={backY - 2.5} width="12" height="10" rx="2" fill="#475569" />
                      <line x1={backR + 4} y1={backY + 7.5} x2={backR + 4} y2={backY + 22} stroke="#334155" strokeWidth="1.8" />
                      <circle cx={backR + 4} cy={backY + 23} r="2.5" fill="#E2E8F0" stroke="#334155" strokeWidth="0.9" />
                    </g>
                  )}

                  {/* Dimension label at bottom */}
                  <text
                    x={canvasW / 2}
                    y={278}
                    textAnchor="middle"
                    fill="#334155"
                    fontSize="9.5"
                    fontWeight="600"
                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                  >
                    L {widthCm} cm × P {heightCm} cm · {isRoman ? 'Roman' : 'Flat'} · {openness}% Terbuka
                  </text>
                </>
              );
            })()}
          </svg>
        ) : isPvcStrip ? (
          /* Dedicated Cold Room / Refrigerated Storage Doorway SVG Scene */
          <svg
            viewBox={`0 0 ${canvasW} ${canvasH}`}
            className="w-full h-auto block"
            style={{ filter: `brightness(${wallAmbient})` }}
            role="img"
            aria-label={`Simulasi PVC Strip Curtain ${
              activePvcStripModel === 'magnetic' ? 'Magnetic 35cm' : 'Reguler 20cm'
            } pada pintu ruang pendingin ${safeW} kali ${safeH} cm`}
          >
            {(() => {
              const floorY = 236;
              const maxDoorW = 300;
              const maxDoorH = 196;
              const dRatio = safeW / safeH;
              let doorW = maxDoorW;
              let doorH = doorW / dRatio;
              if (doorH > maxDoorH) {
                doorH = maxDoorH;
                doorW = doorH * dRatio;
              }
              doorW = Math.max(96, doorW);
              doorH = Math.max(116, doorH);
              const doorX = (canvasW - doorW) / 2;
              const doorY = floorY - doorH;

              const strips = Math.max(
                2,
                Math.min(
                  18,
                  pvcStripCount ||
                    (activePvcStripModel === 'magnetic'
                      ? Math.max(1, Math.ceil(safeW / 35))
                      : Math.max(1, Math.ceil(safeW / 15)))
                )
              );
              const isMag = activePvcStripModel === 'magnetic';
              const tintHex =
                stripTint === 'cool_blue'
                  ? '#B9E2F5'
                  : stripTint === 'amber'
                  ? '#F4D19B'
                  : '#EDF6F9';
              const tintOpacity =
                stripTint === 'amber' ? 0.34 : stripTint === 'cool_blue' ? 0.3 : 0.25;

              const railH = isMag ? 9 : pvcStripIncludeCoverPlate ? 16 : 9;
              const stripTopY = doorY + (isMag ? 8 : pvcStripIncludeCoverPlate ? 12 : 8);
              const stripH = floorY - stripTopY - 1;
              const midIdx = (strips - 1) / 2;

              return (
                <>
                  <defs>
                    <linearGradient id="crWallGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#E6EAEE" />
                      <stop offset="100%" stopColor="#CFD6DF" />
                    </linearGradient>
                    <linearGradient id="crInteriorGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={coldRoomOn ? '#D5EBF5' : '#DFE5EB'} />
                      <stop offset="65%" stopColor={coldRoomOn ? '#B6D9EA' : '#C7D0DA'} />
                      <stop offset="100%" stopColor={coldRoomOn ? '#96C5DC' : '#B2BDC9'} />
                    </linearGradient>
                    <linearGradient id="crFloorGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#9DA7B2" />
                      <stop offset="100%" stopColor="#7C8794" />
                    </linearGradient>
                    <linearGradient id="crSteelGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#F1F5F9" />
                      <stop offset="45%" stopColor="#CBD5E1" />
                      <stop offset="100%" stopColor="#64748B" />
                    </linearGradient>
                  </defs>

                  {/* Insulated Cold-Room Exterior Sandwich Panels */}
                  <rect x="0" y="0" width={canvasW} height={floorY} fill="url(#crWallGrad)" />
                  {[48, 96, 324, 372].map((sx, idx) => (
                    <line
                      key={`cr-seam-${idx}`}
                      x1={sx}
                      y1="0"
                      x2={sx}
                      y2={floorY}
                      stroke="#B8C2CC"
                      strokeWidth="0.9"
                    />
                  ))}

                  {/* Industrial Epoxy Floor */}
                  <rect x="0" y={floorY} width={canvasW} height={canvasH - floorY} fill="url(#crFloorGrad)" />
                  {/* Subtle safety threshold line */}
                  <line x1={doorX - 18} y1={floorY + 3} x2={doorX + doorW + 18} y2={floorY + 3} stroke="#EAB308" strokeWidth="2.2" strokeOpacity="0.82" />

                  {/* Cold-Room Interior visible through PVC strips */}
                  <rect x={doorX} y={doorY} width={doorW} height={doorH} fill="url(#crInteriorGrad)" />
                  {/* Interior shelving rack silhouette & stacked boxes */}
                  <g opacity="0.46">
                    <line x1={doorX + doorW * 0.14} y1={doorY + 26} x2={doorX + doorW * 0.14} y2={floorY - 4} stroke="#475569" strokeWidth="2" />
                    <line x1={doorX + doorW * 0.44} y1={doorY + 26} x2={doorX + doorW * 0.44} y2={floorY - 4} stroke="#475569" strokeWidth="2" />
                    <line x1={doorX + doorW * 0.72} y1={doorY + 26} x2={doorX + doorW * 0.72} y2={floorY - 4} stroke="#475569" strokeWidth="1.8" />
                    {[0.36, 0.56, 0.76].map((r, rIdx) => (
                      <line
                        key={`sh-r-${rIdx}`}
                        x1={doorX + doorW * 0.1}
                        y1={doorY + doorH * r}
                        x2={doorX + doorW * 0.88}
                        y2={doorY + doorH * r}
                        stroke="#475569"
                        strokeWidth="1.6"
                      />
                    ))}
                    <rect x={doorX + doorW * 0.18} y={doorY + doorH * 0.36 - 18} width={doorW * 0.18} height="18" fill="#8EA2B5" />
                    <rect x={doorX + doorW * 0.48} y={doorY + doorH * 0.56 - 20} width={doorW * 0.19} height="20" fill="#7C94AB" />
                    <rect x={doorX + doorW * 0.19} y={doorY + doorH * 0.76 - 22} width={doorW * 0.2} height="22" fill="#95ABC0" />
                    {/* Overhead evaporator cold unit */}
                    <rect x={doorX + doorW * 0.26} y={doorY + 12} width={doorW * 0.48} height="16" rx="2" fill="#64748B" />
                    <circle cx={doorX + doorW * 0.38} cy={doorY + 20} r="4.5" fill="#CBD5E1" />
                    <circle cx={doorX + doorW * 0.62} cy={doorY + 20} r="4.5" fill="#CBD5E1" />
                  </g>

                  {/* Soft chilled mist contained inside doorway */}
                  {coldRoomOn && (
                    <g>
                      <rect
                        x={doorX + 2}
                        y={doorY + doorH * 0.58}
                        width={doorW - 4}
                        height={doorH * 0.42}
                        fill="#E0F2FE"
                        fillOpacity="0.24"
                      />
                      {/* Cold air escaping floor only when strips pushed open */}
                      {openness > 15 && (
                        <ellipse
                          cx={doorX + doorW / 2}
                          cy={floorY + 12}
                          rx={Math.min(doorW * 0.55, 22 + openness * 0.9)}
                          ry={Math.min(18, 4 + openness * 0.14)}
                          fill="#BAE6FD"
                          fillOpacity={0.28 + openFrac * 0.22}
                        />
                      )}
                    </g>
                  )}

                  {/* Brushed Aluminum Cold-Room Door Frame */}
                  <rect
                    x={doorX - 7}
                    y={doorY - 7}
                    width={doorW + 14}
                    height={doorH + 7}
                    fill="none"
                    stroke="#64748B"
                    strokeWidth="7"
                  />
                  <rect
                    x={doorX - 4}
                    y={doorY - 4}
                    width={doorW + 8}
                    height={doorH + 4}
                    fill="none"
                    stroke="#CBD5E1"
                    strokeWidth="1.6"
                  />

                  {/* Wall thermometer gauge next to cold-room door */}
                  <g>
                    <rect x={doorX - 36} y={doorY + 34} width="22" height="32" rx="3" fill="#1E293B" stroke="#475569" strokeWidth="1" />
                    <text x={doorX - 25} y={doorY + 46} textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="6.5" fill={coldRoomOn ? '#38BDF8' : '#CBD5E1'} fontWeight="700">
                      {coldRoomOn ? '-4°C' : '24°C'}
                    </text>
                    <text x={doorX - 25} y={doorY + 56} textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="4.8" fill="#94A3B8">
                      {coldRoomOn ? 'CHILL' : 'NORM'}
                    </text>
                  </g>

                  {/* === PVC STRIPS: Reguler (overlapping 20cm) vs Magnetic (35cm edge seal) === */}
                  {Array.from({ length: strips }).map((_, i) => {
                    const distFromCenter = i - midIdx;
                    const absCenter = Math.abs(distFromCenter);
                    // Simulate someone/trolley parting the middle strips horizontally
                    const partStrength = Math.max(0, 1 - absCenter / Math.max(1.8, strips * 0.36));
                    const shiftPx =
                      openFrac * partStrength * (distFromCenter < 0 ? -1 : 1) * (doorW * 0.24);
                    const overlapFactor = isMag ? 1.0 : 1.24;
                    const pitch = doorW / strips;
                    const sw = pitch * overlapFactor;
                    const baseX = doorX + i * pitch - (sw - pitch) / 2;
                    const sx = baseX + (openFrac > 0 ? shiftPx * 0.3 : 0);
                    const bx = baseX + shiftPx;

                    return (
                      <g key={`pvc-strip-${i}`}>
                        {/* Slightly splayed trapezoid simulating flexible PVC hanging / parting */}
                        <polygon
                          points={`${sx},${stripTopY} ${sx + sw},${stripTopY} ${bx + sw},${stripTopY + stripH} ${bx},${stripTopY + stripH}`}
                          fill={tintHex}
                          fillOpacity={tintOpacity}
                          stroke={isMag ? '#475569' : '#94A3B8'}
                          strokeWidth={isMag ? 0.4 : 0.65}
                          strokeOpacity={isMag ? 0.45 : 0.6}
                        />
                        {/* Diagonal glossy plastic highlight */}
                        <polygon
                          points={`${sx + sw * 0.16},${stripTopY} ${sx + sw * 0.42},${stripTopY} ${bx + sw * 0.28},${stripTopY + stripH} ${bx + sw * 0.08},${stripTopY + stripH}`}
                          fill="#FFFFFF"
                          fillOpacity="0.34"
                        />

                        {isMag ? (
                          <>
                            {/* Side dark magnetic sealing edges */}
                            <line
                              x1={sx + 1}
                              y1={stripTopY}
                              x2={bx + 1}
                              y2={stripTopY + stripH}
                              stroke="#475569"
                              strokeWidth="2.4"
                            />
                            <line
                              x1={sx + sw - 1}
                              y1={stripTopY}
                              x2={bx + sw - 1}
                              y2={stripTopY + stripH}
                              stroke="#475569"
                              strokeWidth="2.4"
                            />
                            {/* Slat Hanger Stainless Steel plate at top */}
                            <rect
                              x={sx + 2}
                              y={stripTopY}
                              width={Math.max(4, sw - 4)}
                              height="8"
                              rx="0.6"
                              fill="#94A3B8"
                              stroke="#475569"
                              strokeWidth="0.5"
                            />
                            {/* Weighted Bottom Cover plate ("Welcome") */}
                            {pvcStripIncludeBottomCover !== false && (
                              <g>
                                <rect
                                  x={bx + 1}
                                  y={stripTopY + stripH - 12}
                                  width={Math.max(6, sw - 2)}
                                  height="12"
                                  rx="0.6"
                                  fill="#8C96A4"
                                  stroke="#475569"
                                  strokeWidth="0.6"
                                />
                                {sw >= 24 && (
                                  <text
                                    x={bx + sw / 2}
                                    y={stripTopY + stripH - 4}
                                    textAnchor="middle"
                                    fontFamily="Inter, sans-serif"
                                    fontSize="5.4"
                                    fontWeight="600"
                                    fill="#E2E8F0"
                                    letterSpacing="0.3"
                                  >
                                    Welcome
                                  </text>
                                )}
                              </g>
                            )}
                          </>
                        ) : (
                          /* Reguler Stainless Steel Clasp 202 plate with 2 rivets */
                          <g>
                            <rect
                              x={sx + 1}
                              y={stripTopY}
                              width={Math.max(4, sw - 2)}
                              height="9"
                              rx="0.5"
                              fill="#CBD5E1"
                              stroke="#64748B"
                              strokeWidth="0.5"
                            />
                            <circle cx={sx + sw * 0.35} cy={stripTopY + 4.5} r="1" fill="#475569" />
                            <circle cx={sx + sw * 0.65} cy={stripTopY + 4.5} r="1" fill="#475569" />
                          </g>
                        )}
                      </g>
                    );
                  })}

                  {/* Top Track / Head Rail Stainless Steel + Optional Cover Plate */}
                  <rect
                    x={doorX - 3}
                    y={doorY - 2}
                    width={doorW + 6}
                    height={railH}
                    rx="1"
                    fill="url(#crSteelGrad)"
                    stroke="#475569"
                    strokeWidth="0.7"
                  />
                  {!isMag && pvcStripIncludeCoverPlate && (
                    <line
                      x1={doorX - 2}
                      y1={doorY + railH - 4}
                      x2={doorX + doorW + 2}
                      y2={doorY + railH - 4}
                      stroke="#64748B"
                      strokeWidth="0.7"
                    />
                  )}

                  {/* Status badge on floor */}
                  <g>
                    <rect
                      x="10"
                      y={canvasH - 26}
                      width={coldRoomOn ? 148 : 112}
                      height="18"
                      rx="4"
                      fill="#141921"
                      fillOpacity="0.78"
                    />
                    <text
                      x="18"
                      y={canvasH - 13.5}
                      fontFamily="Inter, sans-serif"
                      fontSize="9.5"
                      fontWeight="500"
                      fill="#F8FAFC"
                    >
                      {coldRoomOn
                        ? openness <= 15
                          ? 'Suhu dingin terjaga rapat'
                          : 'Tirai tersingkap · suhu keluar'
                        : 'Mode normal · tanpa pendingin'}
                    </text>
                  </g>

                  {/* Architectural Dimension Callouts */}
                  <g fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fill="#1E293B">
                    <line x1={doorX} y1="18" x2={doorX + doorW} y2="18" stroke="#475569" strokeWidth="1" />
                    <line x1={doorX} y1="13" x2={doorX} y2="23" stroke="#475569" strokeWidth="1" />
                    <line x1={doorX + doorW} y1="13" x2={doorX + doorW} y2="23" stroke="#475569" strokeWidth="1" />
                    <text x={doorX + doorW / 2} y="13" textAnchor="middle" fontWeight="600">
                      L {safeW} cm
                    </text>

                    <line x1={doorX + doorW + 14} y1={doorY} x2={doorX + doorW + 14} y2={floorY} stroke="#475569" strokeWidth="1" />
                    <line x1={doorX + doorW + 10} y1={doorY} x2={doorX + doorW + 18} y2={doorY} stroke="#475569" strokeWidth="1" />
                    <line x1={doorX + doorW + 10} y1={floorY} x2={doorX + doorW + 18} y2={floorY} stroke="#475569" strokeWidth="1" />
                    <text x={doorX + doorW + 21} y={doorY + doorH / 2 + 3} textAnchor="start" fontSize="9.5" fontWeight="600">
                      T {safeH}
                    </text>
                  </g>
                </>
              );
            })()}
          </svg>
        ) : isMonsoon || isRollerOutdoor ? (
          /* Dedicated Outdoor Terrace / Patio Scene (Monsoon Clear PVC & Roller Outdoor Serge Ferrari) */
          <svg
            viewBox={`0 0 ${canvasW} ${canvasH}`}
            className="w-full h-auto block"
            style={{ filter: `brightness(${wallAmbient})` }}
            role="img"
            aria-label={
              isRollerOutdoor
                ? `Simulasi Roller Blinds Outdoor Serge Ferrari pada teras ${safeW} kali ${safeH} cm`
                : `Simulasi outdoor Monsoon Blinds Model ${
                    activeMonsoonModel === 'roman' ? 'Roman' : 'Roller'
                  } pada teras ${safeW} kali ${safeH} cm`
            }
          >
            {(() => {
              const isOutdoorRoller = Boolean(isRollerOutdoor);
              const effectiveModel: MonsoonVisualModel = isOutdoorRoller
                ? 'roller'
                : activeMonsoonModel;
              const isRain = weatherMode === 'hujan';
              const outdoorSky =
                lightMode === 'malam'
                  ? ['#16202E', '#2A394C']
                  : lightMode === 'sore'
                  ? isRain
                    ? ['#5F6C7B', '#B7A295']
                    : ['#E0AC7E', '#F4D8B6']
                  : isRain
                  ? ['#7F94A8', '#BDCCD9']
                  : ['#9FC9E5', '#DCEEF8'];

              const deckTopY = 232;
              const openMaxW = 316;
              const openMaxH = 196;
              const oRatio = safeW / safeH;
              let openW = openMaxW;
              let openH = openW / oRatio;
              if (openH > openMaxH) {
                openH = openMaxH;
                openW = openH * oRatio;
              }
              openW = Math.max(116, openW);
              openH = Math.max(112, openH);

              const openX = (canvasW - openW) / 2;
              const openY = deckTopY - openH;
              const beamTopY = Math.max(24, openY - 22);
              const beamH = openY - beamTopY;
              const colW = 34;

              // Brochure hardware count matching width
              const lwPositions =
                effectiveModel === 'roman'
                  ? safeW > 350
                    ? [0.06, 0.5, 0.94]
                    : [0.06, 0.94]
                  : [0.045, 0.955];
              const pulleyPositions =
                safeW > 350
                  ? [0.09, 0.36, 0.64, 0.91]
                  : safeW > 150
                  ? [0.09, 0.5, 0.91]
                  : [0.11, 0.89];

              const trimW = Math.max(5, Math.min(8, openW * 0.036));
              const blindTopY = openY + (effectiveModel === 'roller' ? 14 : 9);
              const maxDrop = Math.max(30, openH - (effectiveModel === 'roller' ? 18 : 13));
              // At 100% open leave a compact stack (~9% Roman folds, ~2% Roller)
              const currentDrop =
                effectiveModel === 'roman'
                  ? Math.max(18, maxDrop * (1 - openFrac * 0.88))
                  : Math.max(6, maxDrop * (1 - openFrac * 0.96));
              const bottomBarY = blindTopY + currentDrop;

              const barCount = Math.max(2, Math.min(7, monsoonBackingCount || 4));
              const nominalSegH = maxDrop / (barCount + 1);
              // Roman bar positions: bars stack tightly under the head beam as blind rises
              const romanBars = Array.from({ length: barCount }).map((_, idx) => {
                const fullY = blindTopY + nominalSegH * (idx + 1);
                const compressedStackY = blindTopY + 3.2 * (idx + 1);
                const y = Math.min(bottomBarY - 3, Math.max(compressedStackY, fullY - (maxDrop - currentDrop) * 0.92));
                return { idx, y };
              });

              const rainDrops = [
                [0.06, 0.08], [0.14, 0.25], [0.22, 0.12], [0.31, 0.38], [0.39, 0.06],
                [0.47, 0.28], [0.55, 0.15], [0.64, 0.41], [0.73, 0.1], [0.82, 0.32],
                [0.91, 0.18], [0.1, 0.56], [0.19, 0.72], [0.28, 0.62], [0.36, 0.82],
                [0.44, 0.54], [0.52, 0.76], [0.61, 0.6], [0.69, 0.84], [0.78, 0.52],
                [0.86, 0.7], [0.95, 0.64], [0.04, 0.88], [0.26, 0.46], [0.58, 0.36],
                [0.88, 0.88], [0.16, 0.42], [0.49, 0.9], [0.76, 0.24], [0.66, 0.72],
              ];
              const pvcDroplets = [
                [0.18, 0.22], [0.24, 0.48], [0.35, 0.31], [0.46, 0.62], [0.53, 0.2],
                [0.62, 0.54], [0.71, 0.38], [0.79, 0.68], [0.31, 0.77], [0.66, 0.82],
                [0.42, 0.16], [0.84, 0.44], [0.14, 0.66], [0.58, 0.41],
              ];
              const wallDark = shadeColor(wallHex, -22);
              const wallEdge = shadeColor(wallHex, -36);
              const trimDark = shadeColor(baseColor, -34);

              return (
                <>
                  <defs>
                    <linearGradient id="msSkyGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={outdoorSky[0]} />
                      <stop offset="100%" stopColor={outdoorSky[1]} />
                    </linearGradient>
                    <linearGradient id="msLawnGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={lightMode === 'malam' ? '#243B2B' : isRain ? '#4E6B4B' : '#6A935A'} />
                      <stop offset="100%" stopColor={lightMode === 'malam' ? '#1A2D20' : isRain ? '#3E573B' : '#537846'} />
                    </linearGradient>
                    <linearGradient id="msDeckGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#DBD5CC" />
                      <stop offset="100%" stopColor="#C4BDB2" />
                    </linearGradient>
                    <linearGradient id="msTubeGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#E2E8F0" />
                      <stop offset="35%" stopColor="#F8FAFC" />
                      <stop offset="70%" stopColor="#94A3B8" />
                      <stop offset="100%" stopColor="#475569" />
                    </linearGradient>
                    <linearGradient id="msPvcSheen" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
                      <stop offset="48%" stopColor="#E0F2FE" stopOpacity="0.14" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.28" />
                    </linearGradient>
                    <clipPath id="msOpeningClip">
                      <rect x={openX} y={openY} width={openW} height={openH} />
                    </clipPath>
                    <clipPath id="msPvcClip">
                      <rect x={openX + 1} y={blindTopY} width={Math.max(1, openW - 2)} height={Math.max(1, currentDrop)} />
                    </clipPath>
                    <pattern id="sfMeshPattern" width="4" height="4" patternUnits="userSpaceOnUse">
                      <path d="M 0 2 L 4 2 M 2 0 L 2 4" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="0.6" />
                      <path d="M 0 0 L 4 0 M 0 0 L 0 4" stroke="#000000" strokeOpacity="0.14" strokeWidth="0.5" />
                    </pattern>
                  </defs>

                  {/* Outdoor sky & garden behind terrace */}
                  <rect x="0" y="0" width={canvasW} height={deckTopY} fill="url(#msSkyGrad)" />
                  {/* Distant treeline / garden hedge outside */}
                  <path
                    d={`M 0 ${deckTopY - 22} Q 45 ${deckTopY - 46} 95 ${deckTopY - 26} Q 150 ${deckTopY - 52} 210 ${deckTopY - 30} Q 275 ${deckTopY - 54} 330 ${deckTopY - 28} Q 380 ${deckTopY - 44} ${canvasW} ${deckTopY - 24} L ${canvasW} ${deckTopY} L 0 ${deckTopY} Z`}
                    fill={lightMode === 'malam' ? '#1E3326' : isRain ? '#5B7662' : '#7AA072'}
                    opacity="0.72"
                  />
                  {/* Outdoor lawn & wet stepping stones beyond terrace edge */}
                  <rect x="0" y={deckTopY - 20} width={canvasW} height="22" fill="url(#msLawnGrad)" />
                  <rect x="0" y={deckTopY - 2} width={canvasW} height="4" fill="#9E988E" />

                  {/* Slanted outdoor wind-driven rain behind opening (tampias hujan dari luar) */}
                  {isRain && (
                    <g clipPath="url(#msOpeningClip)" stroke="#E2EFF7" strokeLinecap="round">
                      {rainDrops.map(([rx, ry], idx) => {
                        const x1 = openX + openW * rx;
                        const y1 = openY + openH * ry;
                        return (
                          <line
                            key={`ms-rain-${idx}`}
                            x1={x1}
                            y1={y1}
                            x2={x1 - 7}
                            y2={y1 + 16}
                            strokeWidth={idx % 3 === 0 ? '1.3' : '0.9'}
                            strokeOpacity={idx % 2 === 0 ? '0.62' : '0.42'}
                          />
                        );
                      })}
                      {/* Slight wind-gust mist arcs outside */}
                      <path
                        d={`M ${openX + openW * 0.25} ${openY + openH * 0.34} q -18 4 -34 1`}
                        fill="none"
                        stroke="#FFFFFF"
                        strokeOpacity="0.28"
                        strokeWidth="1.2"
                      />
                      <path
                        d={`M ${openX + openW * 0.82} ${openY + openH * 0.62} q -22 5 -40 1`}
                        fill="none"
                        stroke="#FFFFFF"
                        strokeOpacity="0.24"
                        strokeWidth="1.1"
                      />
                    </g>
                  )}

                  {/* Terrace floor deck (foreground inside area, protected from rain) */}
                  <rect x="0" y={deckTopY} width={canvasW} height={canvasH - deckTopY} fill="url(#msDeckGrad)" />
                  {/* Subtle outdoor tile perspective joints */}
                  <line x1="0" y1={deckTopY + 18} x2={canvasW} y2={deckTopY + 18} stroke="#B0A89B" strokeWidth="0.8" />
                  <line x1="0" y1={deckTopY + 38} x2={canvasW} y2={deckTopY + 38} stroke="#B0A89B" strokeWidth="0.8" />
                  {[60, 140, 210, 280, 360].map((tx, idx) => (
                    <line
                      key={`tile-${idx}`}
                      x1={tx}
                      y1={deckTopY}
                      x2={tx + (tx - 210) * 0.24}
                      y2={canvasH}
                      stroke="#B0A89B"
                      strokeWidth="0.7"
                      strokeOpacity="0.75"
                    />
                  ))}

                  {/* Wet splash zone on floor only when raining AND blind raised significantly */}
                  {isRain && openness > 35 && (
                    <rect
                      x={openX + 4}
                      y={deckTopY + 1}
                      width={openW - 8}
                      height={Math.min(18, (openness - 35) * 0.26)}
                      fill="#607D94"
                      fillOpacity="0.22"
                    />
                  )}

                  {/* Rain splash ripples on outer concrete kerb */}
                  {isRain && (
                    <g fill="none" stroke="#E2F1FA" strokeOpacity="0.65" strokeWidth="0.9">
                      <ellipse cx={openX + openW * 0.2} cy={deckTopY - 1} rx="6" ry="1.4" />
                      <ellipse cx={openX + openW * 0.56} cy={deckTopY - 1} rx="7" ry="1.5" />
                      <ellipse cx={openX + openW * 0.84} cy={deckTopY - 1} rx="5" ry="1.3" />
                    </g>
                  )}

                  {/* Exterior structural walls / columns flanking terrace opening */}
                  <rect x="0" y="0" width={openX} height={deckTopY} fill={wallHex} />
                  <rect x={openX - colW} y={openY} width={colW} height={deckTopY - openY} fill={wallDark} />
                  <line x1={openX} y1={openY} x2={openX} y2={deckTopY} stroke={wallEdge} strokeWidth="1.5" />

                  <rect x={openX + openW} y="0" width={canvasW - (openX + openW)} height={deckTopY} fill={wallHex} />
                  <rect x={openX + openW} y={openY} width={colW} height={deckTopY - openY} fill={wallDark} />
                  <line x1={openX + openW} y1={openY} x2={openX + openW} y2={deckTopY} stroke={wallEdge} strokeWidth="1.5" />

                  {/* Overhead terrace roof beam / canopy soffit */}
                  <rect x="0" y="0" width={canvasW} height={beamTopY} fill={shadeColor(wallHex, -12)} />
                  <rect x={openX - colW} y={beamTopY} width={openW + colW * 2} height={beamH} fill="#47515E" />
                  <rect x={openX - colW - 6} y={beamTopY - 5} width={openW + colW * 2 + 12} height="7" rx="1" fill="#333C47" />
                  {/* Subtle underside soffit shadow */}
                  <rect x={openX} y={openY} width={openW} height="6" fill="#0F172A" fillOpacity="0.22" />

                  {/* FIXED TAUT STAINLESS WIRE SLING (Kawat Sling / LW) — always anchored beam to floor */}
                  <g>
                    {lwPositions.map((pos, idx) => {
                      const wx = openX + openW * pos;
                      return (
                        <g key={`sling-${idx}`}>
                          {/* Top anchor bracket (Siku L / Bracket Wire) */}
                          <rect x={wx - 4} y={openY - 1} width="8" height="4" rx="0.8" fill="#64748B" />
                          <circle cx={wx} cy={openY + 4} r="2" fill="#E2E8F0" stroke="#475569" strokeWidth="0.7" />
                          {/* Tensioned stainless steel cable all the way to terrace floor */}
                          <line
                            x1={wx}
                            y1={openY + 4}
                            x2={wx}
                            y2={deckTopY + 1}
                            stroke="#475569"
                            strokeWidth="2.2"
                            strokeOpacity="0.45"
                          />
                          <line
                            x1={wx}
                            y1={openY + 4}
                            x2={wx}
                            y2={deckTopY + 1}
                            stroke="#E2E8F0"
                            strokeWidth="1.2"
                          />
                          {/* Bottom floor anchor eye-bolt / turnbuckle */}
                          <rect x={wx - 2.4} y={deckTopY - 8} width="4.8" height="6" rx="1" fill="#CBD5E1" stroke="#475569" strokeWidth="0.7" />
                          <rect x={wx - 4.5} y={deckTopY - 2} width="9" height="3.2" rx="0.8" fill="#64748B" />
                          <circle cx={wx} cy={deckTopY - 10} r="1.7" fill="#E2E8F0" stroke="#475569" strokeWidth="0.6" />
                        </g>
                      );
                    })}
                  </g>

                  {/* === OUTDOOR BLIND BODY: Roman Model vs Roller Model (Clear PVC / Serge Ferrari) === */}
                  {effectiveModel === 'roman' ? (
                    <g>
                      {/* Top Siku L beam strip */}
                      <rect
                        x={openX - 2}
                        y={openY}
                        width={openW + 4}
                        height="8"
                        rx="1"
                        fill="#475569"
                        stroke="#1E293B"
                        strokeWidth="0.6"
                      />
                      {/* Stainless Pully lift cords running behind/along sheet to bottom bar */}
                      {pulleyPositions.map((pos, idx) => {
                        const px = openX + openW * pos;
                        return (
                          <g key={`pulley-cord-${idx}`}>
                            <line
                              x1={px}
                              y1={openY + 7}
                              x2={px}
                              y2={bottomBarY + 2}
                              stroke="#E2E8F0"
                              strokeWidth="0.9"
                              strokeDasharray="3 1.5"
                              strokeOpacity="0.85"
                            />
                            {/* Overhead pulley housing (P) */}
                            <rect x={px - 3.5} y={openY + 2} width="7" height="6" rx="1" fill="#CBD5E1" stroke="#475569" strokeWidth="0.6" />
                            <circle cx={px} cy={openY + 5} r="1.8" fill="#475569" />
                          </g>
                        );
                      })}

                      {/* Clear PVC Korea transparent sheet */}
                      <rect
                        x={openX + 1}
                        y={blindTopY}
                        width={openW - 2}
                        height={currentDrop}
                        fill="#EEF7FC"
                        fillOpacity="0.28"
                      />
                      <rect
                        x={openX + 1}
                        y={blindTopY}
                        width={openW - 2}
                        height={currentDrop}
                        fill="url(#msPvcSheen)"
                        clipPath="url(#msPvcClip)"
                      />
                      {/* Glossy diagonal reflections on Clear PVC */}
                      <g clipPath="url(#msPvcClip)">
                        <polygon
                          points={`${openX + openW * 0.12},${blindTopY} ${openX + openW * 0.28},${blindTopY} ${openX + openW * 0.14},${bottomBarY} ${openX + openW * 0.02},${bottomBarY}`}
                          fill="#FFFFFF"
                          opacity="0.34"
                        />
                        <polygon
                          points={`${openX + openW * 0.54},${blindTopY} ${openX + openW * 0.62},${blindTopY} ${openX + openW * 0.5},${bottomBarY} ${openX + openW * 0.43},${bottomBarY}`}
                          fill="#FFFFFF"
                          opacity="0.22"
                        />
                        {/* Rain beads clinging to outer Clear PVC when raining */}
                        {isRain &&
                          pvcDroplets.map(([dx, dy], idx) => {
                            const cx = openX + openW * dx;
                            const cy = blindTopY + currentDrop * dy;
                            return (
                              <circle
                                key={`ms-drop-rm-${idx}`}
                                cx={cx}
                                cy={cy}
                                r={idx % 3 === 0 ? 1.7 : 1.15}
                                fill="#FFFFFF"
                                fillOpacity="0.72"
                                stroke="#64748B"
                                strokeWidth="0.3"
                                strokeOpacity="0.35"
                              />
                            );
                          })}
                      </g>

                      {/* Roman horizontal accordion fold billows when lifted */}
                      {openFrac > 0.08 &&
                        romanBars.map(({ idx, y }, arrIdx) => {
                          const prevY = arrIdx === 0 ? blindTopY : romanBars[arrIdx - 1].y;
                          const segGap = y - prevY;
                          if (segGap > nominalSegH * 0.85) return null;
                          const billowDepth = Math.min(7, (1 - segGap / nominalSegH) * 8);
                          return (
                            <path
                              key={`ms-fold-${idx}`}
                              d={`M ${openX + 2} ${prevY + 1} Q ${openX + openW / 2} ${y + billowDepth} ${openX + openW - 2} ${prevY + 1}`}
                              fill="none"
                              stroke="#FFFFFF"
                              strokeOpacity="0.48"
                              strokeWidth="1.2"
                            />
                          );
                        })}

                      {/* Left & Right Dickson acrylic anti-UV side trim */}
                      <rect x={openX + 1} y={blindTopY} width={trimW} height={currentDrop} fill={baseColor} fillOpacity="0.92" />
                      <rect x={openX + openW - 1 - trimW} y={blindTopY} width={trimW} height={currentDrop} fill={baseColor} fillOpacity="0.92" />
                      <line x1={openX + 1 + trimW} y1={blindTopY} x2={openX + 1 + trimW} y2={bottomBarY} stroke={trimDark} strokeWidth="0.6" strokeOpacity="0.5" />
                      <line x1={openX + openW - 1 - trimW} y1={blindTopY} x2={openX + openW - 1 - trimW} y2={bottomBarY} stroke={trimDark} strokeWidth="0.6" strokeOpacity="0.5" />

                      {/* Horizontal Backing Bars (BR) + stainless Ring U/W/D riding on the kawat sling */}
                      {romanBars.map(({ idx, y }) => (
                        <g key={`ms-br-${idx}`}>
                          <rect
                            x={openX + 1}
                            y={y - 1.7}
                            width={openW - 2}
                            height="3.4"
                            fill="#CBD5E1"
                            stroke="#475569"
                            strokeWidth="0.45"
                          />
                          <line
                            x1={openX + 2}
                            y1={y - 0.6}
                            x2={openX + openW - 2}
                            y2={y - 0.6}
                            stroke="#FFFFFF"
                            strokeOpacity="0.75"
                            strokeWidth="0.7"
                          />
                          {/* Stainless Ring U/W/D at every Backing Bar × Line Wire intersection */}
                          {lwPositions.map((pos, wIdx) => (
                            <circle
                              key={`ring-${idx}-${wIdx}`}
                              cx={openX + openW * pos}
                              cy={y}
                              r="2.4"
                              fill="#F1F5F9"
                              stroke="#334155"
                              strokeWidth="0.9"
                            />
                          ))}
                        </g>
                      ))}

                      {/* Bottom heavy Backing Bar + Dickson hem + wire guide rings */}
                      <rect
                        x={openX + 1}
                        y={bottomBarY - 3}
                        width={openW - 2}
                        height="4.5"
                        fill={baseColor}
                      />
                      <rect
                        x={openX + 0.5}
                        y={bottomBarY + 1}
                        width={openW - 1}
                        height="4.5"
                        rx="0.8"
                        fill="#CBD5E1"
                        stroke="#475569"
                        strokeWidth="0.6"
                      />
                      {lwPositions.map((pos, wIdx) => (
                        <circle
                          key={`bring-${wIdx}`}
                          cx={openX + openW * pos}
                          cy={bottomBarY + 3.2}
                          r="2.8"
                          fill="#F8FAFC"
                          stroke="#334155"
                          strokeWidth="1"
                        />
                      ))}

                      {/* Subtle vertical hoist pull-cord on right column */}
                      <line
                        x1={openX + openW - 3}
                        y1={openY + 6}
                        x2={openX + openW - 3}
                        y2={Math.min(deckTopY - 26, openY + openH * 0.62)}
                        stroke="#F1F5F9"
                        strokeWidth="1.4"
                      />
                      <circle
                        cx={openX + openW - 3}
                        cy={Math.min(deckTopY - 24, openY + openH * 0.62 + 2)}
                        r="2.5"
                        fill="#475569"
                      />
                    </g>
                  ) : (
                    <g>
                      {/* ROLLER MODEL: Serge Ferrari solar-screen mesh OR Monsoon 0.6mm Clear PVC */}
                      {isOutdoorRoller ? (
                        <>
                          <rect
                            x={openX + 1}
                            y={blindTopY}
                            width={openW - 2}
                            height={currentDrop}
                            fill={baseColor}
                            fillOpacity={product.opacityLevel === 'Blackout' ? 0.94 : 0.78}
                          />
                          <rect
                            x={openX + 1}
                            y={blindTopY}
                            width={openW - 2}
                            height={currentDrop}
                            fill="url(#sfMeshPattern)"
                            clipPath="url(#msPvcClip)"
                          />
                          {/* Subtle reinforced vertical side hems */}
                          <rect x={openX + 1} y={blindTopY} width={Math.max(3, trimW * 0.65)} height={currentDrop} fill={shadeColor(baseColor, -22)} fillOpacity="0.88" />
                          <rect x={openX + openW - 1 - Math.max(3, trimW * 0.65)} y={blindTopY} width={Math.max(3, trimW * 0.65)} height={currentDrop} fill={shadeColor(baseColor, -22)} fillOpacity="0.88" />
                          {/* Rain sheen on Serge Ferrari mesh when raining */}
                          {isRain && (
                            <rect
                              x={openX + 1}
                              y={blindTopY}
                              width={openW - 2}
                              height={currentDrop}
                              fill="url(#msPvcSheen)"
                              fillOpacity="0.35"
                              clipPath="url(#msPvcClip)"
                            />
                          )}
                        </>
                      ) : (
                        <>
                          <rect
                            x={openX + 1}
                            y={blindTopY}
                            width={openW - 2}
                            height={currentDrop}
                            fill="#EEF7FC"
                            fillOpacity="0.26"
                          />
                          <rect
                            x={openX + 1}
                            y={blindTopY}
                            width={openW - 2}
                            height={currentDrop}
                            fill="url(#msPvcSheen)"
                            clipPath="url(#msPvcClip)"
                          />
                          {/* Glossy diagonal reflections & rain droplets */}
                          <g clipPath="url(#msPvcClip)">
                            <polygon
                              points={`${openX + openW * 0.14},${blindTopY} ${openX + openW * 0.3},${blindTopY} ${openX + openW * 0.16},${bottomBarY} ${openX + openW * 0.04},${bottomBarY}`}
                              fill="#FFFFFF"
                              opacity="0.34"
                            />
                            <polygon
                              points={`${openX + openW * 0.58},${blindTopY} ${openX + openW * 0.66},${blindTopY} ${openX + openW * 0.54},${bottomBarY} ${openX + openW * 0.47},${bottomBarY}`}
                              fill="#FFFFFF"
                              opacity="0.22"
                            />
                            {isRain &&
                              pvcDroplets.map(([dx, dy], idx) => {
                                const cx = openX + openW * dx;
                                const cy = blindTopY + currentDrop * dy;
                                return (
                                  <circle
                                    key={`ms-drop-rl-${idx}`}
                                    cx={cx}
                                    cy={cy}
                                    r={idx % 3 === 0 ? 1.7 : 1.15}
                                    fill="#FFFFFF"
                                    fillOpacity="0.72"
                                    stroke="#64748B"
                                    strokeWidth="0.3"
                                    strokeOpacity="0.35"
                                  />
                                );
                              })}
                          </g>

                          {/* Side Dickson acrylic trims */}
                          <rect x={openX + 1} y={blindTopY} width={trimW} height={currentDrop} fill={baseColor} fillOpacity="0.92" />
                          <rect x={openX + openW - 1 - trimW} y={blindTopY} width={trimW} height={currentDrop} fill={baseColor} fillOpacity="0.92" />
                          <line x1={openX + 1 + trimW} y1={blindTopY} x2={openX + 1 + trimW} y2={bottomBarY} stroke={trimDark} strokeWidth="0.6" strokeOpacity="0.5" />
                          <line x1={openX + openW - 1 - trimW} y1={blindTopY} x2={openX + openW - 1 - trimW} y2={bottomBarY} stroke={trimDark} strokeWidth="0.6" strokeOpacity="0.5" />
                        </>
                      )}

                      {/* Bottom heavy weight bar + side stainless eye-rings clamped to guide wire */}
                      <rect
                        x={openX + 0.5}
                        y={bottomBarY}
                        width={openW - 1}
                        height="6"
                        rx="1.2"
                        fill="#CBD5E1"
                        stroke="#475569"
                        strokeWidth="0.65"
                      />
                      <line
                        x1={openX + 2}
                        y1={bottomBarY + 2}
                        x2={openX + openW - 2}
                        y2={bottomBarY + 2}
                        stroke="#FFFFFF"
                        strokeOpacity="0.8"
                        strokeWidth="0.8"
                      />
                      {lwPositions.map((pos, wIdx) => (
                        <circle
                          key={`rl-ring-${wIdx}`}
                          cx={openX + openW * pos}
                          cy={bottomBarY + 3}
                          r="3.2"
                          fill="#F8FAFC"
                          stroke="#334155"
                          strokeWidth="1.05"
                        />
                      ))}

                      {/* Exposed heavy-duty Roller Tube + wrapped fabric thickness */}
                      <rect
                        x={openX - 2}
                        y={openY + 1}
                        width={openW + 4}
                        height={11 + openFrac * 3.5}
                        rx="5.5"
                        fill={isOutdoorRoller ? shadeColor(baseColor, -10) : 'url(#msTubeGrad)'}
                        stroke="#475569"
                        strokeWidth="0.7"
                      />
                      {/* End mounting brackets + operation hardware */}
                      <rect x={openX - 4} y={openY} width="6" height="14" rx="1" fill="#334155" />
                      <rect x={openX + openW - 2} y={openY} width="6" height="14" rx="1" fill="#334155" />
                      {isOutdoorRoller && activeOutdoorOp === 'manual_crank' ? (
                        <g>
                          {/* Hand Crank Control Unit gearbox */}
                          <rect x={openX + openW - 1} y={openY + 1} width="9" height="15" rx="2" fill="#E2E8F0" stroke="#475569" strokeWidth="0.8" />
                          <circle cx={openX + openW + 3.5} cy={openY + 8.5} r="2.8" fill="#94A3B8" stroke="#334155" strokeWidth="0.6" />
                          {/* Eye hook + hanging stainless Hand Crank stick */}
                          <line x1={openX + openW + 3.5} y1={openY + 16} x2={openX + openW + 3.5} y2={Math.min(deckTopY - 34, openY + openH * 0.56)} stroke="#CBD5E1" strokeWidth="2.4" strokeLinecap="round" />
                          <line x1={openX + openW + 3.5} y1={openY + 16} x2={openX + openW + 3.5} y2={Math.min(deckTopY - 34, openY + openH * 0.56)} stroke="#64748B" strokeWidth="0.8" />
                          {/* Crank handle L-bend */}
                          <path
                            d={`M ${openX + openW + 3.5} ${Math.min(deckTopY - 34, openY + openH * 0.56)} L ${openX + openW + 10} ${Math.min(deckTopY - 28, openY + openH * 0.56 + 6)} L ${openX + openW + 10} ${Math.min(deckTopY - 12, openY + openH * 0.56 + 22)}`}
                            fill="none"
                            stroke="#94A3B8"
                            strokeWidth="2.3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </g>
                      ) : isOutdoorRoller && activeOutdoorOp === 'motorized' ? (
                        <g>
                          {/* Tubular Motor cap & subtle power lead into roof beam */}
                          <rect x={openX + openW + 1} y={openY + 2} width="8" height="12" rx="1.5" fill="#1E293B" stroke="#0F172A" strokeWidth="0.7" />
                          <circle cx={openX + openW + 5} cy={openY + 8} r="1.6" fill="#22C55E" />
                          <path
                            d={`M ${openX + openW + 5} ${openY + 2} Q ${openX + openW + 9} ${openY - 4} ${openX + openW + 14} ${openY - 4}`}
                            fill="none"
                            stroke="#1E293B"
                            strokeWidth="1.4"
                          />
                          {/* Compact wall/handheld Remote Control icon on right facade */}
                          <g transform={`translate(${Math.min(canvasW - 30, openX + openW + 8)}, ${Math.max(openY + 46, deckTopY - 82)})`}>
                            <rect x="0" y="0" width="16" height="32" rx="3" fill="#F8FAFC" stroke="#334155" strokeWidth="1" />
                            <rect x="3" y="4" width="10" height="4" rx="1" fill="#1E5C53" fillOpacity="0.85" />
                            <polygon points="8,12 5,16 11,16" fill="#334155" />
                            <rect x="5" y="18" width="6" height="2.4" rx="0.6" fill="#64748B" />
                            <polygon points="8,27 5,23 11,23" fill="#334155" />
                          </g>
                        </g>
                      ) : (
                        <>
                          {/* Beaded Chain XL loop on right side */}
                          <line
                            x1={openX + openW + 2}
                            y1={openY + 12}
                            x2={openX + openW + 2}
                            y2={Math.min(deckTopY - 30, openY + openH * 0.6)}
                            stroke="#CBD5E1"
                            strokeWidth="1.8"
                            strokeDasharray="2 2"
                          />
                          <line
                            x1={openX + openW + 5}
                            y1={openY + 12}
                            x2={openX + openW + 5}
                            y2={Math.min(deckTopY - 30, openY + openH * 0.6)}
                            stroke="#94A3B8"
                            strokeWidth="1.6"
                            strokeDasharray="2 2"
                          />
                        </>
                      )}
                    </g>
                  )}

                  {/* Weather status badge subtly tucked on lower-left terrace deck */}
                  <g>
                    <rect
                      x="10"
                      y={canvasH - 26}
                      width={isRain ? 132 : 98}
                      height="18"
                      rx="4"
                      fill="#141921"
                      fillOpacity="0.72"
                    />
                    <text
                      x="18"
                      y={canvasH - 13.5}
                      fontFamily="Inter, sans-serif"
                      fontSize="9.5"
                      fontWeight="500"
                      fill="#F8FAFC"
                    >
                      {isRain
                        ? openness <= 35
                          ? 'Tampias hujan tertahan'
                          : 'Sebagian terbuka · rawan tampias'
                        : 'Cuaca cerah · outdoor'}
                    </text>
                  </g>

                  {/* Architectural Dimension Callouts */}
                  <g fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fill="#F8FAFC">
                    <line x1={openX} y1="15" x2={openX + openW} y2="15" stroke="#E2E8F0" strokeWidth="1" />
                    <line x1={openX} y1="10" x2={openX} y2="20" stroke="#E2E8F0" strokeWidth="1" />
                    <line x1={openX + openW} y1="10" x2={openX + openW} y2="20" stroke="#E2E8F0" strokeWidth="1" />
                    <rect x={openX + openW / 2 - 34} y="3" width="68" height="14" rx="3" fill="#141921" fillOpacity="0.65" />
                    <text x={openX + openW / 2} y="13.5" textAnchor="middle" fontWeight="600">
                      L {safeW} cm
                    </text>
                  </g>
                  <g fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#1E293B">
                    <line x1={openX + openW + 13} y1={openY} x2={openX + openW + 13} y2={deckTopY} stroke="#334155" strokeWidth="1" />
                    <line x1={openX + openW + 9} y1={openY} x2={openX + openW + 17} y2={openY} stroke="#334155" strokeWidth="1" />
                    <line x1={openX + openW + 9} y1={deckTopY} x2={openX + openW + 17} y2={deckTopY} stroke="#334155" strokeWidth="1" />
                    <text x={openX + openW + 20} y={openY + openH / 2 + 3} textAnchor="start" fontSize="9.5" fontWeight="600">
                      T {safeH}
                    </text>
                  </g>
                </>
              );
            })()}
          </svg>
        ) : (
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

              {/* Main curtain panels synced with opening type, heading style & tassel */}
              {product.category === 'gorden' && (() => {
                const opening: CurtainOpeningType = curtainOpeningType || 'center';
                const isCeilingBox = curtainMountingType === 'ceiling';
                const panelY = isCeilingBox ? covY - 8 : covY;
                const panelH = isCeilingBox ? covH + 8 : covH;
                const oneWayW = Math.max(covW * 0.14, covW * (1 - openFrac * 0.84));
                const oneWayFolds = Math.max(5, Math.round(pleatRatio * (oneWayW / 20) + 3));
                const drawTassel = (cx: number, side: 'left' | 'right', panelSpan: number) => {
                  if (!curtainIncludeTassel || openness < 20) return null;
                  const ty = panelY + panelH * 0.62;
                  const bx = side === 'left' ? cx : cx - panelSpan;
                  return (
                    <g opacity={0.95}>
                      <path
                        d={`M ${bx} ${ty} Q ${bx + panelSpan / 2} ${ty + 5} ${bx + panelSpan} ${ty}`}
                        fill="none"
                        stroke="#C29B3E"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                      <circle
                        cx={side === 'left' ? bx + 2 : bx + panelSpan - 2}
                        cy={ty + 1}
                        r="2.6"
                        fill="#B8860B"
                      />
                      <path
                        d={`M ${side === 'left' ? bx + 2 : bx + panelSpan - 2} ${ty + 3} L ${
                          side === 'left' ? bx - 1 : bx + panelSpan - 5
                        } ${ty + 15} L ${side === 'left' ? bx + 5 : bx + panelSpan + 1} ${ty + 15} Z`}
                        fill="#B8860B"
                      />
                    </g>
                  );
                };

                if (opening === 'one-way-left' || opening === 'one-way-right') {
                  const sx = opening === 'one-way-left' ? covX : covX + covW - oneWayW;
                  return (
                    <g>
                      <rect
                        x={sx + (opening === 'one-way-left' ? 2 : -2)}
                        y={panelY + 4}
                        width={oneWayW}
                        height={panelH - 4}
                        fill="rgba(0,0,0,0.12)"
                      />
                      {Array.from({ length: oneWayFolds }).map((_, i) => {
                        const fw = oneWayW / oneWayFolds;
                        return (
                          <rect
                            key={`ow-${i}`}
                            x={sx + i * fw}
                            y={panelY}
                            width={fw + 0.5}
                            height={panelH}
                            rx={curtainStyle === 'ripple' ? 2.5 : 0}
                            fill="url(#curtainFoldGrad)"
                          />
                        );
                      })}
                      {curtainStyle === 'lipit' &&
                        Array.from({ length: Math.min(oneWayFolds, 12) }).map((_, i) => {
                          const fw = oneWayW / Math.min(oneWayFolds, 12);
                          return (
                            <line
                              key={`ow-lp-${i}`}
                              x1={sx + i * fw + fw / 2}
                              y1={panelY + 2}
                              x2={sx + i * fw + fw / 2}
                              y2={panelY + 14}
                              stroke="rgba(0,0,0,0.28)"
                              strokeWidth="1.2"
                            />
                          );
                        })}
                      {curtainStyle === 'smokering' && includeRail && !isCeilingBox && (
                        <g fill="#2C323B" stroke="#C5CBD4" strokeWidth="1">
                          {Array.from({ length: Math.min(oneWayFolds, 12) }).map((_, i) => {
                            const fw = oneWayW / Math.min(oneWayFolds, 12);
                            return (
                              <circle
                                key={`ow-rg-${i}`}
                                cx={sx + fw * i + fw / 2}
                                cy={panelY + 6}
                                r="2.8"
                              />
                            );
                          })}
                        </g>
                      )}
                      {curtainStyle === 'hook' && includeRail && !isCeilingBox && (
                        <g stroke="#64748B" strokeWidth="1.1">
                          {Array.from({ length: Math.min(oneWayFolds, 14) }).map((_, i) => {
                            const fw = oneWayW / Math.min(oneWayFolds, 14);
                            return (
                              <line
                                key={`ow-hk-${i}`}
                                x1={sx + fw * i + fw / 2}
                                y1={panelY + 1}
                                x2={sx + fw * i + fw / 2}
                                y2={panelY + 6}
                              />
                            );
                          })}
                        </g>
                      )}
                      {opening === 'one-way-left'
                        ? drawTassel(sx, 'left', oneWayW)
                        : drawTassel(sx + oneWayW, 'right', oneWayW)}
                    </g>
                  );
                }

                return (
                  <g>
                    {/* Left panel */}
                    <rect
                      x={covX + 2}
                      y={panelY + 4}
                      width={panelW}
                      height={panelH - 4}
                      fill="rgba(0,0,0,0.12)"
                    />
                    {Array.from({ length: foldCount }).map((_, i) => {
                      const fw = panelW / foldCount;
                      return (
                        <rect
                          key={`lp-${i}`}
                          x={covX + i * fw}
                          y={panelY}
                          width={fw + 0.5}
                          height={panelH}
                          rx={curtainStyle === 'ripple' ? 2.5 : 0}
                          fill="url(#curtainFoldGrad)"
                        />
                      );
                    })}
                    {/* Right panel */}
                    <rect
                      x={covX + covW - panelW - 2}
                      y={panelY + 4}
                      width={panelW}
                      height={panelH - 4}
                      fill="rgba(0,0,0,0.12)"
                    />
                    {Array.from({ length: foldCount }).map((_, i) => {
                      const fw = panelW / foldCount;
                      return (
                        <rect
                          key={`rp-${i}`}
                          x={covX + covW - panelW + i * fw}
                          y={panelY}
                          width={fw + 0.5}
                          height={panelH}
                          rx={curtainStyle === 'ripple' ? 2.5 : 0}
                          fill="url(#curtainFoldGrad)"
                        />
                      );
                    })}

                    {/* Lipit / Pinch Pleat gathers */}
                    {curtainStyle === 'lipit' && (
                      <g stroke="rgba(0,0,0,0.28)" strokeWidth="1.2">
                        {Array.from({ length: Math.min(foldCount, 8) }).map((_, i) => {
                          const fw = panelW / Math.min(foldCount, 8);
                          return (
                            <g key={`lpt-${i}`}>
                              <line
                                x1={covX + fw * i + fw / 2}
                                y1={panelY + 2}
                                x2={covX + fw * i + fw / 2}
                                y2={panelY + 14}
                              />
                              <line
                                x1={covX + covW - panelW + fw * i + fw / 2}
                                y1={panelY + 2}
                                x2={covX + covW - panelW + fw * i + fw / 2}
                                y2={panelY + 14}
                              />
                            </g>
                          );
                        })}
                      </g>
                    )}

                    {/* Smokering rings */}
                    {curtainStyle === 'smokering' && includeRail && !isCeilingBox && (
                      <g fill="#2C323B" stroke="#C5CBD4" strokeWidth="1">
                        {Array.from({ length: Math.min(foldCount, 8) }).map((_, i) => {
                          const fw = panelW / Math.min(foldCount, 8);
                          return (
                            <g key={`rg-${i}`}>
                              <circle cx={covX + fw * i + fw / 2} cy={panelY + 6} r="3" />
                              <circle
                                cx={covX + covW - panelW + fw * i + fw / 2}
                                cy={panelY + 6}
                                r="3"
                              />
                            </g>
                          );
                        })}
                      </g>
                    )}

                    {/* Cantol / Hook pins */}
                    {curtainStyle === 'hook' && includeRail && !isCeilingBox && (
                      <g stroke="#64748B" strokeWidth="1.1">
                        {Array.from({ length: Math.min(foldCount, 8) }).map((_, i) => {
                          const fw = panelW / Math.min(foldCount, 8);
                          return (
                            <g key={`hk-${i}`}>
                              <line
                                x1={covX + fw * i + fw / 2}
                                y1={panelY + 1}
                                x2={covX + fw * i + fw / 2}
                                y2={panelY + 6}
                              />
                              <line
                                x1={covX + covW - panelW + fw * i + fw / 2}
                                y1={panelY + 1}
                                x2={covX + covW - panelW + fw * i + fw / 2}
                                y2={panelY + 6}
                              />
                            </g>
                          );
                        })}
                      </g>
                    )}

                    {drawTassel(covX, 'left', panelW)}
                    {drawTassel(covX + covW, 'right', panelW)}
                  </g>
                );
              })()}

              {/* Plafon / Drop-Ceiling Box Gorden OR visible rail rod */}
              {curtainMountingType === 'ceiling' ? (
                <g>
                  <rect
                    x={covX - 14}
                    y={covY - 17}
                    width={covW + 28}
                    height={12}
                    rx="1.5"
                    fill="#E5E9F0"
                    stroke="#B8C0CC"
                    strokeWidth="1"
                  />
                  <line
                    x1={covX - 14}
                    y1={covY - 5}
                    x2={covX + covW + 14}
                    y2={covY - 5}
                    stroke="#94A3B8"
                    strokeWidth="1.5"
                  />
                </g>
              ) : (
                includeRail && (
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
                )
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
                    {isRoman ? (
                      /* SharpPoint Roman Bars / Roman Shade horizontal pleats + optional Poni A-E */
                      (() => {
                        const foldSegments = 5;
                        const foldH = dropH / foldSegments;
                        const poniStyle = romanValanceStyle && romanValanceStyle !== 'none' ? romanValanceStyle : null;
                        const poniH = Math.min(26, Math.max(18, covH * 0.14));
                        const buildPoniPath = (style: RomanValanceStyle) => {
                          const x0 = covX;
                          const x1 = covX + covW;
                          const y0 = covY + 8;
                          const yb = y0 + poniH;
                          const xm = (x0 + x1) / 2;
                          if (style === 'A') {
                            return `M ${x0} ${y0} L ${x1} ${y0} L ${x1} ${yb} Q ${x0 + covW * 0.75} ${yb - 10} ${xm} ${yb} Q ${x0 + covW * 0.25} ${yb - 10} ${x0} ${yb} Z`;
                          }
                          if (style === 'C') {
                            return `M ${x0} ${y0} L ${x1} ${y0} L ${x1} ${yb - 4} Q ${x0 + covW * 0.85} ${yb - 11} ${x0 + covW * 0.72} ${yb - 2} Q ${xm} ${yb + 5} ${x0 + covW * 0.28} ${yb - 2} Q ${x0 + covW * 0.15} ${yb - 11} ${x0} ${yb - 4} Z`;
                          }
                          if (style === 'D') {
                            return `M ${x0} ${y0} L ${x1} ${y0} L ${x1} ${yb - 5} Q ${xm} ${yb + 7} ${x0} ${yb - 5} Z`;
                          }
                          if (style === 'E') {
                            const w3 = covW / 3;
                            return `M ${x0} ${y0} L ${x1} ${y0} L ${x1} ${yb - 5} Q ${x0 + w3 * 2.5} ${yb + 4} ${x0 + w3 * 2} ${yb - 5} Q ${x0 + w3 * 1.5} ${yb + 4} ${x0 + w3} ${yb - 5} Q ${x0 + w3 * 0.5} ${yb + 4} ${x0} ${yb - 5} Z`;
                          }
                          return `M ${x0} ${y0} L ${x1} ${y0} L ${x1} ${yb} L ${x0} ${yb} Z`;
                        };
                        return (
                          <g>
                            {/* Fabric body */}
                            <rect
                              x={covX + 1}
                              y={rollerBaseY}
                              width={covW - 2}
                              height={dropH}
                              fill={baseColor}
                              opacity={solidOpacity}
                            />
                            {/* Horizontal stacked pleats / Roman bars */}
                            {Array.from({ length: foldSegments }).map((_, i) => {
                              const py = rollerBaseY + i * foldH;
                              const isStacked = openFrac > 0.4 && i >= foldSegments - 2;
                              return (
                                <g key={`roman-fold-${i}`}>
                                  {/* Subtle light-to-shadow gradient per fold */}
                                  <rect
                                    x={covX + 1}
                                    y={py}
                                    width={covW - 2}
                                    height={foldH * 0.45}
                                    fill="#FFFFFF"
                                    fillOpacity={isStacked ? 0.14 : 0.08}
                                  />
                                  <rect
                                    x={covX + 1}
                                    y={py + foldH - Math.min(7, foldH * 0.25)}
                                    width={covW - 2}
                                    height={Math.min(7, foldH * 0.25)}
                                    fill="#0F172A"
                                    fillOpacity={0.14 + (isStacked ? 0.08 : 0)}
                                  />
                                  {/* Horizontal seam / bar */}
                                  {i > 0 && (
                                    <line
                                      x1={covX + 1}
                                      y1={py}
                                      x2={covX + covW - 1}
                                      y2={py}
                                      stroke={romanMode === 'bars' ? '#475569' : slatDeep}
                                      strokeWidth={romanMode === 'bars' ? 1.8 : 1.0}
                                      strokeOpacity={romanMode === 'bars' ? 0.72 : 0.42}
                                    />
                                  )}
                                </g>
                              );
                            })}
                            {/* Bottom crisp fold lip */}
                            <line
                              x1={covX + 1}
                              y1={rollerBaseY + dropH - 1}
                              x2={covX + covW - 1}
                              y2={rollerBaseY + dropH - 1}
                              stroke={slatDeep}
                              strokeWidth="1.4"
                              strokeOpacity="0.6"
                            />
                            {/* Optional Poni / Valance (Tipe A-E) */}
                            {poniStyle && (
                              <g>
                                <path
                                  d={buildPoniPath(poniStyle)}
                                  fill={shadeColor(baseColor, -14)}
                                  stroke={slatDeep}
                                  strokeWidth="0.9"
                                  strokeOpacity="0.55"
                                />
                                <path
                                  d={buildPoniPath(poniStyle)}
                                  fill="#FFFFFF"
                                  fillOpacity="0.06"
                                />
                              </g>
                            )}
                            {/* Side lift cord / motorized indicator */}
                            {romanIsMotorized && (
                              <g>
                                <rect
                                  x={covX + covW - 18}
                                  y={covY + 2}
                                  width="12"
                                  height="5"
                                  rx="1.5"
                                  fill="#1E5C53"
                                />
                              </g>
                            )}
                          </g>
                        );
                      })()
                    ) : !isZebra ? (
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
              x1={winX + winW + 15}
              y1={winY}
              x2={winX + winW + 15}
              y2={winY + winH}
              stroke="#64748B"
              strokeWidth="1"
            />
            <line x1={winX + winW + 11} y1={winY} x2={winX + winW + 19} y2={winY} stroke="#64748B" strokeWidth="1" />
            <line x1={winX + winW + 11} y1={winY + winH} x2={winX + winW + 19} y2={winY + winH} stroke="#64748B" strokeWidth="1" />
            <text
              x={winX + winW + 22}
              y={winY + winH / 2 + 4}
              textAnchor="start"
              fontSize="9.5"
              fontWeight="600"
            >
              T {safeH}
            </text>
          </g>
        </svg>
        )}
      </div>

      {/* Controls footer: fabric color, wall swatches & openness */}
      <div className="px-4 py-3 border-t border-[#E2E5EC] bg-[#FAFBFC] space-y-3">
        {/* Controls khusus Kanopi Lipat & Permanen */}
        {isKanopi ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E5EC]">
              {activeKanopiKind === 'lipat' ? (
                <div className="flex items-center gap-1 p-0.5 bg-[#EEF0F4] rounded-md">
                  {(
                    [
                      { id: 'lengkung', label: 'Lipat Lengkung' },
                      { id: 'standart', label: 'Lipat Standart' },
                    ] as { id: 'lengkung' | 'standart'; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setKanopiLipatModel(opt.id)}
                      className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                        activeKanopiLipatModel === opt.id
                          ? 'bg-white text-[#141921] shadow-xs'
                          : 'text-[#525B6B] hover:text-[#141921]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-1 p-0.5 bg-[#EEF0F4] rounded-md">
                  {([1, 2, 3, 4, 5, 6] as (1 | 2 | 3 | 4 | 5 | 6)[]).map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setKanopiPermanenModel(num)}
                      className={`px-2 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                        activeKanopiPermanenModel === num
                          ? 'bg-white text-[#141921] shadow-xs'
                          : 'text-[#525B6B] hover:text-[#141921]'
                      }`}
                    >
                      M{num}
                    </button>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => setKanopiPiping(!activeKanopiPiping)}
                className={`px-2.5 py-1 text-[11px] font-medium rounded border transition-colors whitespace-nowrap ${
                  activeKanopiPiping
                    ? 'border-[#1E5C53] bg-[#1E5C53]/8 text-[#1E5C53]'
                    : 'border-[#E2E5EC] bg-white text-[#525B6B]'
                }`}
              >
                {activeKanopiPiping ? 'Lis Putih: Aktif' : 'Lis Putih: Mati'}
              </button>
            </div>

            {activeKanopiKind === 'lipat' && (
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="font-medium text-[#525B6B]">Posisi Lipatan Kanopi</span>
                  <span className="font-mono font-semibold text-[#141921] tabular-nums">
                    {openness <= 10
                      ? 'Terbuka Penuh'
                      : openness >= 90
                      ? 'Tertutup / Terlipat'
                      : openness >= 40 && openness <= 60
                      ? '½ Terbuka'
                      : `${100 - openness}% Terbuka`}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={openness}
                  onChange={(e) => setOpenness(Number(e.target.value))}
                  className="w-full accent-[#1E5C53] h-1.5 bg-[#DCE0E7] rounded-lg cursor-pointer"
                  aria-label="Posisi lipatan Kanopi Lipat"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-medium text-[#525B6B] mr-1">Warna Kanvas:</span>
                {[
                  { hex: '#008C6A', label: 'Hijau SharpPoint' },
                  { hex: '#1E5C53', label: 'Hijau Botol' },
                  { hex: '#88343B', label: 'Marun' },
                  { hex: '#1F3A52', label: 'Navy' },
                  { hex: '#262B30', label: 'Hitam' },
                  { hex: '#5D4037', label: 'Cokelat' },
                  { hex: '#B48E6D', label: 'Krem' },
                ].map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    onClick={() => setFabricColor(c.hex)}
                    title={c.label}
                    aria-label={`Pilih warna kanvas ${c.label}`}
                    className={`w-5 h-5 rounded-full border transition-transform ${
                      (activeFabricOverride || '#008C6A').toLowerCase() === c.hex.toLowerCase()
                        ? 'border-[#1E5C53] ring-2 ring-[#1E5C53]/35 scale-110'
                        : 'border-[#CBD2DC] hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
              {activeFabricOverride && (
                <button
                  type="button"
                  onClick={() => setFabricColor(null)}
                  className="inline-flex items-center gap-1 text-[11px] text-[#525B6B] hover:text-[#141921]"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
              )}
            </div>
          </div>
        ) : isAwning ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E5EC]">
              <div className="flex items-center gap-1 p-0.5 bg-[#EEF0F4] rounded-md">
                {(
                  [
                    { id: 'wave', label: 'Gelombang' },
                    { id: 'straight', label: 'Lurus' },
                  ] as { id: 'wave' | 'straight'; label: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAwningValance(opt.id)}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                      activeAwningValance === opt.id
                        ? 'bg-white text-[#141921] shadow-xs'
                        : 'text-[#525B6B] hover:text-[#141921]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1 p-0.5 bg-[#EEF0F4] rounded-md">
                {[
                  { val: false, label: 'Polos' },
                  { val: true, label: 'Garis-garis' },
                ].map((opt) => (
                  <button
                    key={String(opt.val)}
                    type="button"
                    onClick={() => setAwningStriped(opt.val)}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                      activeAwningStriped === opt.val
                        ? 'bg-white text-[#141921] shadow-xs'
                        : 'text-[#525B6B] hover:text-[#141921]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span className="font-medium text-[#525B6B]">Ekstensi / Bukaan Awning</span>
                <span className="font-mono font-semibold text-[#141921] tabular-nums">
                  {openness <= 5
                    ? 'Terbentang Penuh (100%)'
                    : openness >= 95
                    ? 'Tergulung Rapat'
                    : `${100 - openness}% Terbentang`}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={openness}
                onChange={(e) => setOpenness(Number(e.target.value))}
                className="w-full accent-[#1E5C53] h-1.5 bg-[#DCE0E7] rounded-lg cursor-pointer"
                aria-label="Ekstensi atau bukaan Awning"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-medium text-[#525B6B] mr-1">Warna Kanvas:</span>
                {[
                  { hex: '#EAB308', label: 'Kuning Kafe' },
                  { hex: '#262B30', label: 'Hitam' },
                  { hex: '#64748B', label: 'Abu-Abu' },
                  { hex: '#1E5C53', label: 'Hijau Botol' },
                  { hex: '#88343B', label: 'Marun' },
                  { hex: '#1F3A52', label: 'Navy' },
                  { hex: '#B48E6D', label: 'Terracotta' },
                ].map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    onClick={() => setFabricColor(c.hex)}
                    title={c.label}
                    aria-label={`Pilih warna kanvas ${c.label}`}
                    className={`w-5 h-5 rounded-full border transition-transform ${
                      (activeFabricOverride || '#EAB308').toLowerCase() === c.hex.toLowerCase()
                        ? 'border-[#1E5C53] ring-2 ring-[#1E5C53]/35 scale-110'
                        : 'border-[#CBD2DC] hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
              {activeFabricOverride && (
                <button
                  type="button"
                  onClick={() => setFabricColor(null)}
                  className="inline-flex items-center gap-1 text-[11px] text-[#525B6B] hover:text-[#141921]"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
              )}
            </div>
          </div>
        ) : isHnh ? (
          /* Controls khusus Hospital & Hotel Track (H&H) */
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E5EC]">
              <div className="flex items-center gap-1 p-0.5 bg-[#EEF0F4] rounded-md">
                {(
                  [
                    { id: 'straight', label: 'Lurus (--)' },
                    { id: 'l_type', label: 'L Type' },
                    { id: 'u_type', label: 'U Type' },
                  ] as { id: 'straight' | 'l_type' | 'u_type'; label: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setHnhShape(opt.id)}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                      activeHnhShape === opt.id
                        ? 'bg-white text-[#141921] shadow-xs'
                        : 'text-[#525B6B] hover:text-[#141921]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <span className="text-[11px] text-[#525B6B]">
                {hnhHasPipes ? 'Gantung Connecting Pipe' : 'Tempel Plafon/Dinding'}
              </span>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span className="font-medium text-[#525B6B]">Bukaan Gorden Sekat (Geser)</span>
                <span className="font-mono font-semibold text-[#141921] tabular-nums">
                  {openness === 0
                    ? 'Tertutup Penuh (0%)'
                    : openness >= 80
                    ? 'Tersibak (Terbuka)'
                    : `${openness}% Terbuka`}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={85}
                value={Math.min(85, openness)}
                onChange={(e) => setOpenness(Number(e.target.value))}
                className="w-full accent-[#1E5C53] h-1.5 bg-[#DCE0E7] rounded-lg cursor-pointer"
                aria-label="Persentase bukaan gorden sekat H&H"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-medium text-[#525B6B] mr-1">Warna Kain:</span>
                {['#E9C9B3', '#C9DED8', '#D6E4F0', '#E8E3D9', '#8E99A2', '#6B8B83'].map((hex) => {
                  const selected = baseColor.toLowerCase() === hex.toLowerCase();
                  return (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => setFabricColor(hex)}
                      className={`w-5 h-5 rounded-full border transition-transform ${
                        selected
                          ? 'ring-2 ring-offset-1 ring-[#1E5C53] border-white scale-110'
                          : 'border-black/15 hover:scale-105'
                      }`}
                      style={{ backgroundColor: hex }}
                      aria-label={`Warna kain ${hex}`}
                    />
                  );
                })}
              </div>
              {activeFabricOverride && (
                <button
                  type="button"
                  onClick={() => setFabricColor(null)}
                  className="inline-flex items-center gap-1 text-[11px] text-[#525B6B] hover:text-[#141921]"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
              )}
            </div>
          </div>
        ) : isJipproll ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E5EC]">
              <div className="flex items-center gap-1 p-0.5 bg-[#EEF0F4] rounded-md">
                {(
                  [
                    { id: '110', label: 'Jipproll 110' },
                    { id: '120', label: 'Jipproll 120' },
                  ] as { id: '110' | '120'; label: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setJipprollModel(opt.id)}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                      activeJipprollModel === opt.id
                        ? 'bg-white text-[#141921] shadow-xs'
                        : 'text-[#525B6B] hover:text-[#141921]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <span className="text-[11px] text-[#525B6B]">
                Roller dalam frame keliling · {jipprollIsMotorized ? 'Motorized' : 'Manual'}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="font-medium text-[#525B6B]">Bukaan Jipproll (Naik / Turun)</span>
                  <span className="font-mono font-semibold text-[#141921] tabular-nums">
                    {openness === 0
                      ? 'Tertutup Penuh (0%)'
                      : openness >= 95
                      ? 'Terbuka Penuh (100%)'
                      : `${openness}% Terbuka`}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={openness}
                  onChange={(e) => setOpenness(Number(e.target.value))}
                  className="w-full accent-[#1E5C53] h-1.5 bg-[#DCE0E7] rounded-lg cursor-pointer"
                  aria-label="Persentase bukaan Jipproll"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-medium text-[#525B6B] mr-1">Warna Kain:</span>
                {FABRIC_PRESETS.slice(0, 7).map((preset) => {
                  const selected = baseColor.toLowerCase() === preset.hex.toLowerCase();
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setFabricColor(preset.hex)}
                      title={preset.name}
                      className={`w-5 h-5 rounded-full border transition-transform ${
                        selected
                          ? 'ring-2 ring-offset-1 ring-[#1E5C53] border-white scale-110'
                          : 'border-black/15 hover:scale-105'
                      }`}
                      style={{ backgroundColor: preset.hex }}
                      aria-label={`Warna kain ${preset.name}`}
                    />
                  );
                })}
              </div>
              {activeFabricOverride && (
                <button
                  type="button"
                  onClick={() => setFabricColor(null)}
                  className="inline-flex items-center gap-1 text-[11px] text-[#525B6B] hover:text-[#141921]"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
              )}
            </div>
          </div>
        ) : isSkylight ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E5EC]">
              <div className="flex items-center gap-1 p-0.5 bg-[#EEF0F4] rounded-md">
                {(
                  [
                    { id: 'flat', label: 'Skylight Flat' },
                    { id: 'roman', label: 'Skylight Roman' },
                  ] as { id: 'flat' | 'roman'; label: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSkylightModel(opt.id)}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                      activeSkylightModel === opt.id
                        ? 'bg-white text-[#141921] shadow-xs'
                        : 'text-[#525B6B] hover:text-[#141921]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <span className="text-[11px] text-[#525B6B]">
                {activeSkylightModel === 'roman'
                  ? 'Lipatan lengkung (Backing Bar SLR 60–100 cm)'
                  : 'Kain tarik datar + Double Wire sling'}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="font-medium text-[#525B6B]">Bukaan Atap Skylight</span>
                  <span className="font-mono font-semibold text-[#141921] tabular-nums">
                    {openness === 0
                      ? 'Tertutup Penuh (0%)'
                      : openness >= 95
                      ? 'Terbuka Penuh (100%)'
                      : `${openness}% Terbuka`}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={openness}
                  onChange={(e) => setOpenness(Number(e.target.value))}
                  className="w-full accent-[#1E5C53] h-1.5 bg-[#DCE0E7] rounded-lg cursor-pointer"
                  aria-label="Persentase bukaan atap skylight"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-medium text-[#525B6B] mr-1">Warna Kain:</span>
                {FABRIC_PRESETS.slice(0, 7).map((preset) => {
                  const selected = baseColor.toLowerCase() === preset.hex.toLowerCase();
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setFabricColor(preset.hex)}
                      title={preset.name}
                      className={`w-5 h-5 rounded-full border transition-transform ${
                        selected
                          ? 'ring-2 ring-offset-1 ring-[#1E5C53] border-white scale-110'
                          : 'border-black/15 hover:scale-105'
                      }`}
                      style={{ backgroundColor: preset.hex }}
                      aria-label={`Warna kain ${preset.name}`}
                    />
                  );
                })}
              </div>
              {activeFabricOverride && (
                <button
                  type="button"
                  onClick={() => setFabricColor(null)}
                  className="inline-flex items-center gap-1 text-[11px] text-[#525B6B] hover:text-[#141921]"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
              )}
            </div>
          </div>
        ) : isPvcStrip ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E5EC]">
              <div className="flex items-center gap-1 p-0.5 bg-[#EEF0F4] rounded-md">
                {(
                  [
                    { id: 'reguler', label: 'Reguler (20 cm)' },
                    { id: 'magnetic', label: 'Magnetic (35 cm)' },
                  ] as { id: 'reguler' | 'magnetic'; label: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPvcStripModel(opt.id)}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                      activePvcStripModel === opt.id
                        ? 'bg-white text-[#141921] shadow-xs'
                        : 'text-[#525B6B] hover:text-[#141921]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1 p-0.5 bg-[#EEF0F4] rounded-md">
                {[
                  { val: true, label: 'Ruang Pendingin' },
                  { val: false, label: 'Normal' },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setColdRoomOn(opt.val)}
                    className={`px-2 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                      coldRoomOn === opt.val
                        ? 'bg-white text-[#141921] shadow-xs'
                        : 'text-[#525B6B] hover:text-[#141921]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
              <div>
                <span className="block text-[11px] font-medium text-[#525B6B] mb-1.5">
                  Tipe Warna Strip PVC
                </span>
                <div className="flex items-center gap-1.5">
                  {(
                    [
                      { id: 'clear', label: 'Clear', swatch: '#E2EFF5' },
                      { id: 'cool_blue', label: 'Biru Dingin', swatch: '#99D5F0' },
                      { id: 'amber', label: 'Amber', swatch: '#F0BE73' },
                    ] as { id: PvcStripTint; label: string; swatch: string }[]
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setStripTint(t.id)}
                      className={`inline-flex items-center gap-1.5 px-2 py-1 text-[11px] font-medium rounded border transition-colors ${
                        stripTint === t.id
                          ? 'bg-white border-[#1E5C53] text-[#141921]'
                          : 'bg-white/70 border-[#D4D8E1] text-[#525B6B]'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-black/15"
                        style={{ backgroundColor: t.swatch }}
                      />
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-[11px] font-medium text-[#525B6B] mb-1">
                  <span>Simulasi Lewat / Singkap Tirai</span>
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
                  aria-label="Persentase tirai PVC strip tersingkap"
                />
              </div>
            </div>
          </div>
        ) : (
        <>
        {/* Model & Cuaca Outdoor (khusus Monsoon Blinds & Roller Outdoor) */}
        {(isMonsoon || isRollerOutdoor) && (
          <div className="pb-2.5 border-b border-[#E2E5EC] space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              {isRollerOutdoor ? (
                <div className="flex items-center gap-1 p-0.5 bg-[#EEF0F4] rounded-md">
                  {(
                    [
                      { id: 'manual_crank', label: 'Manual (Hand Crank)' },
                      { id: 'motorized', label: 'Motorized (Remote)' },
                    ] as { id: 'manual_crank' | 'motorized'; label: string }[]
                  ).map((op) => (
                    <button
                      key={op.id}
                      type="button"
                      onClick={() => setOutdoorOp(op.id)}
                      className={`px-2 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                        activeOutdoorOp === op.id
                          ? 'bg-white text-[#141921] shadow-xs'
                          : 'text-[#525B6B] hover:text-[#141921]'
                      }`}
                    >
                      {op.label}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex items-center gap-1 p-0.5 bg-[#EEF0F4] rounded-md">
                  {(
                    [
                      { id: 'roman', label: 'Model Roman' },
                      { id: 'roller', label: 'Model Roller' },
                    ] as { id: MonsoonVisualModel; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMonsoonModel(opt.id)}
                      className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                        activeMonsoonModel === opt.id
                          ? 'bg-white text-[#141921] shadow-xs'
                          : 'text-[#525B6B] hover:text-[#141921]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-1 p-0.5 bg-[#EEF0F4] rounded-md">
                {(
                  [
                    { id: 'cerah', label: 'Cerah' },
                    { id: 'hujan', label: 'Hujan Tampias' },
                  ] as { id: OutdoorWeather; label: string }[]
                ).map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setWeatherMode(w.id)}
                    className={`px-2 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                      weatherMode === w.id
                        ? 'bg-white text-[#141921] shadow-xs'
                        : 'text-[#525B6B] hover:text-[#141921]'
                    }`}
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-[11px] text-[#525B6B]">
              {isRollerOutdoor
                ? activeOutdoorOp === 'motorized'
                  ? 'Motorized System: kain mesh Serge Ferrari dengan motor tubular, receiver & remote control + kawat sling penahan angin.'
                  : 'Manual Hand Crank: kain mesh Serge Ferrari dengan Control Unit & tongkat engkol (Hal. 3) + kawat sling penahan angin.'
                : activeMonsoonModel === 'roman'
                ? 'PVC Clear lipat horizontal dengan Backing Bar (BR), Pully (P), Ring U/W/D & kawat sling (LW) penahan angin.'
                : 'PVC Clear 0,6mm gulung pada Tube dengan Chain/Crank & kawat sling samping penahan angin.'}
            </p>
          </div>
        )}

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
              {isRollerOutdoor
                ? 'Warna Kain Serge Ferrari'
                : isMonsoon
                ? 'Warna Lis Dickson (Anti-UV)'
                : isVenetian && venetianColorCount > 1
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
                {isMonsoon || isRollerOutdoor ? 'Warna Tiang / Fasad Luar' : 'Warna Dinding Ruangan'}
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
                  {isRollerOutdoor
                    ? 'Gulung Naik (Roller Outdoor)'
                    : isMonsoon
                    ? activeMonsoonModel === 'roman'
                      ? 'Tarik Naik (Lipat Roman)'
                      : 'Gulung Naik (Roller)'
                    : isVertical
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
        </>
        )}
      </div>
    </div>
  );
}
