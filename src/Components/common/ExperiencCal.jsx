import { useMemo } from "react";
import experiences from "../json/Experience";
import { calculateExperience } from "../utils/experienceCalculator";

export const ExperiencCal = () => {
  const totalExperience = useMemo(() => calculateExperience(experiences), []);

  return <>{totalExperience.formatted}</>;
};
