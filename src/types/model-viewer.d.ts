import type { DetailedHTMLProps, HTMLAttributes } from "react";

type ModelViewerProps = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
  src?: string;
  alt?: string;
  "camera-orbit"?: string;
  "camera-controls"?: string;
  "disable-zoom"?: string;
  "shadow-intensity"?: string;
  "environment-image"?: string;
  exposure?: string;
  "interaction-prompt"?: string;
  "field-of-view"?: string;
  loading?: "auto" | "lazy" | "eager";
};

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": ModelViewerProps;
    }
  }
}
