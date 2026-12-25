import {
  BusinessSettings,
  CalculationResult,
  CatalogItem,
  CurtainStyle,
  ProjectOrder,
  RailType,
  RollerMatrixRow,
  RollerOutdoorMotorOption,
  RollerOutdoorOperation,
  RollerSystemId,
  STATUS_META,
  VenetianColorCombo,
  VenetianMotorOption,
  VenetianVariant,
  VerticalMatrixRow,
  VerticalMotorOption,
  VerticalSlatSize,
  VerticalSystemId,
  WoodenMotorOption,
  WoodenVariant,
  ZebraMatrixRow,
  ZebraSystemId,
  MonsoonAnchorId,
  MonsoonBottomGuideId,
  MonsoonHandCrankStickId,
  MonsoonJointId,
  MonsoonMode,
  MonsoonTubeId,
  MonsoonWireId,
  PvcStripModel,
  PvcStripOverlapId,
  SkylightBottomRailId,
  SkylightInstallArea,
  SkylightModel,
  SkylightRomanOperation,
  SkylightTubeId,
  SkylightWireId,
} from '../types/gorden';
import {
  ROLLER_OUTDOOR_MOTOR_INSTALL_NETTO,
  ROLLER_OUTDOOR_MOTOR_OPTIONS,
  SHARPPOINT_SYSTEMS,
  applyDiscount,
  getRollerSystem,
  isSergeFerrariRow,
} from '../data/rollerMatrix';
import { VERTICAL_ADDONS, getVerticalSystem } from '../data/verticalMatrix';
import { VENETIAN_ADDONS, getVenetianGroup } from '../data/venetianMatrix';
import { WOODEN_ADDONS } from '../data/woodenMatrix';
import { ZEBRA_ADDONS, getZebraFamily, getZebraSystem } from '../data/zebraMatrix';
import {
  MONSOON_ADDONS,
  MONSOON_ANCHORS,
  MONSOON_HAND_CRANK_STICKS,
  MONSOON_JOINTS,
  MONSOON_TUBES,
  MONSOON_WIRES,
  getMonsoonWireLineCount,
  matchMonsoonGridCell,
} from '../data/monsoonMatrix';
import {
  PVC_STRIP_PRICES,
  computePvcStripCount,
} from '../data/pvcStripMatrix';
import {
  SKYLIGHT_BOTTOM_RAILS,
  SKYLIGHT_COMPONENTS,
  SKYLIGHT_CONTROLLERS,
  SKYLIGHT_FABRICS,
  SKYLIGHT_MOTORS,
  SKYLIGHT_TUBES,
  SKYLIGHT_WIRES,
  getSkylightRomanBackingCount,
  matchSkylightGridCell,
} from '../data/skylightMatrix';

export function formatRupiah(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(safe);
}

export function formatNumber(val: number, decimals = 2): string {
  const safe = Number.isFinite(val) ? val : 0;
  return new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(safe);
}

export function generateProjectCode(existingCount: number): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const seq = String(existingCount + 1).padStart(3, '0');
  return `UG-${yy}${mm}-${seq}`;
}

