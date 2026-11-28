import type { JSX } from "react";
import type { ShareImageAssets } from "../share-image-assets";

export type ShareImagePrototype = {
  id: string;
  letter: string;
  name: string;
  family: "photo" | "mascotte";
  pitch: string;
  render: (assets: ShareImageAssets) => JSX.Element;
};

export const SHARE_IMAGE_PROTOTYPES: ShareImagePrototype[] = [];
