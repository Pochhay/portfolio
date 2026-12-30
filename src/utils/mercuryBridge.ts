/**
 * Shared 60fps mutable bridge linking the Hero 3D liquid-chrome sculpture
 * and the small mercury cursor with zero React re-renders.
 */
export interface MercuryBridgeState {
  visible: boolean;
  /** Live viewport pixel center and semi-axes of the big sculpture silhouette */
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  /** 0 = fully separated, 1 = completely absorbed inside the big sculpture */
  mergeFactor: number;
  /** 0..1 proximity pull while approaching or exiting the sculpture boundary */
  nearFactor: number;
  /** Normalized cursor position (-1..1) relative to sculpture center (Y up) */
  pointerNdcX: number;
  pointerNdcY: number;
  /** 0..1 splash ripple impulse triggered on enter or exit */
  entryPulse: number;
}

export const mercuryBridge: MercuryBridgeState = {
  visible: false,
  cx: 0,
  cy: 0,
  rx: 140,
  ry: 190,
  mergeFactor: 0,
  nearFactor: 0,
  pointerNdcX: 0,
  pointerNdcY: 0,
  entryPulse: 0,
};
