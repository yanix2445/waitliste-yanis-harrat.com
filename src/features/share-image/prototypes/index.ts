import type { JSX } from "react";
import type { ShareImageAssets } from "../share-image-assets";
import { AfficheOrange } from "./affiche-orange";
import { Couverture } from "./couverture";
import { Paris } from "./paris";
import { PlanCine } from "./plan-cine";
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
    id: "plan-cine",
    letter: "D",
    name: "Plan ciné",
    family: "photo",
    pitch:
      "Ton portrait au bokeh doré sort de la nuit à droite, le titre crème à gauche. Texte : l'annonce, à la première personne (« Mon nouveau portfolio se prépare. »).",
    render: PlanCine,
  },
  {
    id: "couverture",
    letter: "E",
    name: "Couverture",
    family: "photo",
    pitch:
      "Une couverture de magazine : aplat orange, « v2 » géant derrière toi détouré. Texte : une question au lecteur (« Vous êtes sur la liste ? »).",
    render: Couverture,
  },
  {
    id: "paris",
    letter: "F",
    name: "Paris",
    family: "photo",
    pitch:
      "Mise en page éditoriale : ta photo de rue à Paris, un talon orange, le titre sur fond crème. Texte : pour les recruteurs (v1 en ligne, alternance dès septembre 2027).",
    render: Paris,
  },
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
