import type { PropsWithChildren, CSSProperties } from 'react';
import LiquidGlass from 'liquid-glass-react';

type GlassProps = PropsWithChildren<{ className?: string; style?: CSSProperties; radius?: number; padding?: string }>;
export function Glass({ children, className = '', style, radius = 22, padding = '0' }: GlassProps) {
  return <LiquidGlass className={`liquid-glass ${className}`} cornerRadius={radius} blurAmount={0.08} saturation={125} displacementScale={34} aberrationIntensity={1} elasticity={0.12} padding={padding} style={style}>{children}</LiquidGlass>;
}
