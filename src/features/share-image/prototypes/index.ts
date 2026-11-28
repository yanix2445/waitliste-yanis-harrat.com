import type { JSX } from "react";
import type { ShareImageAssets } from "../share-image-assets";
import { AfficheOrange } from "./affiche-orange";
import { PorteEntrouverte } from "./porte-entrouverte";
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
  {
    id: "porte-entrouverte",
    letter: "B",
    name: "Porte entrouverte",
    family: "mascotte",
    pitch: "La nuit, une porte qui laisse filer la lumière. Sombre et chaud, il se détache dans un fil clair.",
    render: PorteEntrouverte,
  },
  {
    id: "affiche-orange",
    letter: "C",
    name: "Affiche",
    family: "mascotte",
    pitch: "Un aplat orange façon affiche, la mascotte brandit l'unique e-mail, ton visage signe en bas.",
    render: AfficheOrange,
  },
];
