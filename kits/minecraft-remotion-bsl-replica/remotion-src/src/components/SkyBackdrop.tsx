import React from "react";
import { AbsoluteFill } from "remotion";

export const SkyBackdrop: React.FC<{ skyMode: string }> = ({ skyMode }) => {
  let background = "linear-gradient(180deg, #3B5A8A 0%, #4E76AD 70%, #5B83B8 100%)";

  switch (skyMode) {
    case "night_moon":
      // Exact Hex measured from 01_moon_silhouette.png
      background = "linear-gradient(180deg, #5578B5 0%, #5E88C5 52%, #5F8BC8 100%)";
      break;
    case "night_blue":
      background = "linear-gradient(180deg, #365381 0%, #456C9E 65%, #5A82B5 100%)";
      break;
    case "interior_warm":
      background = "#4A280A";
      break;
    case "sunset_purple":
      background = "linear-gradient(180deg, #5A3584 0%, #9E62B5 58%, #E092A4 100%)";
      break;
    case "sunset_silhouette":
      // Exact Hex measured from 08_sunset_silhouette.png
      background = "linear-gradient(180deg, #8F52A8 0%, #AC6BC1 48%, #E49A78 100%)";
      break;
    case "sunset_clouds":
      background = "linear-gradient(180deg, #542F6E 0%, #9E598C 54%, #E89D88 100%)";
      break;
    case "sunrise_gold":
      // Exact Hex measured from 09_sunrise_finale.png
      background = "linear-gradient(180deg, #4B285C 0%, #7A3661 48%, #DA8A5A 84%, #EBA37B 100%)";
      break;
    case "pure_black":
      background = "#000000";
      break;
  }

  return <AbsoluteFill style={{ background }} />;
};
