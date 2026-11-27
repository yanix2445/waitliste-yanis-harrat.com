import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Liste d'invités · Portfolio v2 de Yanis HARRAT",
    short_name: "Yanis v2",
    description:
      "Liste d'invités pour l'ouverture de la v2 du portfolio de Yanis HARRAT, technicien systèmes et réseaux à Paris.",
    start_url: "/",
    lang: "fr",
    display: "standalone",
    background_color: "#fbf5ec",
    theme_color: "#e66a2c",
    icons: [
      {
        src: "/icon.png",
        sizes: "any",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
