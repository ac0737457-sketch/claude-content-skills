import React from "react";
import { Composition } from "remotion";
import { AmulDoodhShort } from "./AmulDoodhShort";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="AmulDoodhShort"
      component={AmulDoodhShort}
      durationInFrames={900}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
