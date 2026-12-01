export const ASSETS = {
  leaves: "/assets/leaves.glb",
  cherry: "/assets/cherry.glb",
  blueberry: "/assets/blueberry.glb",
  can: "/assets/can-cherry.glb",
  canCherry: "/assets/can-cherry.png",
  canLime: "/assets/can-lime.png",
  texCherry: "/assets/tex-cherry.jpg",
  texLime: "/assets/tex-lime.jpg",
  bubble: "/assets/bubble.png",
} as const;

export type Flavor = "lime" | "cherry";

export const FLAVOR_EVENT = "bulla:flavor";
