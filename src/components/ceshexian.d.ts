import type { CSSProperties, ReactElement } from 'react';

export interface SideRaysProps {
  rayColor1?: string;
  rayColor2?: string;
  origin?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'right' | 'left';
  speed?: number;
  intensity?: number;
  spread?: number;
  density?: number;
  followMouse?: boolean;
  blend?: number;
  sharpness?: number;
  tilt?: number;
  falloff?: number;
  glow?: number;
  saturation?: number;
  dust?: number;
  mouseInfluence?: number;
  intro?: boolean;
  lightMode?: boolean;
  opacity?: number;
  className?: string;
  style?: CSSProperties;
}

export default function SideRays(props: SideRaysProps): ReactElement;
