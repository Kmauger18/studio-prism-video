import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

/** Inter variable (100–900), même fichier que celui servi par studio-prism.com. */
export const fontsReady = loadFont({
  family: "Inter",
  url: staticFile("fonts/inter-latin-wght-normal.woff2"),
  weight: "100 900",
  format: "woff2",
});
