import { useState } from 'react';
import { CatalogItem } from '../types/gorden';

interface CatalogSwatchProps {
  item: CatalogItem;
  className?: string;
}

export function CatalogSwatch({ item, className = 'w-full h-36' }: CatalogSwatchProps) {
  const [imgError, setImgError] = useState(false);

  const showImage = Boolean(item.imageUrl) && !imgError;

  let textureClass = 'fabric-weave';
  if (item.category === 'vitrase') textureClass = 'fabric-sheer';
  else if (item.category === 'zebra') textureClass = 'fabric-zebra';
  else if (item.category === 'wooden' || item.category === 'venetian') textureClass = 'fabric-slats';
  else if (item.category === 'vertical') textureClass = 'fabric-vertical';

  if (showImage) {
    return (
      <div className={`relative overflow-hidden bg-[#EEF0F4] ${className}`}>
        <img
          src={item.imageUrl}
          alt={item.name}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${textureClass} ${className}`}
      style={{
        backgroundColor: item.colorHex,
      }}
      role="img"
      aria-label={`Tekstur ${item.name}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-black/20" />
      <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-[11px] font-mono text-white/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]">
        <span>{item.code}</span>
        <span>{item.opacityLevel}</span>
      </div>
    </div>
  );
}
