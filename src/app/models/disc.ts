export interface Disc {
  id: number;
  manufacturer: string;
  model: string;
  speed: number;
  glide: number;
  turn: number;
  fade: number;
  plastic: string;
  weight?: number;
  stability?: 'understable' | 'stable' | 'overstable';
  discraftStability?: number;
}