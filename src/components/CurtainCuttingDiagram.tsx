import {
  FabricCalculationDetail,
  formatCurtainDimension,
  formatCurtainMeter,
} from '../utils/curtainMeasure';

interface CurtainCuttingDiagramProps {
  label: string;
  detail: FabricCalculationDetail;
}

export function CurtainCuttingDiagram({ label, detail }: CurtainCuttingDiagramProps) {
  if (!detail.valid) return null;

  const isPatterned = detail.patternType === 'bermotif' && detail.patternRepeatCm > 0;
  const maxVisiblePanels = Math.min(detail.jumlahPanel, 6);
  const hasOverflowPanels = detail.jumlahPanel > maxVisiblePanels;
  const displayCutHeight = isPatterned ? detail.adjustedCutHeightCm : detail.tinggiPotongCm;

  const modeBadge =
    detail.mode === 'utuh'
      ? isPatterned && detail.patternMatch === 'railroaded'
        ? 'Kain Utuh · Railroaded'
        : 'Kain Utuh'
      : isPatterned && detail.patternMatch === 'half-drop'
      ? 'Panel · Half-Drop'
      : isPatterned && detail.patternMatch === 'straight'
      ? 'Panel · Straight'
      : 'Metode Panel';

  return (
    <div className="rounded-lg border border-[#E2E5EC] bg-[#FAFBFC] p-3 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-[#525B6B]">
          Diagram Potong · {label}
        </span>
        <span
          className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-semibold border ${
            detail.mode === 'utuh'
              ? 'bg-[#1E5C53]/[0.08] text-[#1E5C53] border-[#1E5C53]/20'
              : 'bg-amber-50 text-amber-800 border-amber-200'
          }`}
        >
          {modeBadge}
        </span>
      </div>

      {detail.mode === 'utuh' ? (
        <div className="w-full">
          {(() => {
            const areaLeft = 58;
            const maxW = 286;
            const areaTop = 24;
            const maxH = 82;
            const realW = Math.max(1, detail.meterPerUnit * 100);
            const realH = Math.max(1, detail.lebarKainCm);
            const scale = Math.min(maxW / realW, maxH / realH);
            const drawW = Math.max(36, realW * scale);
            const drawH = Math.max(24, realH * scale);
            const boxX = areaLeft + (maxW - drawW) / 2;
            const boxY = areaTop + (maxH - drawH) / 2;
            const usedRatio = Math.min(1, detail.tinggiPotongCm / realH);
            const usedH = Math.max(14, drawH * usedRatio);
            const rx = Math.min(5, drawW / 6, drawH / 6);
            const ah = 3.2;
            const axisLeftX = boxX - 9;
            const axisTopY = boxY - 7;
            const guideCount =
              isPatterned && detail.repeatCount > 1
                ? Math.min(detail.repeatCount - 1, 8)
                : 0;

            return (
              <svg
                viewBox="0 0 360 138"
                className="w-full h-auto max-h-[155px]"
                role="img"
                aria-label={`Diagram potong kain utuh ${formatCurtainMeter(detail.meterPerUnit)} m × lebar ${formatCurtainDimension(detail.lebarKainCm)} cm`}
              >
                {/* Left Vertical Axis: W (Lebar Kain) */}
                <g>
                  <line
                    x1={axisLeftX}
                    y1={boxY}
                    x2={axisLeftX}
                    y2={boxY + drawH}
                    stroke="#1E5C53"
                    strokeWidth="1.2"
                  />
                  <polyline
                    points={`${axisLeftX - 2.6},${boxY + ah} ${axisLeftX},${boxY} ${axisLeftX + 2.6},${boxY + ah}`}
                    fill="none"
                    stroke="#1E5C53"
                    strokeWidth="1.2"
                  />
                  <polyline
                    points={`${axisLeftX - 2.6},${boxY + drawH - ah} ${axisLeftX},${boxY + drawH} ${axisLeftX + 2.6},${boxY + drawH - ah}`}
                    fill="none"
                    stroke="#1E5C53"
                    strokeWidth="1.2"
                  />
                  <text
                    x={axisLeftX - 5}
                    y={boxY + drawH / 2 - 2}
                    textAnchor="end"
                    fill="#1E5C53"
                    fontSize="8.5"
                    fontFamily="ui-monospace, monospace"
                    fontWeight="700"
                  >
                    W
                  </text>
                  <text
                    x={axisLeftX - 5}
                    y={boxY + drawH / 2 + 8}
                    textAnchor="end"
                    fill="#525B6B"
                    fontSize="7.5"
                    fontFamily="ui-monospace, monospace"
                  >
                    {formatCurtainDimension(detail.lebarKainCm)}
                  </text>
                </g>

                {/* Top Horizontal Axis */}
                <g>
                  <line
                    x1={boxX}
                    y1={axisTopY}
                    x2={boxX + drawW}
                    y2={axisTopY}
                    stroke="#B8860B"
                    strokeWidth="1"
                  />
                  <polyline
                    points={`${boxX + ah},${axisTopY - 2.4} ${boxX},${axisTopY} ${boxX + ah},${axisTopY + 2.4}`}
                    fill="none"
                    stroke="#B8860B"
                    strokeWidth="1"
                  />
                  <polyline
                    points={`${boxX + drawW - ah},${axisTopY - 2.4} ${boxX + drawW},${axisTopY} ${boxX + drawW - ah},${axisTopY + 2.4}`}
                    fill="none"
                    stroke="#B8860B"
                    strokeWidth="1"
                  />
                  <text
                    x={boxX + drawW / 2}
                    y={axisTopY - 4}
                    textAnchor="middle"
                    fill="#855F08"
                    fontSize="8.2"
                    fontWeight="600"
                  >
                    {drawW >= 150
                      ? `Arah gulungan · potong ${formatCurtainMeter(detail.meterPerUnit)} m`
                      : `${formatCurtainMeter(detail.meterPerUnit)} m`}
                  </text>
                </g>

                {/* Roll height background */}
                <rect
                  x={boxX}
                  y={boxY}
                  width={drawW}
                  height={drawH}
                  rx={rx}
                  fill="#FFFFFF"
                  stroke="#CBD2DC"
                  strokeWidth="1"
                  strokeDasharray="4 3"
                />

                {/* Used cut strip */}
                <rect
                  x={boxX}
                  y={boxY}
                  width={drawW}
                  height={usedH}
                  rx={rx}
                  fill="#1E5C53"
                  fillOpacity="0.12"
                  stroke="#1E5C53"
                  strokeWidth="1.2"
                />

                {guideCount > 0 &&
                  Array.from({ length: guideCount }).map((_, idx) => {
                    const gx = boxX + ((idx + 1) / (guideCount + 1)) * drawW;
                    return (
                      <line
                        key={idx}
                        x1={gx}
                        y1={boxY + 1}
                        x2={gx}
                        y2={boxY + usedH - 1}
                        stroke="#B8860B"
                        strokeWidth="0.9"
                        strokeDasharray="2.5 2.5"
                      />
                    );
                  })}

                {drawW >= 120 && usedH >= 18 ? (
                  <text
                    x={boxX + drawW / 2}
                    y={boxY + usedH / 2 + 3.5}
                    textAnchor="middle"
                    fill="#1E5C53"
                    fontSize="9"
                    fontFamily="ui-monospace, monospace"
                    fontWeight="600"
                  >
                    {formatCurtainMeter(detail.meterPerUnit)} m × {formatCurtainDimension(detail.tinggiPotongCm)} cm
                  </text>
                ) : (
                  <text
                    x={boxX + drawW / 2}
                    y={boxY + usedH / 2 + 3}
                    textAnchor="middle"
                    fill="#1E5C53"
                    fontSize="8.2"
                    fontFamily="ui-monospace, monospace"
                    fontWeight="600"
                  >
                    {formatCurtainDimension(detail.tinggiPotongCm)} cm
                  </text>
                )}

                <text x="180" y="121" textAnchor="middle" fill="#525B6B" fontSize="8.5">
                  {isPatterned
                    ? `${detail.repeatCount} repeat × ${formatCurtainDimension(detail.patternRepeatCm)} cm = ${formatCurtainMeter(detail.meterPerUnit)} m · W vertikal ${formatCurtainDimension(detail.lebarKainCm)} cm`
                    : `Potong ${formatCurtainMeter(detail.meterPerUnit)} m × ${formatCurtainDimension(detail.tinggiPotongCm)} cm · Sisa bawah untuk kelim/pemberat`}
                </text>
                <text x="180" y="133" textAnchor="middle" fill="#8A94A6" fontSize="7.6">
                  Digambar sesuai perbandingan skala asli (W berdiri vertikal)
                </text>
              </svg>
            );
          })()}
        </div>
      ) : (
        <div className="w-full">
          {(() => {
            const areaLeft = 56;
            const maxW = 290;
            const areaTop = 26;
            const maxH = 92;
            const slotCount = hasOverflowPanels ? maxVisiblePanels + 1 : maxVisiblePanels;
            const gapPx = slotCount >= 6 ? 5 : 6;
            const availW = Math.max(40, maxW - gapPx * (slotCount - 1));
            const realW = Math.max(1, detail.lebarKainCm);
            const realH = Math.max(1, displayCutHeight);
            const scale = Math.min(availW / (slotCount * realW), maxH / realH);
            const panelW = realW * scale;
            const panelH = realH * scale;
            const totalDrawW = slotCount * panelW + gapPx * (slotCount - 1);
            const startX = areaLeft + (maxW - totalDrawW) / 2;
            const startY = areaTop + (maxH - panelH) / 2;
            const rx = Math.min(5, panelW / 5, panelH / 5);
            const ah = Math.min(3.5, panelW / 4, panelH / 4);
            const axisLeftX = startX - 9;
            const axisTopY = startY - 7;
            const remRightW = totalDrawW - panelW - gapPx;
            const repeatLines =
              isPatterned && detail.repeatCount > 1
                ? Math.min(detail.repeatCount - 1, 5)
                : 0;

            return (
              <svg
                viewBox="0 0 360 154"
                className="w-full h-auto max-h-[168px]"
                role="img"
                aria-label={`Diagram ${detail.jumlahPanel} panel vertikal selebar ${formatCurtainDimension(detail.lebarKainCm)} cm`}
              >
                {/* Left Vertical Axis: tinggi potong */}
                <g>
                  <line
                    x1={axisLeftX}
                    y1={startY}
                    x2={axisLeftX}
                    y2={startY + panelH}
                    stroke="#B8860B"
                    strokeWidth="1.2"
                  />
                  <polyline
                    points={`${axisLeftX - 2.6},${startY + ah} ${axisLeftX},${startY} ${axisLeftX + 2.6},${startY + ah}`}
                    fill="none"
                    stroke="#B8860B"
                    strokeWidth="1.2"
                  />
                  <polyline
                    points={`${axisLeftX - 2.6},${startY + panelH - ah} ${axisLeftX},${startY + panelH} ${axisLeftX + 2.6},${startY + panelH - ah}`}
                    fill="none"
                    stroke="#B8860B"
                    strokeWidth="1.2"
                  />
                  <text
                    x={axisLeftX - 5}
                    y={startY + panelH / 2 - 2}
                    textAnchor="end"
                    fill="#855F08"
                    fontSize="7.5"
                    fontFamily="ui-monospace, monospace"
                    fontWeight="700"
                  >
                    {isPatterned ? `${detail.repeatCount}r` : 'T+A'}
                  </text>
                  <text
                    x={axisLeftX - 5}
                    y={startY + panelH / 2 + 8}
                    textAnchor="end"
                    fill="#525B6B"
                    fontSize="7.5"
                    fontFamily="ui-monospace, monospace"
                  >
                    {formatCurtainDimension(displayCutHeight)}
                  </text>
                </g>

                {/* Top Axis over P1 showing W */}
                <g>
                  <line
                    x1={startX}
                    y1={axisTopY}
                    x2={startX + panelW}
                    y2={axisTopY}
                    stroke="#1E5C53"
                    strokeWidth="1.1"
                  />
                  <polyline
                    points={`${startX + ah},${axisTopY - 2.4} ${startX},${axisTopY} ${startX + ah},${axisTopY + 2.4}`}
                    fill="none"
                    stroke="#1E5C53"
                    strokeWidth="1.1"
                  />
                  <polyline
                    points={`${startX + panelW - ah},${axisTopY - 2.4} ${startX + panelW},${axisTopY} ${startX + panelW - ah},${axisTopY + 2.4}`}
                    fill="none"
                    stroke="#1E5C53"
                    strokeWidth="1.1"
                  />
                  <text
                    x={startX + panelW / 2}
                    y={axisTopY - 4}
                    textAnchor="middle"
                    fill="#1E5C53"
                    fontSize={panelW >= 34 ? '8' : '7.2'}
                    fontFamily="ui-monospace, monospace"
                    fontWeight="700"
                  >
                    {panelW >= 34
                      ? `W ${formatCurtainDimension(detail.lebarKainCm)}`
                      : formatCurtainDimension(detail.lebarKainCm)}
                  </text>
                </g>

                {slotCount > 1 && remRightW >= 80 && (
                  <text
                    x={startX + totalDrawW}
                    y={axisTopY - 4}
                    textAnchor="end"
                    fill="#525B6B"
                    fontSize="7.8"
                  >
                    {remRightW >= 160 ? 'Dijahit menyambung ke samping →' : 'Menyambung →'}
                  </text>
                )}

                {Array.from({ length: maxVisiblePanels }).map((_, idx) => {
                  const x = startX + idx * (panelW + gapPx);
                  const isStaggered =
                    isPatterned && detail.patternMatch === 'half-drop' && idx % 2 === 1;
                  const showFullLabel = panelW >= 34 && panelH >= 42;
                  const showShortLabel = !showFullLabel && panelW >= 19 && panelH >= 18;
                  return (
                    <g key={idx}>
                      <rect
                        x={x}
                        y={startY}
                        width={panelW}
                        height={panelH}
                        rx={rx}
                        fill={isStaggered ? '#FEF3C7' : '#1E5C53'}
                        fillOpacity={isStaggered ? '0.8' : '0.12'}
                        stroke={isStaggered ? '#B8860B' : '#1E5C53'}
                        strokeWidth="1.2"
                      />
                      {repeatLines > 0 &&
                        Array.from({ length: repeatLines }).map((__, rIdx) => {
                          const shift = isStaggered ? 0.5 : 0;
                          const frac = (rIdx + 1 - shift) / (repeatLines + 1);
                          const ly = startY + Math.max(0.08, Math.min(0.92, frac)) * panelH;
                          return (
                            <line
                              key={rIdx}
                              x1={x + 1.5}
                              y1={ly}
                              x2={x + panelW - 1.5}
                              y2={ly}
                              stroke="#B8860B"
                              strokeWidth="0.85"
                              strokeDasharray="2.5 2"
                              strokeOpacity="0.85"
                            />
                          );
                        })}
                      {showFullLabel && (
                        <>
                          <text
                            x={x + panelW / 2}
                            y={startY + panelH / 2 - 2}
                            textAnchor="middle"
                            fill="#1E5C53"
                            fontSize="9.5"
                            fontFamily="ui-monospace, monospace"
                            fontWeight="600"
                          >
                            P{idx + 1}
                          </text>
                          <text
                            x={x + panelW / 2}
                            y={startY + panelH / 2 + 9}
                            textAnchor="middle"
                            fill="#525B6B"
                            fontSize="7.5"
                            fontFamily="ui-monospace, monospace"
                          >
                            {formatCurtainDimension(displayCutHeight)}
                          </text>
                        </>
                      )}
                      {showShortLabel && (
                        <text
                          x={x + panelW / 2}
                          y={startY + panelH / 2 + 3}
                          textAnchor="middle"
                          fill="#1E5C53"
                          fontSize={panelW >= 26 ? '8.5' : '7.2'}
                          fontFamily="ui-monospace, monospace"
                          fontWeight="600"
                        >
                          P{idx + 1}
                        </text>
                      )}
                    </g>
                  );
                })}

                {hasOverflowPanels && (
                  <g>
                    <rect
                      x={startX + maxVisiblePanels * (panelW + gapPx)}
                      y={startY}
                      width={panelW}
                      height={panelH}
                      rx={rx}
                      fill="#FEF3C7"
                      stroke="#B8860B"
                      strokeWidth="1.2"
                      strokeDasharray="3 2"
                    />
                    <text
                      x={startX + maxVisiblePanels * (panelW + gapPx) + panelW / 2}
                      y={startY + panelH / 2 + 3.5}
                      textAnchor="middle"
                      fill="#855F08"
                      fontSize={panelW >= 28 ? '9.5' : '7.8'}
                      fontFamily="ui-monospace, monospace"
                      fontWeight="600"
                    >
                      +{detail.jumlahPanel - maxVisiblePanels}
                    </text>
                  </g>
                )}

                <text x="180" y="135" textAnchor="middle" fill="#525B6B" fontSize="8.6">
                  {detail.jumlahPanel} panel × {formatCurtainMeter(displayCutHeight / 100)} m ={' '}
                  {formatCurtainMeter(detail.meterPerUnit)} m/unit
                  {isPatterned
                    ? ` (${detail.repeatCount} repeat)`
                    : detail.isExactEdgePanel
                    ? ' · aman pinggiran kain'
                    : ''}
                </text>
                <text x="180" y="147" textAnchor="middle" fill="#8A94A6" fontSize="7.6">
                  Skala proporsional · Tiap panel lebar W ({formatCurtainDimension(detail.lebarKainCm)} cm) dipotong vertikal
                </text>
              </svg>
            );
          })()}
        </div>
      )}

      {(detail.forcedPanelByPattern ||
        (isPatterned && detail.wasteMeterPerUnit > 0.001)) && (
        <p className="text-[11px] text-[#525B6B] leading-relaxed border-t border-[#E2E5EC] pt-2">
          {detail.forcedPanelByPattern && (
            <>Dipotong vertikal agar arah motif tetap tegak. </>
          )}
          {isPatterned && detail.wasteMeterPerUnit > 0.001 && (
            <>
              Selisih sambung motif{' '}
              <span className="font-mono font-semibold text-amber-800 tabular-nums">
                +{formatCurtainMeter(detail.wasteMeterPerUnit)} m/unit
              </span>
              {detail.patternMatch === 'half-drop'
                ? ' (termasuk +1 repeat pengaman half-drop).'
                : ' dibanding potong polos.'}
            </>
          )}
        </p>
      )}
    </div>
  );
}
