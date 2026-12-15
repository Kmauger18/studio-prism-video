import React from "react";
import { Composition, Folder, Still } from "remotion";
import { StudioPrismBtpFilm } from "./compositions/StudioPrismBtpFilm";
import { PrismLogoReveal } from "./components/PrismLogoReveal";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./theme/prismTheme";
import "./theme/fonts";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="StudioPrismBtpFilm" component={StudioPrismBtpFilm} durationInFrames={TOTAL_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Folder name="Composants">
      <Composition id="PrismLogoReveal" component={PrismLogoReveal} durationInFrames={150} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ showProducts: true }} />
      <Still id="PrismLogoRevealDark" component={() => <PrismLogoReveal dark delay={-200} />} width={WIDTH} height={HEIGHT} />
    </Folder>
  </>
);
