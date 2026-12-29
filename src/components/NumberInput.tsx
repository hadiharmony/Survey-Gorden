import { useRef, useState } from 'react';

export interface NumberInputProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    'type' | 'value' | 'onChange' | 'min' | 'max' | 'defaultValue'
  > {
  /** Current numeric value (undefined when unset). */
  value: number | undefined;
  /** Called immediately on valid input, or with undefined when the field is cleared. */
  onValueChange: (next: number | undefined) => void;
  /** Optional minimum enforced only on blur so clearing never snaps back while typing. */
  min?: number;
  /** Optional maximum enforced only on blur. */
  max?: number;
  /** Value committed on blur when the field is left blank (omit to keep undefined). */
  emptyFallback?: number;
  /** Restrict/round committed values to whole integers. */
  integer?: boolean;
  /** When false, a stored value of 0 displays as blank while unfocused (default true). */
  showZero?: boolean;
}

function formatNumericValue(value: number | undefined, showZero: boolean): string {
  if (value === undefined || value === null || Number.isNaN(value)) return '';
  if (!showZero && value === 0) return '';
  return String(value);
}

function parseRawNumber(raw: string): number | undefined {
  const normalized = raw.trim().replace(/,/g, '.');
  if (normalized === '' || normalized === '.' || normalized === '-') return undefined;
  const num = Number(normalized);
  if (!Number.isFinite(num)) return undefined;
  return num;
}

export function NumberInput({
  value,
  onValueChange,
  min,
  max,
  emptyFallback,
  integer = false,
  showZero = true,
  onFocus,
  onBlur,
  inputMode,
  autoComplete = 'off',
  ...rest
}: NumberInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [draftText, setDraftText] = useState('');
  const blurredRef = useRef(false);

  const displayedValue = isFocused ? draftText : formatNumericValue(value, showZero);

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    blurredRef.current = false;
    setIsFocused(true);
    setDraftText(formatNumericValue(value, showZero));
    onFocus?.(e);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    // Allow digits, optional single decimal separator (. or ,), and optional leading minus only if min < 0.
    const allowNegative = min !== undefined && min < 0;
    const pattern = integer
      ? allowNegative
        ? /^-?\d*$/
        : /^\d*$/
      : allowNegative
      ? /^-?\d*[.,]?\d*$/
      : /^\d*[.,]?\d*$/;

    if (!pattern.test(raw)) return;

    setDraftText(raw);
    const parsed = parseRawNumber(raw);
    if (parsed === undefined) {
      onValueChange(undefined);
      return;
    }
    const next = integer ? Math.trunc(parsed) : parsed;
    onValueChange(next);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    blurredRef.current = true;
    const parsed = parseRawNumber(draftText);
    if (parsed === undefined) {
      onValueChange(emptyFallback);
    } else {
      let next = integer ? Math.round(parsed) : parsed;
      if (min !== undefined && next < min) next = min;
      if (max !== undefined && next > max) next = max;
      onValueChange(next);
    }
    setIsFocused(false);
    setDraftText('');
    onBlur?.(e);
  };

  return (
    <input
      {...rest}
      type="text"
      inputMode={inputMode ?? (integer ? 'numeric' : 'decimal')}
      autoComplete={autoComplete}
      value={displayedValue}
      onFocus={handleFocus}
      onChange={handleChange}
      onBlur={handleBlur}
    />
  );
}
