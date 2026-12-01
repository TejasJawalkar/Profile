interface Experience {
  duration: string;
  isInternshipt: number;
}

interface ExperienceResult {
  years: number;
  months: number;
  totalMonths: number;
  formatted: string;
}

const monthMap: Record<string, number> = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11,
};

export const calculateExperience = (
  experience: Experience[],
): ExperienceResult => {
  const currentDate = new Date();

  // Store unique employment months
  const employmentMonths = new Set<string>();

  experience.forEach(({ duration, isInternshipt }) => {
    // Exclude internships
    if (isInternshipt === 1) return;

    const [start, end] = duration.split(" - ");

    if (!start || !end) return;

    const [startMonth, startYear] = start.trim().split(" ");
    const startMonthIndex = monthMap[startMonth];

    if (
      startMonthIndex === undefined ||
      !startYear ||
      !Number.isInteger(Number(startYear))
    )
      return;

    const startDate = new Date(Number(startYear), startMonthIndex);

    let endDate: Date;

    if (end.trim() === "Present") {
      endDate = new Date(currentDate.getFullYear(), currentDate.getMonth());
    } else {
      const [endMonth, endYear] = end.trim().split(" ");
      const endMonthIndex = monthMap[endMonth];

      if (
        endMonthIndex === undefined ||
        !endYear ||
        !Number.isInteger(Number(endYear))
      )
        return;

      endDate = new Date(Number(endYear), endMonthIndex);
    }

    // Ignore invalid employment periods
    if (endDate < startDate) return;

    // Add each employment month individually
    const date = new Date(startDate);

    while (date <= endDate) {
      const monthKey = `${date.getFullYear()}-${date.getMonth()}`;

      // Set prevents duplicate months
      employmentMonths.add(monthKey);

      date.setMonth(date.getMonth() + 1);
    }
  });

  // Total unique employment months
  const totalMonths = employmentMonths.size;

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const formatted = [
    years > 0 ? `${years} Year${years > 1 ? "s" : ""}` : "",
    months > 0 ? `${months} Month${months > 1 ? "s" : ""}` : "",
  ]
    .filter(Boolean)
    .join(" ");

  return {
    years,
    months,
    totalMonths,
    formatted,
  };
};
