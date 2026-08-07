import { useState, useEffect } from "react";

interface CountdownResult {
  hours: string;
  minutes: string;
  seconds: string;
  formatted: string;
}

export function useCountdownToNextParisMidnight(): CountdownResult {
  const [timeLeft, setTimeLeft] = useState<CountdownResult>({
    hours: "00",
    minutes: "00",
    seconds: "00",
    formatted: "00:00:00",
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();

      // 1. Obtenir l'heure courante à Paris sous forme de chaîne isolée
      const parisTimeString = now.toLocaleString("en-US", {
        timeZone: "Europe/Paris",
      });
      const parisDate = new Date(parisTimeString);

      // 2. Définir le prochain minuit à Paris (Demain 00:00:00)
      const nextMidnightParis = new Date(parisDate);
      nextMidnightParis.setDate(nextMidnightParis.getDate() + 1);
      nextMidnightParis.setHours(0, 0, 0, 0);

      // 3. Calculer la différence en ms
      const diffInMs = nextMidnightParis.getTime() - parisDate.getTime();

      if (diffInMs <= 0) {
        return { hours: "00", minutes: "00", seconds: "00", formatted: "00:00:00" };
      }

      // 4. Conversion en H : M : S
      const h = Math.floor(diffInMs / (1000 * 60 * 60));
      const m = Math.floor((diffInMs % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diffInMs % (1000 * 60)) / 1000);

      const hoursStr = String(h).padStart(2, "0");
      const minutesStr = String(m).padStart(2, "0");
      const secondsStr = String(s).padStart(2, "0");

      return {
        hours: hoursStr,
        minutes: minutesStr,
        seconds: secondsStr,
        formatted: `${hoursStr}:${minutesStr}:${secondsStr}`,
      };
    };

    // Mise à jour immédiate puis intervalle d'1 seconde
    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return timeLeft;
}