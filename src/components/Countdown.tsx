import { useCountdownToNextParisMidnight } from "@/src/utils/nextGridCountdown";

export default function Countdown() {
    const { formatted } = useCountdownToNextParisMidnight();

    return (
        <div className="flex items-center justify-center gap-2 rounded-xl bg-indigo-50/80 border border-indigo-100 p-3 text-xs font-medium text-indigo-900">
          <svg className="w-4 h-4 text-indigo-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>
            Prochaine grille dans :{" "}
            <span className="font-bold font-mono text-sm text-indigo-600 tracking-wider">
              {formatted}
            </span>
          </span>
        </div>
    )
}