export function normalizeWhatsAppPhone(phone: string): string {
  const digits = (phone || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  if (digits.startsWith('62')) return digits;
  return `62${digits}`;
}

function finalizeResult(
  partial: Omit<CalculationResult, 'totalSell' | 'totalCost' | 'estimatedProfit' | 'marginPercent'>
): CalculationResult {
  const addonsSell = partial.addonsSell || 0;
  const addonsCost = partial.addonsCost || 0;
  const totalSell = Math.round(
    partial.materialSell +
      partial.sheerSell +
      partial.railSell +
      partial.sewingSell +
      addonsSell +
      partial.installSell
  );
  const totalCost = Math.round(
    partial.materialCost +
      partial.sheerCost +
      partial.railCost +
      partial.sewingCost +
      addonsCost +
      partial.installCost
  );
  const estimatedProfit = totalSell - totalCost;
  const marginPercent = totalSell > 0 ? Math.round((estimatedProfit / totalSell) * 100) : 0;

  return {
    ...partial,
    addonsSell,
    addonsCost,
    totalSell,
    totalCost,
    estimatedProfit,
    marginPercent,
  };
}

export function calculateWindowItem(input: {
  widthCm: number;
  heightCm: number;
  qty: number;
  product: CatalogItem;
  pleatRatio: number;
  curtainStyle: CurtainStyle;
  railType: RailType;
  includeRail: boolean;
  includeSheer: boolean;
  sheerProduct?: CatalogItem;
  includeBoxCover: boolean;
  includeInstall: boolean;
  settings: BusinessSettings;
}): CalculationResult {
  const wCm = Math.max(10, Number(input.widthCm) || 100);
  const hCm = Math.max(10, Number(input.heightCm) || 100);
  const qty = Math.max(1, Math.floor(Number(input.qty) || 1));
  const wM = wCm / 100;
  const hM = hCm / 100;
  const actualAreaM2 = wM * hM * qty;
  const isCurtain =
    input.product.category === 'gorden' || input.product.category === 'vitrase';

  const installSell = input.includeInstall ? input.settings.installFeePerUnit * qty : 0;
  const installCost = input.includeInstall ? input.settings.installCostPerUnit * qty : 0;
  const bracketsCount = Math.max(2, Math.ceil(wM) + 1) * qty;

  if (isCurtain) {
    const fabricWidth = input.product.fabricWidthCm || 280;
    const pleat = Math.max(1.5, Number(input.pleatRatio) || 2.0);
    let mainMetersPerUnit = 0;

    if (fabricWidth >= 260) {
      // Kain lebar besar (280 cm) dipakai menyamping
      if (hCm <= fabricWidth) {
        mainMetersPerUnit = wM * pleat;
      } else {
        const extraPanels = Math.ceil(hCm / fabricWidth);
        mainMetersPerUnit = wM * pleat * extraPanels;
      }
    } else {
      // Kain standar (140 cm) dihitung per panel tinggi + kampuh 25cm
      const panelCount = Math.ceil((wCm * pleat) / Math.max(120, fabricWidth - 5));
      mainMetersPerUnit = panelCount * ((hCm + 25) / 100);
    }

    const fabricMetersMain = Math.ceil(mainMetersPerUnit * qty * 10) / 10;
    const materialSell = Math.round(fabricMetersMain * input.product.sellPrice);
    const materialCost = Math.round(fabricMetersMain * input.product.costPrice);

    const styleMultiplier =
      input.curtainStyle === 'ripple' ? 1.15 : input.curtainStyle === 'lipit' ? 1.05 : 1.0;
    const sewingSellMain = Math.round(
      fabricMetersMain * input.settings.sewingSellPerMeter * styleMultiplier
    );
    const sewingCostMain = Math.round(
      fabricMetersMain * input.settings.sewingCostPerMeter * styleMultiplier
    );

    const railMetersMain = input.includeRail
      ? Math.ceil(Math.max(1, wM) * qty * 10) / 10
      : 0;
    const railSpec = input.settings.railPrices[input.railType] || input.settings.railPrices.soka;
    const railSell = Math.round(railMetersMain * railSpec.sellPerMeter);
    const railCost = Math.round(railMetersMain * railSpec.costPerMeter);

    const ringsOrHooks = Math.ceil((wCm * pleat) / 16) * qty;

    // Optional Vitrase (Sheer)
    let fabricMetersSheer = 0;
    let railMetersSheer = 0;
    let sheerSell = 0;
    let sheerCost = 0;
    let sewingSellSheer = 0;
    let sewingCostSheer = 0;

    if (input.includeSheer && input.product.category === 'gorden' && input.sheerProduct) {
      const sheerWidth = input.sheerProduct.fabricWidthCm || 280;
      const sheerPleat = 2.0;
      const sheerPerUnit =
        sheerWidth >= 260
          ? wM * sheerPleat * (hCm <= sheerWidth ? 1 : Math.ceil(hCm / sheerWidth))
          : Math.ceil((wCm * sheerPleat) / Math.max(120, sheerWidth - 5)) * ((hCm + 25) / 100);
      fabricMetersSheer = Math.ceil(sheerPerUnit * qty * 10) / 10;
      railMetersSheer = Math.ceil(Math.max(1, wM) * qty * 10) / 10;
      const sheerRailSpec = input.settings.railPrices.minimalis || input.settings.railPrices.soka;
      sheerSell = Math.round(
        fabricMetersSheer * input.sheerProduct.sellPrice +
          railMetersSheer * sheerRailSpec.sellPerMeter
      );
      sheerCost = Math.round(
        fabricMetersSheer * input.sheerProduct.costPrice +
          railMetersSheer * sheerRailSpec.costPerMeter
      );
      sewingSellSheer = Math.round(fabricMetersSheer * input.settings.sewingSellPerMeter * 0.85);
      sewingCostSheer = Math.round(fabricMetersSheer * input.settings.sewingCostPerMeter * 0.85);
    }

    const sewingSell = sewingSellMain + sewingSellSheer;
    const sewingCost = sewingCostMain + sewingCostSheer;

    const parts = [`Kain ${formatNumber(fabricMetersMain, 1)} m`];
    if (fabricMetersSheer > 0) parts.push(`Vitrase ${formatNumber(fabricMetersSheer, 1)} m`);
    if (railMetersMain > 0) parts.push(`Rel ${formatNumber(railMetersMain, 1)} m`);

    return finalizeResult({
      actualAreaM2,
      billingQty: fabricMetersMain,
      fabricMetersMain,
      fabricMetersSheer,
      railMetersMain,
      railMetersSheer,
      ringsOrHooks,
      bracketsCount,
      materialSell,
      materialCost,
      sheerSell,
      sheerCost,
      railSell,
      railCost,
      sewingSell,
      sewingCost,
      installSell,
      installCost,
      breakdownText: parts.join(' · '),
    });
  }

  // General Blinds (per m²)
  const effW = Math.max(1, wM);
  const effH = Math.max(1, hM);
  const unitBillingArea = Math.max(input.settings.minBlindsM2, effW * effH);
  const billingQty = Math.round(unitBillingArea * qty * 100) / 100;

  const materialSell = Math.round(billingQty * input.product.sellPrice);
  const materialCost = Math.round(billingQty * input.product.costPrice);

  const isBoxEligible =
    input.product.category === 'roller' || input.product.category === 'zebra';
  const railMetersMain =
    input.includeBoxCover && isBoxEligible ? Math.ceil(effW * qty * 10) / 10 : 0;
  const railSell = Math.round(railMetersMain * input.settings.boxCoverPricePerMeter);
  const railCost = Math.round(railMetersMain * input.settings.boxCoverCostPerMeter);

  const breakdownText =
    railMetersMain > 0
      ? `Blinds ${formatNumber(billingQty, 2)} m² · Box ${formatNumber(railMetersMain, 1)} m`
      : `Blinds ${formatNumber(billingQty, 2)} m² (min. ${formatNumber(input.settings.minBlindsM2, 1)} m²/unit)`;

  return finalizeResult({
    actualAreaM2,
    billingQty,
    fabricMetersMain: 0,
    fabricMetersSheer: 0,
    railMetersMain,
    railMetersSheer: 0,
    ringsOrHooks: 0,
    bracketsCount,
    materialSell,
    materialCost,
    sheerSell: 0,
    sheerCost: 0,
    railSell,
    railCost,
    sewingSell: 0,
    sewingCost: 0,
    installSell,
    installCost,
    breakdownText,
  });
}

export function calculateSharpPointRoller(input: {
  widthCm: number;
  heightCm: number;
  qty: number;
  row: RollerMatrixRow;
  systemId: RollerSystemId;
  fabricCode?: string;
  includeInstall: boolean;
  installMode: 'per_m2' | 'per_unit';
  settings: BusinessSettings;
}): CalculationResult {
  const wCm = Math.max(10, Number(input.widthCm) || 100);
  const hCm = Math.max(10, Number(input.heightCm) || 100);
  const qty = Math.max(1, Math.floor(Number(input.qty) || 1));
  const wM = wCm / 100;
  const hM = hCm / 100;
  const actualAreaM2 = wM * hM * qty;
  const unitAreaM2 = wM * hM;
  const sys = getRollerSystem(input.systemId);
  const rawUnitPrice = input.row.prices[input.systemId];
  const sellUnit = applyDiscount(rawUnitPrice, input.settings.rollerClientDiscountPct);
  const costUnit = applyDiscount(rawUnitPrice, input.settings.rollerDealerDiscountPct);

  const warnings: string[] = [];
  let recommendedSystemId: RollerSystemId | undefined;

  // Dimension limits check from brochure header
  if (sys.maxWidthCm && wCm > sys.maxWidthCm) {
    warnings.push(`Lebar ${wCm} cm melebihi batas sistem ${sys.shortName} (maks ${sys.maxWidthCm} cm).`);
  }
  if (sys.maxHeightCm && hCm > sys.maxHeightCm) {
    warnings.push(`Tinggi ${hCm} cm melebihi batas sistem ${sys.shortName} (maks ${sys.maxHeightCm} cm).`);
  }
  if (sys.minWidthCm && wCm < sys.minWidthCm) {
    warnings.push(`Lebar ${wCm} cm di bawah batas minimum ${sys.shortName} (min ${sys.minWidthCm} cm).`);
  }
  if (sys.maxVolSqm && unitAreaM2 > sys.maxVolSqm) {
    warnings.push(`Luas ${formatNumber(unitAreaM2, 2)} m² melebihi kapasitas maks ${sys.shortName} (${sys.maxVolSqm} m²).`);
  }

  if (warnings.length > 0 && !input.row.isSystemOnly) {
    const candidate = SHARPPOINT_SYSTEMS.find(
      (s) =>
        s.id !== input.systemId &&
        (!s.maxWidthCm || wCm <= s.maxWidthCm) &&
        (!s.maxHeightCm || hCm <= s.maxHeightCm) &&
        (!s.minWidthCm || wCm >= s.minWidthCm) &&
        (!s.maxVolSqm || unitAreaM2 <= s.maxVolSqm) &&
        s.id !== 'windproof' &&
        s.id !== 'fabric_only' &&
        s.id !== 'cover_box'
    );
    if (candidate) recommendedSystemId = candidate.id;
  }

  let billingQty = 0;
  let breakdownText = '';

  if (input.row.isSystemOnly) {
    if (input.systemId === 'windproof') {
      billingQty = Math.round(Math.max(1.6, wM) * qty * 100) / 100;
      breakdownText = `System Only Windproof ${formatNumber(billingQty, 2)} mL (min. L 1,6 m)`;
    } else if (input.systemId === 'fabric_only') {
      billingQty = Math.round(Math.max(1.6, hM) * qty * 100) / 100;
      breakdownText = `System Only Fabric ${formatNumber(billingQty, 2)} mT (min. 1,6 mT)`;
    } else {
      billingQty = Math.round(Math.max(1.6, wM) * qty * 100) / 100;
      breakdownText = `System Only ${sys.shortName} ${formatNumber(billingQty, 2)} m (min. L 1,6 m)`;
    }
  } else if (input.systemId === 'fabric_only') {
    const effArea = Math.max(1.6, Math.max(1, wM) * Math.max(1.6, hM));
    billingQty = Math.round(effArea * qty * 100) / 100;
    breakdownText = `${sys.shortName} ${formatNumber(billingQty, 2)} m² (min. 1,00×1,60 = 1,60 m²)`;
  } else if (input.systemId === 'jumbo') {
    const effW = Math.max(1, wM);
    const effH = Math.max(3, hM);
    billingQty = Math.round(effW * effH * qty * 100) / 100;
    breakdownText = `Jumbo ${formatNumber(billingQty, 2)} m² (min. 1,00×3,00 = 3,00 m²/unit)`;
  } else {
    const effW = Math.max(1, wM);
    const effH = Math.max(1, hM);
    billingQty = Math.round(effW * effH * qty * 100) / 100;
    breakdownText = `${sys.shortName} ${formatNumber(billingQty, 2)} m² (min. 1,00 m²/unit)`;
  }

  const materialSell = Math.round(billingQty * sellUnit);
  const materialCost = Math.round(billingQty * costUnit);

  let installSell = 0;
  let installCost = 0;
  if (input.includeInstall) {
    if (input.installMode === 'per_m2') {
      const installArea = Math.max(input.settings.rollerInstallMinM2, actualAreaM2);
      installSell = Math.round(installArea * input.settings.rollerInstallRatePerM2);
      installCost = Math.round(installSell * 0.75);
      if (actualAreaM2 < input.settings.rollerInstallMinM2) {
        breakdownText += ` · Pasang min. ${input.settings.rollerInstallMinM2} m²`;
      }
    } else {
      installSell = input.settings.installFeePerUnit * qty;
      installCost = input.settings.installCostPerUnit * qty;
    }
  }

  return finalizeResult({
    actualAreaM2,
    billingQty,
    fabricMetersMain: 0,
    fabricMetersSheer: 0,
    railMetersMain: input.systemId === 'cover_box' ? Math.ceil(Math.max(1, wM) * qty * 10) / 10 : 0,
    railMetersSheer: 0,
    ringsOrHooks: 0,
    bracketsCount: Math.max(2, Math.ceil(wM) + 1) * qty,
    materialSell,
    materialCost,
    sheerSell: 0,
    sheerCost: 0,
    railSell: 0,
    railCost: 0,
    sewingSell: 0,
    sewingCost: 0,
    installSell,
    installCost,
    breakdownText,
    warnings: warnings.length > 0 ? warnings : undefined,
    recommendedSystemId,
  });
}

export function calculateSharpPointRollerOutdoor(input: {
  widthCm: number;
  heightCm: number;
  qty: number;
  row: RollerMatrixRow;
  systemId: RollerSystemId;
  fabricCode?: string;
  operation: RollerOutdoorOperation;
  motorOption: RollerOutdoorMotorOption;
  includeMotorInstall: boolean;
  tubeId: MonsoonTubeId;
  includeHandCrankUnit: boolean;
  handCrankStick: MonsoonHandCrankStickId;
  wireId: MonsoonWireId;
  anchorId: MonsoonAnchorId;
  includeSikuL: boolean;
  includeBracketIdler: boolean;
  includeCarabiner: boolean;
  bottomGuideId: MonsoonBottomGuideId;
  includeInstall: boolean;
  installMode: 'per_m2' | 'per_unit';
  settings: BusinessSettings;
}): CalculationResult {
  const base = calculateSharpPointRoller({
    widthCm: input.widthCm,
    heightCm: input.heightCm,
    qty: input.qty,
    row: input.row,
    systemId: input.systemId,
    fabricCode: input.fabricCode,
    includeInstall: input.includeInstall,
    installMode: input.installMode,
    settings: input.settings,
  });

  const wCm = Math.max(10, Number(input.widthCm) || 100);
  const hCm = Math.max(10, Number(input.heightCm) || 100);
  const qty = Math.max(1, Math.floor(Number(input.qty) || 1));
  const wM = wCm / 100;
  const hM = hCm / 100;
  const lineCount = 2; // kiri + kanan kawat sling outdoor
  const totalWireMeters = Math.round(lineCount * hM * qty * 100) / 100;

  let rawAddons = 0;
  let rawMotorAddons = 0;
  let nettoAddons = 0;
  const addonTags: string[] = [];
  const warnings: string[] = [...(base.warnings || [])];

  if (!isSergeFerrariRow(input.row)) {
    warnings.push(
      'Rekomendasi: untuk Roller Blinds Outdoor, sangat disarankan menggunakan kain seri Serge Ferrari agar tahan UV, hujan, dan cuaca luar ruangan.'
    );
  }
  if (input.wireId === 'none' && input.anchorId === 'none' && input.bottomGuideId !== 'ss_pipe_guide') {
    warnings.push(
      'Belum ada komponen wire sling / side guide outdoor yang dipilih. Disarankan menambahkan Kawat Sling Stainless + Angkur agar unit tidak goyang saat tertiup angin.'
    );
  }

  // Operation mode: Manual (Hand Crank + Control Hal. 3) vs Motorized System (Motor + Remote)
  let opLabel = '';
  if (input.operation === 'motorized') {
    const motor =
      ROLLER_OUTDOOR_MOTOR_OPTIONS.find((m) => m.id === input.motorOption) ||
      ROLLER_OUTDOOR_MOTOR_OPTIONS[0];
    rawMotorAddons += motor.pricePerUnit * qty;
    addonTags.push(`${motor.label} (${qty} unit)`);
    if (input.includeMotorInstall) {
      nettoAddons += ROLLER_OUTDOOR_MOTOR_INSTALL_NETTO * qty;
      addonTags.push('Pasang Motorized (netto)');
    }
    opLabel = `Motorized (${motor.label})`;
  } else {
    opLabel = 'Manual (Hand Crank)';
    if (input.includeHandCrankUnit) {
      rawAddons += MONSOON_ADDONS.handCrankControlUnit * qty;
      addonTags.push('Hand Crank Unit');
    }
    if (input.handCrankStick !== 'none') {
      const stick = MONSOON_HAND_CRANK_STICKS.find((s) => s.id === input.handCrankStick);
      if (stick && stick.pricePerPcs > 0) {
        rawAddons += stick.pricePerPcs * qty;
        addonTags.push(stick.label);
      }
    }
    if (!input.includeHandCrankUnit && input.handCrankStick === 'none') {
      warnings.push(
        'Mode Manual dipilih tanpa Hand Crank Control Unit maupun tongkat engkol (Hal. 3).'
      );
    }
  }

  if (input.tubeId !== 'none') {
    const tube = MONSOON_TUBES.find((t) => t.id === input.tubeId);
    if (tube && tube.pricePerMeter > 0) {
      rawAddons += Math.round(tube.pricePerMeter * Math.max(1, wM) * qty);
      addonTags.push(tube.label);
    }
  }

  if (input.wireId !== 'none') {
    const wire = MONSOON_WIRES.find((w) => w.id === input.wireId);
    if (wire && wire.pricePerMeter > 0) {
      rawAddons += Math.round(wire.pricePerMeter * totalWireMeters);
      addonTags.push(`${wire.label} (${formatNumber(totalWireMeters, 1)} m¹)`);
    }
  }

  if (input.anchorId !== 'none') {
    const anchor = MONSOON_ANCHORS.find((a) => a.id === input.anchorId);
    if (anchor && anchor.pricePerLine > 0) {
      const anchorQty = lineCount * qty;
      rawAddons += anchor.pricePerLine * anchorQty;
      addonTags.push(`${anchor.shortLabel} (${anchorQty} pcs)`);
    }
  }

  if (input.includeSikuL) {
    const sikuQty = lineCount * 2 * qty;
    rawAddons += MONSOON_ADDONS.sikuLStainlessPerPcs * sikuQty;
    addonTags.push(`Siku L SS (${sikuQty} pcs)`);
  }

  if (input.includeBracketIdler) {
    rawAddons +=
      (MONSOON_ADDONS.mountBracketPerPcs +
        MONSOON_ADDONS.bracketIdlerPerPcs +
        MONSOON_ADDONS.idlerTube65PerPcs) *
      qty;
    addonTags.push('Bracket & Idler Set');
  }

  if (input.includeCarabiner) {
    const pairQty = lineCount * qty;
    rawAddons +=
      (MONSOON_ADDONS.carabinerHookPerPcs + MONSOON_ADDONS.ringDPerPcs) * pairQty;
    addonTags.push(`Carabiner + Ring D (${pairQty} psg)`);
  }

  if (input.bottomGuideId === 'end_cup_nylon') {
    rawAddons += MONSOON_ADDONS.endCupNylonPerPcs * 2 * qty;
    addonTags.push(`End Cup Nylon (${2 * qty} pcs)`);
  } else if (input.bottomGuideId === 'end_cup_ss') {
    rawAddons += MONSOON_ADDONS.endCupSsPerPcs * 2 * qty;
    addonTags.push(`End Cup SS (${2 * qty} pcs)`);
  } else if (input.bottomGuideId === 'ss_pipe_guide') {
    const pipeCost = Math.round(MONSOON_ADDONS.pipe125PerMeter * wM * qty);
    const endCupCost = MONSOON_ADDONS.endCup125SsPerPcs * 2 * qty;
    const guideCost = Math.round(MONSOON_ADDONS.sideGuidePipe05PerMeter * hM * 2 * qty);
    rawAddons += pipeCost + endCupCost + guideCost;
    addonTags.push('Bottom Pipe 1.25" + Side Guide 0.5"');
  }

  const addonsSell =
    applyDiscount(rawAddons, input.settings.rollerClientDiscountPct) +
    applyDiscount(rawMotorAddons, input.settings.rollerMotorizedClientDiscountPct) +
    nettoAddons;
  const addonsCost =
    applyDiscount(rawAddons + rawMotorAddons, input.settings.rollerDealerDiscountPct) +
    Math.round(nettoAddons * 0.78);

  return finalizeResult({
    actualAreaM2: base.actualAreaM2,
    billingQty: base.billingQty,
    fabricMetersMain: base.fabricMetersMain,
    fabricMetersSheer: base.fabricMetersSheer,
    railMetersMain: base.railMetersMain,
    railMetersSheer: base.railMetersSheer,
    ringsOrHooks: base.ringsOrHooks,
    bracketsCount: base.bracketsCount,
    materialSell: base.materialSell,
    materialCost: base.materialCost,
    sheerSell: 0,
    sheerCost: 0,
    railSell: 0,
    railCost: 0,
    sewingSell: 0,
    sewingCost: 0,
    addonsSell,
    addonsCost,
    addonsLabel: addonTags.join(', '),
    installSell: base.installSell,
    installCost: base.installCost,
    breakdownText: `Roller Outdoor · ${opLabel} · ${input.row.label} · ${base.breakdownText}`,
    warnings: warnings.length > 0 ? warnings : undefined,
    recommendedSystemId: base.recommendedSystemId,
  });
}

export function calculateSharpPointVertical(input: {
  widthCm: number;
  heightCm: number;
  qty: number;
  row: VerticalMatrixRow;
  systemId: VerticalSystemId;
  slatSize: VerticalSlatSize;
  fabricCode?: string;
  wandControl: boolean;
  sloped: boolean;
  curved: boolean;
  motorOption: VerticalMotorOption;
  addRemote: boolean;
  includeInstall: boolean;
  installMode: 'per_m2' | 'per_unit';
  settings: BusinessSettings;
}): CalculationResult {
  const wCm = Math.max(10, Number(input.widthCm) || 100);
  const hCm = Math.max(10, Number(input.heightCm) || 100);
  const qty = Math.max(1, Math.floor(Number(input.qty) || 1));
  const wM = wCm / 100;
  const hM = hCm / 100;
  const actualAreaM2 = wM * hM * qty;

  const effectiveSystemId: VerticalSystemId =
    input.row.isSystemOnly && input.systemId === 'fabric_only'
      ? 'box_og'
      : input.systemId;
  const sys = getVerticalSystem(effectiveSystemId);

  let rawUnitPrice = input.row.prices[effectiveSystemId];
  const warnings: string[] = [];

  if (
    !input.row.isSystemOnly &&
    effectiveSystemId === 'fabric_only' &&
    input.slatSize === '90mm'
  ) {
    rawUnitPrice = Math.round(
      rawUnitPrice * (1 + VERTICAL_ADDONS.slat90MarkupPct / 100)
    );
  }

  if (input.curved && input.slatSize !== '90mm' && !input.row.isSystemOnly) {
    warnings.push('Rel lengkung Vertical Blinds wajib menggunakan daun (slat) 90mm.');
  }

  const sellUnit = applyDiscount(rawUnitPrice, input.settings.rollerClientDiscountPct);
  const costUnit = applyDiscount(rawUnitPrice, input.settings.rollerDealerDiscountPct);

  let billingQty = 0;
  let breakdownText = '';

  if (input.row.isSystemOnly) {
    billingQty = Math.round(Math.max(1.6, wM) * qty * 100) / 100;
    breakdownText = `System Only ${sys.shortName} ${formatNumber(billingQty, 2)} mL (min. L 1,60 m)`;
  } else if (effectiveSystemId === 'fabric_only') {
    billingQty = Math.round(Math.max(1.0, hM) * qty * 100) / 100;
    breakdownText = `Fabric Only ${input.slatSize} ${formatNumber(billingQty, 2)} mT (min. T 100 cm)`;
  } else {
    const effW = Math.max(1, wM);
    const effH = Math.max(1, hM);
    billingQty = Math.round(effW * effH * qty * 100) / 100;
    breakdownText = `${sys.shortName} ${input.slatSize} ${formatNumber(billingQty, 2)} m²`;
  }

  const materialSell = Math.round(billingQty * sellUnit);
  const materialCost = Math.round(billingQty * costUnit);

  // Add-ons (Complete set only)
  let rawAddons = 0;
  let rawMotorAddons = 0;
  const addonTags: string[] = [];
  const effW = Math.max(1, wM);

  if (!input.row.isSystemOnly && effectiveSystemId !== 'fabric_only') {
    if (input.wandControl) {
      rawAddons += VERTICAL_ADDONS.wandControlPerSet * qty;
      addonTags.push('Wand Control');
    }
    if (input.sloped) {
      rawAddons += Math.round(VERTICAL_ADDONS.slopedPerMeterWidth * effW * qty);
      addonTags.push('Bidang Miring');
    }
    if (input.curved) {
      rawAddons += Math.round(VERTICAL_ADDONS.curvedTrackPerMeterWidth * effW * qty);
      addonTags.push('Rel Lengkung');
    }
    if (input.motorOption !== 'none') {
      rawMotorAddons += Math.round(VERTICAL_ADDONS.motorizedTrackPerMeter * effW * qty);
      rawMotorAddons +=
        (input.motorOption === 'novo_tuya'
          ? VERTICAL_ADDONS.motorNovoTuya
          : VERTICAL_ADDONS.motorNovoRts) * qty;
      addonTags.push(input.motorOption === 'novo_tuya' ? 'Motor TUYA' : 'Motor RTS');
      if (input.addRemote) {
        rawMotorAddons += VERTICAL_ADDONS.remoteA13 * qty;
        addonTags.push('Remote A13');
      }
    }
  }

  const addonsSell =
    applyDiscount(rawAddons, input.settings.rollerClientDiscountPct) +
    applyDiscount(rawMotorAddons, input.settings.rollerMotorizedClientDiscountPct);
  const addonsCost = applyDiscount(
    rawAddons + rawMotorAddons,
    input.settings.rollerDealerDiscountPct
  );

  let installSell = 0;
  let installCost = 0;
  if (input.includeInstall) {
    if (input.installMode === 'per_m2') {
      const installArea = Math.max(input.settings.rollerInstallMinM2, actualAreaM2);
      installSell = Math.round(installArea * input.settings.rollerInstallRatePerM2);
      installCost = Math.round(installSell * 0.75);
    } else {
      installSell = input.settings.installFeePerUnit * qty;
      installCost = input.settings.installCostPerUnit * qty;
    }
  }

  return finalizeResult({
    actualAreaM2,
    billingQty,
    fabricMetersMain: 0,
    fabricMetersSheer: 0,
    railMetersMain: 0,
    railMetersSheer: 0,
    ringsOrHooks: 0,
    bracketsCount: Math.max(2, Math.ceil(wM) + 1) * qty,
    materialSell,
    materialCost,
    sheerSell: 0,
    sheerCost: 0,
    railSell: 0,
    railCost: 0,
    sewingSell: 0,
    sewingCost: 0,
    addonsSell,
    addonsCost,
    addonsLabel: addonTags.join(', '),
    installSell,
    installCost,
    breakdownText,
    warnings: warnings.length > 0 ? warnings : undefined,
  });
}

export function calculateSharpPointVenetian(input: {
  widthCm: number;
  heightCm: number;
  qty: number;
  variant: VenetianVariant;
  colorCombo: VenetianColorCombo;
  holdDownQty: number;
  sloped: boolean;
  motorOption: VenetianMotorOption;
  includeMotorInstall: boolean;
  includeInstall: boolean;
  installMode: 'per_m2' | 'per_unit';
  settings: BusinessSettings;
}): CalculationResult {
  const wCm = Math.max(10, Number(input.widthCm) || 100);
  const hCm = Math.max(10, Number(input.heightCm) || 100);
  const qty = Math.max(1, Math.floor(Number(input.qty) || 1));
  const wM = wCm / 100;
  const hM = hCm / 100;
  const effW = Math.max(1, wM);
  const effH = Math.max(1, hM);
  const actualAreaM2 = wM * hM * qty;
  const billingQty = Math.round(effW * effH * qty * 100) / 100;

  const comboPct =
    input.colorCombo === 'combo_5'
      ? VENETIAN_ADDONS.combo5MarkupPct
      : input.colorCombo === 'combo_3'
      ? VENETIAN_ADDONS.combo3MarkupPct
      : 0;

  const rawPerM2 = Math.round(input.variant.pricelistPerM2 * (1 + comboPct / 100));
  const sellUnit = applyDiscount(rawPerM2, input.settings.rollerClientDiscountPct);
  const costUnit = applyDiscount(rawPerM2, input.settings.rollerDealerDiscountPct);

  const materialSell = Math.round(billingQty * sellUnit);
  const materialCost = Math.round(billingQty * costUnit);

  const grp = getVenetianGroup(input.variant.groupId);
  const comboNote = comboPct > 0 ? ` (+${comboPct}% warna)` : '';
  const breakdownText = `${grp.shortName} ${input.variant.slatName}${comboNote} · ${formatNumber(billingQty, 2)} m²`;

  let rawDiscountableAddons = 0;
  let rawMotorAddons = 0;
  let nettoAddons = 0;
  const addonTags: string[] = [];
  const warnings: string[] = [];

  if (input.holdDownQty > 0) {
    rawDiscountableAddons += input.holdDownQty * VENETIAN_ADDONS.holdDownBracketPerPcs * qty;
    addonTags.push(`Hold-down ${input.holdDownQty * qty} pcs`);
  }
  if (input.sloped) {
    nettoAddons += VENETIAN_ADDONS.slopedComponentPerSetNetto * qty;
    addonTags.push('Bidang Miring');
  }
  if (input.motorOption !== 'none') {
    rawMotorAddons += Math.round(VENETIAN_ADDONS.box50MotorizedPerMeter * effW * qty);
    rawMotorAddons +=
      (input.motorOption === 'novo_tuya'
        ? VENETIAN_ADDONS.motorNovoTuya
        : VENETIAN_ADDONS.motorNovoWt) * qty;
    addonTags.push(input.motorOption === 'novo_tuya' ? 'Motor TUYA' : 'Motor WT');
    if (input.includeMotorInstall) {
      nettoAddons += VENETIAN_ADDONS.motorInstallPerSetNetto * qty;
      addonTags.push('Pasang Motor');
    }
    if (input.variant.slatWidthMm === 25) {
      warnings.push('Motorized Box 50mm dirancang untuk sistem Venetian daun 50mm.');
    }
  }

  const addonsSell =
    applyDiscount(rawDiscountableAddons, input.settings.rollerClientDiscountPct) +
    applyDiscount(rawMotorAddons, input.settings.rollerMotorizedClientDiscountPct) +
    nettoAddons;
  const addonsCost =
    applyDiscount(rawDiscountableAddons + rawMotorAddons, input.settings.rollerDealerDiscountPct) +
    Math.round(nettoAddons * 0.8);

  let installSell = 0;
  let installCost = 0;
  if (input.includeInstall) {
    if (input.installMode === 'per_m2') {
      const installArea = Math.max(VENETIAN_ADDONS.installMinM2, actualAreaM2);
      installSell = Math.round(installArea * VENETIAN_ADDONS.installRatePerM2Netto);
      installCost = Math.round(installSell * 0.75);
    } else {
      installSell = input.settings.installFeePerUnit * qty;
      installCost = input.settings.installCostPerUnit * qty;
    }
  }

  return finalizeResult({
    actualAreaM2,
    billingQty,
    fabricMetersMain: 0,
    fabricMetersSheer: 0,
    railMetersMain: 0,
    railMetersSheer: 0,
    ringsOrHooks: 0,
    bracketsCount: Math.max(2, Math.ceil(wM) + 1) * qty,
    materialSell,
    materialCost,
    sheerSell: 0,
    sheerCost: 0,
    railSell: 0,
    railCost: 0,
    sewingSell: 0,
    sewingCost: 0,
    addonsSell,
    addonsCost,
    addonsLabel: addonTags.join(', '),
    installSell,
    installCost,
    breakdownText,
    warnings: warnings.length > 0 ? warnings : undefined,
  });
}

export function calculateSharpPointWooden(input: {
  widthCm: number;
  heightCm: number;
  qty: number;
  variant: WoodenVariant;
  upgradeBox35: boolean;
  motorOption: WoodenMotorOption;
  includeMotorInstall: boolean;
  includeInstall: boolean;
  installMode: 'per_m2' | 'per_unit';
  settings: BusinessSettings;
}): CalculationResult {
  const wCm = Math.max(10, Number(input.widthCm) || 100);
  const hCm = Math.max(10, Number(input.heightCm) || 100);
  const qty = Math.max(1, Math.floor(Number(input.qty) || 1));
  const wM = wCm / 100;
  const hM = hCm / 100;
  const effW = Math.max(1, wM);
  const effH = Math.max(1, hM);
  const actualAreaM2 = wM * hM * qty;
  const billingQty = Math.round(effW * effH * qty * 100) / 100;

  const sellUnit = applyDiscount(
    input.variant.pricelistPerM2,
    input.settings.rollerClientDiscountPct
  );
  const costUnit = applyDiscount(
    input.variant.pricelistPerM2,
    input.settings.rollerDealerDiscountPct
  );

  const materialSell = Math.round(billingQty * sellUnit);
  const materialCost = Math.round(billingQty * costUnit);

  const breakdownText = `${input.variant.slatName} (${input.variant.systemLabel}) · ${formatNumber(billingQty, 2)} m² (min. 1,00 m²/unit)`;

  let rawDiscountableAddons = 0;
  let rawMotorAddons = 0;
  let nettoAddons = 0;
  const addonTags: string[] = [];
  const warnings: string[] = [];

  if (input.upgradeBox35 && input.variant.slatWidthMm === 27 && input.motorOption === 'none') {
    rawDiscountableAddons += Math.round(WOODEN_ADDONS.upgradeBox27To35PerMeter * effW * qty);
    addonTags.push('Upgrade Box 35mm');
  }

  if (input.motorOption !== 'none') {
    rawMotorAddons += Math.round(WOODEN_ADDONS.box50MotorizedPerMeter * effW * qty);
    rawMotorAddons +=
      (input.motorOption === 'novo_tuya'
        ? WOODEN_ADDONS.motorNovoTuya
        : WOODEN_ADDONS.motorNovoWt) * qty;
    addonTags.push(input.motorOption === 'novo_tuya' ? 'Motor TUYA' : 'Motor WT');
    if (input.includeMotorInstall) {
      nettoAddons += WOODEN_ADDONS.motorInstallPerSetNetto * qty;
      addonTags.push('Pasang Motor');
    }
    if (input.variant.slatWidthMm !== 50) {
      warnings.push('Motorized Box 50mm direkomendasikan untuk slat WPS 50mm.');
    }
  }

  const addonsSell =
    applyDiscount(rawDiscountableAddons, input.settings.rollerClientDiscountPct) +
    applyDiscount(rawMotorAddons, input.settings.rollerMotorizedClientDiscountPct) +
    nettoAddons;
  const addonsCost =
    applyDiscount(rawDiscountableAddons + rawMotorAddons, input.settings.rollerDealerDiscountPct) +
    Math.round(nettoAddons * 0.8);

  let installSell = 0;
  let installCost = 0;
  if (input.includeInstall) {
    if (input.installMode === 'per_m2') {
      const installArea = Math.max(WOODEN_ADDONS.installMinM2, actualAreaM2);
      installSell = Math.round(installArea * WOODEN_ADDONS.installRatePerM2Netto);
      installCost = Math.round(installSell * 0.75);
    } else {
      installSell = input.settings.installFeePerUnit * qty;
      installCost = input.settings.installCostPerUnit * qty;
    }
  }

  return finalizeResult({
    actualAreaM2,
    billingQty,
    fabricMetersMain: 0,
    fabricMetersSheer: 0,
    railMetersMain: 0,
    railMetersSheer: 0,
    ringsOrHooks: 0,
    bracketsCount: Math.max(2, Math.ceil(wM) + 1) * qty,
    materialSell,
    materialCost,
    sheerSell: 0,
    sheerCost: 0,
    railSell: 0,
    railCost: 0,
    sewingSell: 0,
    sewingCost: 0,
    addonsSell,
    addonsCost,
    addonsLabel: addonTags.join(', '),
    installSell,
    installCost,
    breakdownText,
    warnings: warnings.length > 0 ? warnings : undefined,
  });
}

export function calculateSharpPointZebra(input: {
  widthCm: number;
  heightCm: number;
  qty: number;
  row: ZebraMatrixRow;
  systemId: ZebraSystemId;
  includeInstall: boolean;
  installMode: 'per_m2' | 'per_unit';
  settings: BusinessSettings;
}): CalculationResult {
  const wCm = Math.max(10, Number(input.widthCm) || 100);
  const hCm = Math.max(10, Number(input.heightCm) || 100);
  const qty = Math.max(1, Math.floor(Number(input.qty) || 1));
  const wM = wCm / 100;
  const hM = hCm / 100;
  const actualAreaM2 = wM * hM * qty;

  const fam = getZebraFamily(input.row.family);
  const validSystemId: ZebraSystemId =
    input.row.prices[input.systemId] !== undefined
      ? input.systemId
      : fam.defaultSystemId;
  const sys = getZebraSystem(input.row.family, validSystemId);
  const rawPrice = input.row.prices[validSystemId] || 0;

  const sellUnit = applyDiscount(rawPrice, input.settings.rollerClientDiscountPct);
  const costUnit = applyDiscount(rawPrice, input.settings.rollerDealerDiscountPct);

  const warnings: string[] = [];
  let billingQty = 0;
  let breakdownText = '';

  if (input.row.isSystemOnly) {
    // Footnote 3: System only min L 1.60 m (tinggi rantai maks. 2.00 m), billed per m¹ lebar
    const effW = Math.max(ZEBRA_ADDONS.systemOnlyMinWidthM, wM);
    billingQty = Math.round(effW * qty * 100) / 100;
    breakdownText = `${fam.name} System Only · ${sys.shortName} · ${formatNumber(billingQty, 2)} m¹ (min. L 1,60 m)`;
    if (hM > ZEBRA_ADDONS.systemOnlyMaxChainM) {
      warnings.push(
        `Tinggi ${hCm} cm melebihi batas maksimal tinggi rantai System Only (200 cm).`
      );
    }
  } else if (validSystemId === 'fabric_only') {
    // Footnote 4: Fabric only min order L 1.00 x T 1.60 = 1.6 m²
    const effW = Math.max(ZEBRA_ADDONS.fabricOnlyMinWidthM, wM);
    const effH = Math.max(ZEBRA_ADDONS.fabricOnlyMinHeightM, hM);
    billingQty = Math.round(effW * effH * qty * 100) / 100;
    breakdownText = `${fam.name} ${input.row.series} · Fabric Only Double Side · ${formatNumber(billingQty, 2)} m² (min. 1,00×1,60 m)`;
  } else {
    // Footnote 1: Set komplit min L 1.00 x T 1.00 = 1.00 m²
    const effW = Math.max(ZEBRA_ADDONS.minOrderWidthM, wM);
    const effH = Math.max(ZEBRA_ADDONS.minOrderHeightM, hM);
    billingQty = Math.round(effW * effH * qty * 100) / 100;
    breakdownText = `${fam.name} ${input.row.series} · ${sys.shortName} · ${formatNumber(billingQty, 2)} m²`;
  }

  const materialSell = Math.round(billingQty * sellUnit);
  const materialCost = Math.round(billingQty * costUnit);

  let installSell = 0;
  let installCost = 0;
  if (input.includeInstall) {
    if (input.installMode === 'per_m2') {
      const installArea = Math.max(ZEBRA_ADDONS.installMinM2, actualAreaM2);
      installSell = Math.round(installArea * ZEBRA_ADDONS.installRatePerM2Netto);
      installCost = Math.round(installSell * 0.75);
    } else {
      installSell = input.settings.installFeePerUnit * qty;
      installCost = input.settings.installCostPerUnit * qty;
    }
  }

  return finalizeResult({
    actualAreaM2,
    billingQty,
    fabricMetersMain: 0,
    fabricMetersSheer: 0,
    railMetersMain: 0,
    railMetersSheer: 0,
    ringsOrHooks: 0,
    bracketsCount: Math.max(2, Math.ceil(wM) + 1) * qty,
    materialSell,
    materialCost,
    sheerSell: 0,
    sheerCost: 0,
    railSell: 0,
    railCost: 0,
    sewingSell: 0,
    sewingCost: 0,
    installSell,
    installCost,
    breakdownText,
    warnings: warnings.length > 0 ? warnings : undefined,
  });
}

export function calculateSharpPointMonsoon(input: {
  widthCm: number;
  heightCm: number;
  qty: number;
  mode: MonsoonMode;
  tubeId: MonsoonTubeId;
  jointId: MonsoonJointId;
  jointQty: number;
  includeHandCrankUnit: boolean;
  handCrankStick: MonsoonHandCrankStickId;
  includeDicksonTrim: boolean;
  wireId?: MonsoonWireId;
  anchorId?: MonsoonAnchorId;
  includeSikuL?: boolean;
  includeBracketIdler?: boolean;
  includeCarabiner?: boolean;
  bottomGuideId?: MonsoonBottomGuideId;
  includeInstall: boolean;
  installMode: 'per_m2' | 'per_unit';
  settings: BusinessSettings;
}): CalculationResult {
  const wCm = Math.max(10, Number(input.widthCm) || 150);
  const hCm = Math.max(10, Number(input.heightCm) || 200);
  const qty = Math.max(1, Math.floor(Number(input.qty) || 1));
  const wM = wCm / 100;
  const hM = hCm / 100;
  const actualAreaM2 = wM * hM * qty;
  const warnings: string[] = [];

  let billingQty = 0;
  let rawMaterialTotal = 0;
  let breakdownText = '';

  if (input.mode === 'grid') {
    const matched = matchMonsoonGridCell(wCm, hCm);
    const setPrice = matched.row.prices[matched.col.id];
    rawMaterialTotal = setPrice * qty;
    billingQty = qty;
    breakdownText = `Monsoon ${matched.row.widthLabel} × ${matched.col.label} (${matched.row.hardwareSpec}) · ${qty} set`;
    if (matched.outOfWidth) {
      warnings.push('Lebar melebihi tabel standar 550 cm — gunakan harga tier 4,51–5,50 m sebagai acuan awal.');
    }
    if (matched.outOfHeight) {
      warnings.push('Tinggi melebihi tabel standar 520 cm — gunakan harga tier 7 BR sebagai acuan awal.');
    }
  } else if (input.mode === 'roller_xl') {
    const effW = Math.max(1, wM);
    const effH = Math.max(1, hM);
    billingQty = Math.round(effW * effH * qty * 100) / 100;
    rawMaterialTotal = Math.round(billingQty * MONSOON_ADDONS.rollerXlPerM2);
    breakdownText = `Monsoon Roller XL + Spring (0,6mm PVC) · ${formatNumber(billingQty, 2)} m²`;
    if (wCm > MONSOON_ADDONS.rollerXlMaxWidthCm) {
      warnings.push(
        `Lebar ${wCm} cm melebihi batas Roller XL (${MONSOON_ADDONS.rollerXlMaxWidthCm} cm). Pertimbangkan Roller Type + Spring Oversize.`
      );
    }
    if (hCm > MONSOON_ADDONS.rollerXlMaxHeightCm) {
      warnings.push(
        `Tinggi ${hCm} cm melebihi batas Roller XL (${MONSOON_ADDONS.rollerXlMaxHeightCm} cm).`
      );
    }
  } else {
    // roller_oversize: min width 157 cm (Footnote 2), max 200 x 300 cm sambung press
    const effWCm = Math.max(MONSOON_ADDONS.rollerOversizeMinWidthCm, wCm);
    const effW = effWCm / 100;
    const effH = Math.max(1, hM);
    billingQty = Math.round(effW * effH * qty * 100) / 100;
    rawMaterialTotal = Math.round(billingQty * MONSOON_ADDONS.rollerOversizePerM2);
    breakdownText = `Monsoon Roller + Spring Oversize 50mm · ${formatNumber(billingQty, 2)} m²`;
    if (wCm < MONSOON_ADDONS.rollerOversizeMinWidthCm) {
      warnings.push(
        `Lebar di bawah 157 cm otomatis dihitung minimum ${MONSOON_ADDONS.rollerOversizeMinWidthCm} cm untuk Chain Oversize.`
      );
    }
    if (wCm > MONSOON_ADDONS.rollerOversizeMaxWidthCm) {
      warnings.push(
        `Lebar ${wCm} cm melebihi batas Roller Oversize (${MONSOON_ADDONS.rollerOversizeMaxWidthCm} cm). Pertimbangkan tipe Grid / Backing Bar.`
      );
    }
    if (hCm > MONSOON_ADDONS.rollerOversizeMaxHeightCm) {
      warnings.push(
        `Tinggi ${hCm} cm melebihi batas Roller Oversize (${MONSOON_ADDONS.rollerOversizeMaxHeightCm} cm).`
      );
    }
  }

  const materialSell = applyDiscount(rawMaterialTotal, input.settings.rollerClientDiscountPct);
  const materialCost = applyDiscount(rawMaterialTotal, input.settings.rollerDealerDiscountPct);

  let rawDiscountableAddons = 0;
  let nettoAddons = 0;
  const addonTags: string[] = [];

  if (input.tubeId !== 'none') {
    const tube = MONSOON_TUBES.find((t) => t.id === input.tubeId);
    if (tube && tube.pricePerMeter > 0) {
      rawDiscountableAddons += Math.round(tube.pricePerMeter * Math.max(1, wM) * qty);
      addonTags.push(tube.label);
    }
  }

  if (input.jointId !== 'none' && input.jointQty > 0) {
    const joint = MONSOON_JOINTS.find((j) => j.id === input.jointId);
    if (joint && joint.pricePerPcs > 0) {
      rawDiscountableAddons += joint.pricePerPcs * input.jointQty * qty;
      addonTags.push(`${joint.label} (${input.jointQty * qty} pcs)`);
    }
  }

  if (input.includeHandCrankUnit) {
    rawDiscountableAddons += MONSOON_ADDONS.handCrankControlUnit * qty;
    addonTags.push('Hand Crank Unit');
  }

  if (input.handCrankStick !== 'none') {
    const stick = MONSOON_HAND_CRANK_STICKS.find((s) => s.id === input.handCrankStick);
    if (stick && stick.pricePerPcs > 0) {
      rawDiscountableAddons += stick.pricePerPcs * qty;
      addonTags.push(stick.label);
    }
  }

  if (input.includeDicksonTrim) {
    // Footnote 3: Harga dickson + ongkos kerja /m² dari PVC Clear = Rp 59.000/m² (netto)
    nettoAddons += Math.round(actualAreaM2 * MONSOON_ADDONS.dicksonTrimPerM2Netto);
    addonTags.push('Lis Dickson (netto)');
  }

  // Page 3: Outdoor Wire Sling & Hardware Components
  const lineCount = getMonsoonWireLineCount(wCm, input.mode);
  const totalWireMeters = Math.round(lineCount * hM * qty * 100) / 100;

  if (input.wireId && input.wireId !== 'none') {
    const wire = MONSOON_WIRES.find((w) => w.id === input.wireId);
    if (wire && wire.pricePerMeter > 0) {
      rawDiscountableAddons += Math.round(wire.pricePerMeter * totalWireMeters);
      addonTags.push(`${wire.label} (${formatNumber(totalWireMeters, 1)} m¹)`);
    }
  }

  if (input.anchorId && input.anchorId !== 'none') {
    const anchor = MONSOON_ANCHORS.find((a) => a.id === input.anchorId);
    if (anchor && anchor.pricePerLine > 0) {
      const anchorQty = lineCount * qty;
      rawDiscountableAddons += anchor.pricePerLine * anchorQty;
      addonTags.push(`${anchor.shortLabel} (${anchorQty} pcs)`);
    }
  }

  if (input.includeSikuL) {
    const sikuQty = lineCount * 2 * qty; // atas + bawah per jalur wire
    rawDiscountableAddons += MONSOON_ADDONS.sikuLStainlessPerPcs * sikuQty;
    addonTags.push(`Siku L SS (${sikuQty} pcs)`);
  }

  if (input.includeBracketIdler) {
    // Bracket (243k) + Bracket Idler (150k) + Idler Tube 65mm (175k) per set
    rawDiscountableAddons +=
      (MONSOON_ADDONS.mountBracketPerPcs +
        MONSOON_ADDONS.bracketIdlerPerPcs +
        MONSOON_ADDONS.idlerTube65PerPcs) *
      qty;
    addonTags.push('Bracket & Idler Set');
  }

  if (input.includeCarabiner) {
    const pairQty = lineCount * qty;
    rawDiscountableAddons +=
      (MONSOON_ADDONS.carabinerHookPerPcs + MONSOON_ADDONS.ringDPerPcs) * pairQty;
    addonTags.push(`Carabiner + Ring D (${pairQty} psg)`);
  }

  if (input.bottomGuideId === 'end_cup_nylon') {
    rawDiscountableAddons += MONSOON_ADDONS.endCupNylonPerPcs * 2 * qty;
    addonTags.push(`End Cup Nylon (${2 * qty} pcs)`);
  } else if (input.bottomGuideId === 'end_cup_ss') {
    rawDiscountableAddons += MONSOON_ADDONS.endCupSsPerPcs * 2 * qty;
    addonTags.push(`End Cup SS (${2 * qty} pcs)`);
  } else if (input.bottomGuideId === 'ss_pipe_guide') {
    const pipeCost = Math.round(MONSOON_ADDONS.pipe125PerMeter * wM * qty);
    const endCupCost = MONSOON_ADDONS.endCup125SsPerPcs * 2 * qty;
    const guideCost = Math.round(MONSOON_ADDONS.sideGuidePipe05PerMeter * hM * 2 * qty);
    rawDiscountableAddons += pipeCost + endCupCost + guideCost;
    addonTags.push('Bottom Pipe 1.25" + Side Guide 0.5"');
  }

  const addonsSell =
    applyDiscount(rawDiscountableAddons, input.settings.rollerClientDiscountPct) + nettoAddons;
  const addonsCost =
    applyDiscount(rawDiscountableAddons, input.settings.rollerDealerDiscountPct) +
    Math.round(nettoAddons * 0.78);

  let installSell = 0;
  let installCost = 0;
  if (input.includeInstall) {
    if (input.installMode === 'per_m2') {
      // Footnote 4: Biaya pemasangan Monsoon Rp 200.000/set
      installSell = MONSOON_ADDONS.installPerSetNetto * qty;
      installCost = Math.round(installSell * 0.75);
    } else {
      installSell = input.settings.installFeePerUnit * qty;
      installCost = input.settings.installCostPerUnit * qty;
    }
  }

  return finalizeResult({
    actualAreaM2,
    billingQty,
    fabricMetersMain: 0,
    fabricMetersSheer: 0,
    railMetersMain: 0,
    railMetersSheer: 0,
    ringsOrHooks: 0,
    bracketsCount: Math.max(2, Math.ceil(wM) + 1) * qty,
    materialSell,
    materialCost,
    sheerSell: 0,
    sheerCost: 0,
    railSell: 0,
    railCost: 0,
    sewingSell: 0,
    sewingCost: 0,
    addonsSell,
    addonsCost,
    addonsLabel: addonTags.join(', '),
    installSell,
    installCost,
    breakdownText,
    warnings: warnings.length > 0 ? warnings : undefined,
  });
}

export function calculateSharpPointPvcStrip(input: {
  widthCm: number;
  heightCm: number;
  qty: number;
  model: PvcStripModel;
  overlap: PvcStripOverlapId;
  includeCoverPlate: boolean;
  includeBottomCover: boolean;
  includeAssembly: boolean;
  includeInstall: boolean;
  installMode: 'per_m2' | 'per_unit';
  settings: BusinessSettings;
}): CalculationResult {
  const wCm = Math.max(20, Number(input.widthCm) || 120);
  const hCm = Math.max(50, Number(input.heightCm) || 210);
  const qty = Math.max(1, Math.floor(Number(input.qty) || 1));
  const wM = wCm / 100;
  const hM = hCm / 100;
  const actualAreaM2 = wM * hM * qty;

  const stripCountPerSet = computePvcStripCount(wCm, input.model, input.overlap);
  const totalStrips = stripCountPerSet * qty;
  // Footnote 1: Jumlah daun x meter linear tinggi
  const totalStripLinearM = Math.round(totalStrips * hM * 100) / 100;

  let rawPvcTotal = 0;
  let rawHardwareTotal = 0;
  let nettoAddons = 0;
  const addonTags: string[] = [];
  const warnings: string[] = [];
  let breakdownText = '';

  if (input.model === 'reguler') {
    const p = PVC_STRIP_PRICES.reguler;
    rawPvcTotal = Math.round(totalStripLinearM * p.pvcClearPerMeterHeight);
    rawHardwareTotal += Math.round(wM * qty * p.headRailSsPerMeterWidth);
    addonTags.push(`Head Rail SS 202 (${formatNumber(wM * qty, 2)} m)`);
    rawHardwareTotal += totalStrips * p.claspSsPerPcs;
    addonTags.push(`Clasp SS 202 (${totalStrips} pcs)`);

    if (input.includeCoverPlate) {
      rawHardwareTotal += Math.round(wM * qty * p.coverPlatePerMeterWidth);
      addonTags.push('Cover Plate');
    }

    const overlapLabel =
      input.overlap === 'overlap_50'
        ? 'overlap 50%'
        : input.overlap === 'none'
        ? 'tanpa overlap'
        : 'overlap 25%';
    breakdownText = `PVC Strip Reguler 20cm (2,5mm · ${overlapLabel}) · ${totalStrips} daun × ${formatNumber(hM, 2)} m = ${formatNumber(totalStripLinearM, 2)} m¹`;
  } else {
    const p = PVC_STRIP_PRICES.magnetic;
    rawPvcTotal = Math.round(totalStripLinearM * p.pvcMagneticPerMeterHeight);
    rawHardwareTotal += Math.round(wM * qty * p.topTrackSsPerMeterWidth);
    addonTags.push(`Top Track SS (${formatNumber(wM * qty, 2)} m)`);
    rawHardwareTotal += totalStrips * p.slatHangerSsPerPcs;
    addonTags.push(`Slat Hanger SS (${totalStrips} pcs)`);

    if (input.includeBottomCover) {
      rawHardwareTotal += totalStrips * p.bottomCoverPerPcs;
      addonTags.push(`Bottom Cover (${totalStrips} pcs)`);
    }

    breakdownText = `PVC Strip Magnetic 35cm · ${totalStrips} daun × ${formatNumber(hM, 2)} m = ${formatNumber(totalStripLinearM, 2)} m¹`;
  }

  if (input.includeAssembly) {
    // Footnote 2: Biaya perakitan Rp 70.000/m lebar (netto)
    nettoAddons += Math.round(wM * qty * PVC_STRIP_PRICES.assemblyPerMeterWidthNetto);
    addonTags.push('Perakitan (netto)');
  }

  const materialSell = applyDiscount(rawPvcTotal, input.settings.rollerClientDiscountPct);
  const materialCost = applyDiscount(rawPvcTotal, input.settings.rollerDealerDiscountPct);
  const addonsSell =
    applyDiscount(rawHardwareTotal, input.settings.rollerClientDiscountPct) + nettoAddons;
  const addonsCost =
    applyDiscount(rawHardwareTotal, input.settings.rollerDealerDiscountPct) +
    Math.round(nettoAddons * 0.78);

  let installSell = 0;
  let installCost = 0;
  if (input.includeInstall) {
    if (input.installMode === 'per_m2') {
      // Footnote 3: Biaya pemasangan daerah Jakarta Rp 15.000/m² netto (minimal 15m²)
      const installArea = Math.max(PVC_STRIP_PRICES.installMinM2, actualAreaM2);
      installSell = Math.round(installArea * PVC_STRIP_PRICES.installRatePerM2Netto);
      installCost = Math.round(installSell * 0.75);
      if (actualAreaM2 < PVC_STRIP_PRICES.installMinM2) {
        warnings.push(
          `Pemasangan Jakarta dikenakan minimum ${PVC_STRIP_PRICES.installMinM2} m² (Rp ${formatNumber(
            PVC_STRIP_PRICES.installMinM2 * PVC_STRIP_PRICES.installRatePerM2Netto,
            0
          )} netto).`
        );
      }
    } else {
      installSell = input.settings.installFeePerUnit * qty;
      installCost = input.settings.installCostPerUnit * qty;
    }
  }

  return finalizeResult({
    actualAreaM2,
    billingQty: totalStripLinearM,
    fabricMetersMain: 0,
    fabricMetersSheer: 0,
    railMetersMain: wM * qty,
    railMetersSheer: 0,
    ringsOrHooks: totalStrips,
    bracketsCount: Math.max(2, Math.ceil(wM) + 1) * qty,
    materialSell,
    materialCost,
    sheerSell: 0,
    sheerCost: 0,
    railSell: 0,
    railCost: 0,
    sewingSell: 0,
    sewingCost: 0,
    addonsSell,
    addonsCost,
    addonsLabel: addonTags.join(', '),
    installSell,
    installCost,
    breakdownText,
    warnings: warnings.length > 0 ? warnings : undefined,
  });
}

export function calculateSharpPointSkylight(input: {
  widthCm: number;
  heightCm: number; // Panjang / Length / Kedepan
  qty: number;
  model: SkylightModel;
  fabricId: string;
  motorId: string;
  controllerId: string;
  wireId: SkylightWireId;
  tubeId: SkylightTubeId;
  bottomRailId: SkylightBottomRailId;
  includePulley: boolean;
  includeSideBracket: boolean;
  includeSquareAxle: boolean;
  includeBracketLengthen: boolean;
  includeSquareAxleLengthen: boolean;
  includeBracketTube120: boolean;
  romanOperation: SkylightRomanOperation;
  romanBackingSpacingCm: number;
  romanIncludeHangers: boolean;
  installArea: SkylightInstallArea;
  settings: BusinessSettings;
}): CalculationResult {
  const wCm = Math.max(40, Number(input.widthCm) || 200);
  const lCm = Math.max(60, Number(input.heightCm) || 400);
  const qty = Math.max(1, Math.floor(Number(input.qty) || 1));
  const wM = wCm / 100;
  const lM = lCm / 100;
  const actualAreaM2 = wM * lM * qty;
  const warnings: string[] = [];

  const matched = matchSkylightGridCell(input.model, wCm, lCm);
  let rawSystemPricePerSet = matched.price ?? 0;

  if (matched.unavailableCell) {
    // Skylight Flat 2.51–3.00 m x 6.01–8.00 m is '-' in brochure
    rawSystemPricePerSet = matched.row.prices.l6 || 12386000;
    warnings.push(
      `Ukuran ${wCm} × ${lCm} cm tidak tersedia pada tabel standar Skylight Flat (maks. 2,51–3,00 × 6,00 m). Harga acuan memakai tier 5,01–6,00 m — pertimbangkan Skylight Roman atau split menjadi 2 unit.`
    );
  }
  if (matched.outOfWidth) {
    warnings.push(
      `Lebar ${wCm} cm melebihi batas tabel standar 300 cm. Pertimbangkan membagi menjadi 2 unit atau konsultasi teknis.`
    );
  }
  if (matched.outOfLength) {
    const maxL = input.model === 'roman' ? 1300 : 800;
    warnings.push(
      `Panjang / kedepan ${lCm} cm melebihi batas tabel standar ${maxL} cm.`
    );
  }

  const rawSystemTotal = rawSystemPricePerSet * qty;

  // Fabric (Page 16) — Non-Motorized (30% discount)
  const fabric = SKYLIGHT_FABRICS.find((f) => f.id === input.fabricId) || SKYLIGHT_FABRICS[0];
  const billingFabricArea = Math.round(Math.max(1, wM) * Math.max(1, lM) * qty * 100) / 100;
  const rawFabricTotal = Math.round(billingFabricArea * fabric.pricePerM2);

  // Non-motorized hardware add-ons (30% discount)
  let rawNonMotorAddons = 0;
  // Motorized add-ons (20% discount)
  let rawMotorAddons = 0;
  const addonTags: string[] = [];

  if (input.model === 'roman') {
    const spacing = Math.max(
      SKYLIGHT_COMPONENTS.romanMinSpacingCm,
      Math.min(SKYLIGHT_COMPONENTS.romanMaxSpacingCm, Number(input.romanBackingSpacingCm) || 80)
    );
    const backingCount = getSkylightRomanBackingCount(lCm, spacing);
    if (input.romanOperation === 'manual_spring') {
      rawNonMotorAddons += SKYLIGHT_COMPONENTS.romanManualSpringSet * qty;
      addonTags.push(`Manual Spring (${qty} set)`);
    }
    if (input.romanIncludeHangers) {
      const totalBackingBars = backingCount * qty;
      const totalBackingM = Math.round(totalBackingBars * wM * 100) / 100;
      const totalHangers = totalBackingBars * 2; // kiri + kanan per backing bar
      rawNonMotorAddons += Math.round(totalBackingM * SKYLIGHT_COMPONENTS.romanBackingBarSlrPerMeter);
      rawNonMotorAddons += totalHangers * SKYLIGHT_COMPONENTS.romanHangerSlrPerPcs;
      addonTags.push(`Backing Bar SLR (${formatNumber(totalBackingM, 1)} m¹)`);
      addonTags.push(`Hanger SLR (${totalHangers} pcs)`);
    }
  }

  if (input.wireId !== 'none') {
    const wire = SKYLIGHT_WIRES.find((w) => w.id === input.wireId);
    if (wire && wire.pricePerMeter > 0) {
      const wireMeters = Math.round(lM * 2 * qty * 100) / 100; // double wire kiri + kanan
      rawNonMotorAddons += Math.round(wire.pricePerMeter * wireMeters);
      addonTags.push(`${wire.label} (${formatNumber(wireMeters, 1)} m¹)`);
    }
  }

  if (input.tubeId !== 'none') {
    const tube = SKYLIGHT_TUBES.find((t) => t.id === input.tubeId);
    if (tube && tube.pricePerMeter > 0) {
      rawNonMotorAddons += Math.round(tube.pricePerMeter * Math.max(1, wM) * qty);
      addonTags.push(tube.label);
    }
  }

  if (input.bottomRailId !== 'none') {
    const rail = SKYLIGHT_BOTTOM_RAILS.find((r) => r.id === input.bottomRailId);
    if (rail && rail.pricePerMeter > 0) {
      rawNonMotorAddons += Math.round(rail.pricePerMeter * Math.max(1, wM) * qty);
      addonTags.push(rail.label);
    }
  }

  if (input.includePulley) {
    rawNonMotorAddons += SKYLIGHT_COMPONENTS.directionalPulleySet * qty;
    addonTags.push('Directional Pulley');
  }
  if (input.includeSideBracket) {
    rawNonMotorAddons += SKYLIGHT_COMPONENTS.sideBracketMotorPcs * qty;
    addonTags.push('Side Bracket (Motor)');
  }
  if (input.includeSquareAxle) {
    rawNonMotorAddons += SKYLIGHT_COMPONENTS.squareAxleIdlerPcs * qty;
    addonTags.push('Square Axle (Idler)');
  }
  if (input.includeBracketLengthen) {
    rawNonMotorAddons += SKYLIGHT_COMPONENTS.bracketLengthenMotorPcs * qty;
    addonTags.push('Bracket Lengthen');
  }
  if (input.includeSquareAxleLengthen) {
    rawNonMotorAddons += SKYLIGHT_COMPONENTS.squareAxleLengthenIdlerPcs * qty;
    addonTags.push('Square Axle Lengthen');
  }
  if (input.includeBracketTube120) {
    rawNonMotorAddons += SKYLIGHT_COMPONENTS.bracketTube120Pcs * qty;
    addonTags.push('Bracket Tube 120mm');
  }

  // Motor & Controller — Motorized System (20% discount!)
  const useMotor =
    input.model === 'flat' || input.romanOperation === 'motorized';
  if (useMotor && input.motorId !== 'none') {
    const motor = SKYLIGHT_MOTORS.find((m) => m.id === input.motorId);
    if (motor && motor.pricePerUnit > 0) {
      rawMotorAddons += motor.pricePerUnit * qty;
      addonTags.push(`${motor.label} (${qty} unit)`);
    }
  }
  if (useMotor && input.controllerId !== 'none') {
    const ctrl = SKYLIGHT_CONTROLLERS.find((c) => c.id === input.controllerId);
    if (ctrl && ctrl.pricePerPcs > 0) {
      rawMotorAddons += ctrl.pricePerPcs * qty;
      addonTags.push(`${ctrl.label} (${qty} pcs)`);
    }
  }

  // Apply tiered client discounts: 30% Non-Motorized, 20% Motorized
  const rawMaterialNonMotor = rawSystemTotal + rawFabricTotal;
  const materialSell = applyDiscount(
    rawMaterialNonMotor,
    input.settings.rollerClientDiscountPct
  );
  const materialCost = applyDiscount(
    rawMaterialNonMotor,
    input.settings.rollerDealerDiscountPct
  );

  const addonsSell =
    applyDiscount(rawNonMotorAddons, input.settings.rollerClientDiscountPct) +
    applyDiscount(rawMotorAddons, input.settings.rollerMotorizedClientDiscountPct);
  const addonsCost = applyDiscount(
    rawNonMotorAddons + rawMotorAddons,
    input.settings.rollerDealerDiscountPct
  );

  // Installation (Netto — Page 16 & 17 footnotes)
  let installSell = 0;
  let installCost = 0;
  if (input.installArea === 'jakarta') {
    installSell = SKYLIGHT_COMPONENTS.installJakartaPerSetNetto * qty;
    installCost = Math.round(installSell * 0.78);
  } else if (input.installArea === 'bodetabek') {
    installSell = SKYLIGHT_COMPONENTS.installBodetabekPerSetNetto * qty;
    installCost = Math.round(installSell * 0.78);
  }

  const modelTitle = input.model === 'roman' ? 'Skylight Roman' : 'Skylight Flat';
  const fabricTag = fabric.id === 'none' ? 'System Only' : fabric.label;
  const breakdownText = `${modelTitle} (${matched.row.widthLabel} × ${matched.col.label}) · ${fabricTag} · ${qty} set`;

  return finalizeResult({
    actualAreaM2,
    billingQty: qty,
    fabricMetersMain: 0,
    fabricMetersSheer: 0,
    railMetersMain: Math.round(wM * qty * 100) / 100,
    railMetersSheer: 0,
    ringsOrHooks: 0,
    bracketsCount: Math.max(2, Math.ceil(wM) + 1) * qty,
    materialSell,
    materialCost,
    sheerSell: 0,
    sheerCost: 0,
    railSell: 0,
    railCost: 0,
    sewingSell: 0,
    sewingCost: 0,
    addonsSell,
    addonsCost,
    addonsLabel: addonTags.join(', '),
    installSell,
    installCost,
    breakdownText,
    warnings: warnings.length > 0 ? warnings : undefined,
  });
}

export function calculateProjectTotals(project: ProjectOrder, settings: BusinessSettings) {
  let totalUnits = 0;
  let subtotalSell = 0;
  let subtotalCost = 0;
  let totalMainFabricMeters = 0;
  let totalSheerFabricMeters = 0;
  let totalRailMeters = 0;
  let totalSheerRailMeters = 0;
  let totalRingsHooks = 0;
  let totalBrackets = 0;
  let totalBlindsM2 = 0;

  for (const w of project.windows) {
    totalUnits += w.qty;
    subtotalSell += w.calc.totalSell;
    subtotalCost += w.calc.totalCost;
    totalMainFabricMeters += w.calc.fabricMetersMain;
    totalSheerFabricMeters += w.calc.fabricMetersSheer;
    totalRailMeters += w.calc.railMetersMain;
    totalSheerRailMeters += w.calc.railMetersSheer;
    totalRingsHooks += w.calc.ringsOrHooks;
    totalBrackets += w.calc.bracketsCount;
    if (w.category !== 'gorden' && w.category !== 'vitrase') {
      totalBlindsM2 += w.calc.billingQty;
    }
  }

  const discountAmount =
    project.discountType === 'percent'
      ? Math.round(subtotalSell * (Math.max(0, Math.min(100, project.discountValue)) / 100))
      : Math.min(subtotalSell, Math.max(0, Math.round(project.discountValue)));

  const afterDiscount = Math.max(0, subtotalSell - discountAmount);
  const taxAmount = project.includeTax
    ? Math.round(afterDiscount * (settings.taxPercent / 100))
    : 0;
  const grandTotal = afterDiscount + (Math.max(0, project.transportFee) || 0) + taxAmount;
  const balanceDue = Math.max(0, grandTotal - (Math.max(0, project.dpPaid) || 0));
  const estimatedProfit = afterDiscount - subtotalCost;
  const marginPercent =
    afterDiscount > 0 ? Math.round((estimatedProfit / afterDiscount) * 100) : 0;

  return {
    totalUnits,
    subtotalSell,
    subtotalCost,
    discountAmount,
    taxAmount,
    grandTotal,
    balanceDue,
    estimatedProfit,
    marginPercent,
    totalMainFabricMeters: Math.round(totalMainFabricMeters * 10) / 10,
    totalSheerFabricMeters: Math.round(totalSheerFabricMeters * 10) / 10,
    totalRailMeters: Math.round(totalRailMeters * 10) / 10,
    totalSheerRailMeters: Math.round(totalSheerRailMeters * 10) / 10,
    totalRingsHooks,
    totalBrackets,
    totalBlindsM2: Math.round(totalBlindsM2 * 100) / 100,
  };
}

export function buildWhatsAppQuoteMessage(
  project: ProjectOrder,
  settings: BusinessSettings
): string {
  const totals = calculateProjectTotals(project, settings);
  const lines: string[] = [];

  lines.push(`*PENAWARAN HARGA — ${settings.businessName.toUpperCase()}*`);
  lines.push(`No. Ref: ${project.code} | Tgl: ${project.surveyDate}`);
  lines.push(`Status: ${STATUS_META[project.status].label}`);
  lines.push('');
  lines.push(`Kepada Yth: *${project.clientName}*`);
  if (project.address) lines.push(`Lokasi: ${project.address}`);
  lines.push('');
  lines.push('*RINCIAN PESANAN:*');

  project.windows.forEach((w, idx) => {
    lines.push(
      `${idx + 1}. *${w.roomName}* (${w.widthCm}×${w.heightCm} cm, ${w.qty} unit)`
    );
    lines.push(`   ${w.productNameSnapshot}`);
    if (w.includeSheer && w.sheerProductNameSnapshot) {
      lines.push(`   + Vitrase: ${w.sheerProductNameSnapshot}`);
    }
    lines.push(`   ${w.calc.breakdownText}`);
    lines.push(`   Harga: *${formatRupiah(w.calc.totalSell)}*`);
  });

  lines.push('');
  lines.push(`Subtotal (${totals.totalUnits} unit): ${formatRupiah(totals.subtotalSell)}`);
  if (totals.discountAmount > 0) {
    lines.push(`Diskon: -${formatRupiah(totals.discountAmount)}`);
  }
  if (project.transportFee > 0) {
    lines.push(`Transport/Kirim: ${formatRupiah(project.transportFee)}`);
  }
  if (project.includeTax) {
    lines.push(`PPN (${settings.taxPercent}%): ${formatRupiah(totals.taxAmount)}`);
  }
  lines.push(`*TOTAL AKHIR: ${formatRupiah(totals.grandTotal)}*`);

  if (project.dpPaid > 0) {
    lines.push(`DP Diterima: ${formatRupiah(project.dpPaid)}`);
    lines.push(`*Sisa Pelunasan: ${formatRupiah(totals.balanceDue)}*`);
  }

  lines.push('');
  lines.push('*Ketentuan & Pembayaran:*');
  lines.push(settings.quoteTerms);
  lines.push(`Rekening: ${settings.bankInfo}`);
  if (settings.warrantyNote) lines.push(settings.warrantyNote);
  lines.push('');
  lines.push(`Terima kasih,`);
  lines.push(`${settings.businessName} (${settings.phone})`);

  return lines.join('\n');
}
