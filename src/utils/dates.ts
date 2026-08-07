export function getParisDateComponents(): { year: number; month: number; day: number; formattedDate: string } {
    const now = new Date();

    const formatter = new Intl.DateTimeFormat("fr-FR", {
      timeZone: "Europe/Paris",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });

    const parts = formatter.formatToParts(now);
    const day = parseInt(parts.find((p) => p.type === "day")?.value || "1", 10);
    const month = parseInt(parts.find((p) => p.type === "month")?.value || "1", 10);
    const year = parseInt(parts.find((p) => p.type === "year")?.value || "2026", 10);

    const formattedDate = formatter.format(now);

    return { year, month, day, formattedDate };
}

export function getGridIndex(startDateStr: string): number {
    const { year, month, day } = getParisDateComponents();

    // Date actuelle à minuit heure Paris (exprimée en Timestamp UTC pour le calcul de différence)
    const currentDateParis = Date.UTC(year, month - 1, day);

    // Date de lancement (ex: "2026-08-07")
    const [startYear, startMonth, startDay] = startDateStr.split("-").map(Number);
    const startDate = Date.UTC(startYear, startMonth - 1, startDay);
    const diffInMs = currentDateParis - startDate;
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    return Math.max(1, diffInDays + 1);
}