import type { JSX } from "react";
import type { ShareImageAssets } from "../share-image-assets";
import { TapisOrange } from "./tapis-orange";

export type ShareImagePrototype = {
  id: string;
  letter: string;
  name: string;
  family: "photo" | "mascotte";
  pitch: string;
  render: (assets: ShareImageAssets) => JSX.Element;
};

export const SHARE_IMAGE_PROTOTYPES: ShareImagePrototype[] = [
  {
    id: "tapis-orange",
    letter: "A",
    name: "Tapis orange",
    family: "mascotte",
    pitch: "Le héros de la page en une image : fond crème, gros titre, la mascotte déroule le tapis en bas du cadre.",
    render: TapisOrange,
  },
];
