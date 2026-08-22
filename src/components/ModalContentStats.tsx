"use client";

import { useState, useEffect } from "react";
import { getUserData, setUserData } from "@/src/utils/userData";
import Countdown from "@/src/components/Countdown";

interface ModalContentStatsProps {
  onClose: () => void;
  score: number;
  maxScore: number;
  noDuplicates: boolean;
  gridNumber?: number;
  isWon: boolean;
  playerHash: string;
}

export default function ModalContentStats({
  onClose,
  score,
  maxScore,
  noDuplicates,
  gridNumber = 1,
  isWon,
  playerHash,
}: ModalContentStatsProps) {
  const [copied, setCopied] = useState(false);
  const [globalRank, setGlobalRank] = useState<number | null>(null);
  const [isLoadingRank, setIsLoadingRank] = useState(true);

  const [stats, setStats] = useState({
    totalGames: 0,
    averageWin: 0,
    currentStreak: 0,
    bestStreak: 0,
    numberDiamond: 0,
    numberGold: 0,
    numberSilver: 0,
    numberBronze: 0,
  });

  // Calcul du Rang et Pourcentage
  function setRank(score: number, maxScore: number) {
    if (!maxScore || maxScore <= 0) return { scorePercentage: 0, rank: { id: 4, text: "🥉 Bronze" } };
    const scorePercentage = (score * 100) / maxScore;

    if (scorePercentage >= 90) return { scorePercentage, rank: { id: 1, text: "💎 Diamant" } };
    if (scorePercentage >= 75) return { scorePercentage, rank: { id: 2, text: "🥇 Or" } };
    if (scorePercentage >= 55) return { scorePercentage, rank: { id: 3, text: "🥈 Argent" } };

    return { scorePercentage, rank: { id: 4, text: "🥉 Bronze" } };
  }

  const { scorePercentage, rank } = setRank(score, maxScore);
  const isPerfect = scorePercentage >= 100;

  useEffect(() => {
    if (isWon) {
      setIsLoadingRank(true);
      const formatter = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Europe/Paris",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      });
      const parisDateTodayString = formatter.format(new Date());

      const todayGame = {
        date: parisDateTodayString,
        score: scorePercentage,
        rank: rank.id,
      };

      setUserData("motdoku_userdata", todayGame, parisDateTodayString);

      fetch("/api/stats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          playerHash,
          date: parisDateTodayString,
          rankId: rank.id,
          scorePoints: score,
          scorePercentage: scorePercentage.toFixed(1),
          isPerfect: Boolean(isPerfect),
        }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.rank) {
            setGlobalRank(data.rank);
          }
        })
        .catch(console.error)
        .finally(() => {
          setIsLoadingRank(false);
        });
    } else {
      setIsLoadingRank(false);
    }

    const userData = getUserData("motdoku_userdata");

    if (userData && Array.isArray(userData.games)) {
      const games: Array<{ score: number; rank: number }> = userData.games;
      const sum = games.reduce((acc, obj) => acc + (obj.score || 0), 0);
      const average = games.length > 0 ? sum / games.length : 0;

      const ranksCount = games.reduce(
        (acc, game) => {
          if (game.rank === 1) acc.diamondRankedGames++;
          else if (game.rank === 2) acc.goldRankedGames++;
          else if (game.rank === 3) acc.silverRankedGames++;
          else if (game.rank === 4) acc.bronzeRankedGames++;
          return acc;
        },
        { diamondRankedGames: 0, goldRankedGames: 0, silverRankedGames: 0, bronzeRankedGames: 0 }
      );

      setStats({
        totalGames: games.length,
        averageWin: Math.round(average),
        currentStreak: userData.currentStreak || 0,
        bestStreak: userData.bestStreak || 0,
        numberDiamond: ranksCount.diamondRankedGames || 0,
        numberGold: ranksCount.goldRankedGames || 0,
        numberSilver: ranksCount.silverRankedGames || 0,
        numberBronze: ranksCount.bronzeRankedGames || 0,
      });
    }
  }, [isWon, scorePercentage, rank.id, playerHash, score, isPerfect]);

  const handleShare = async () => {
    const rankText = globalRank ? ` (Classement : #${globalRank})` : "";
    const shareText = `🧩 MOTDOKU #${gridNumber}\n\n📊 Score : ${score} / ${maxScore} pts (${scorePercentage.toFixed(0)}%)\nRang : ${rank.text}${rankText}\n\nhttps://motdoku.henri.cool`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "MOTDOKU",
          text: shareText,
        });
        return;
      } catch (err) {
        // Fallback presse-papier si annulation
      }
    }

    await navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="max-h-[85vh] overflow-y-auto pr-1 space-y-5 text-slate-900 scrollbar-thin">
      {/* Badge central du Score */}
      {isWon && (
        <div
          className={`relative overflow-hidden flex flex-col items-center justify-center p-6 rounded-2xl border transition-all duration-300 gap-3 ${
            isPerfect
              ? "bg-gradient-to-b from-amber-50 via-amber-100/50 to-amber-50 border-amber-300 shadow-amber-200/50 shadow-md"
              : "bg-slate-50 border-slate-200 shadow-xs"
          }`}
        >
          <span
            className={`text-xs font-bold uppercase tracking-wider ${
              isPerfect ? "text-amber-800" : "text-slate-500"
            }`}
          >
            {isPerfect ? "🏆 Grille Parfaite !" : "Votre score du jour"}
          </span>

          <div className="flex items-center gap-1.5 my-0.5">
            {String(score)
              .split("")
              .map((digit, idx) => (
                <div
                  key={idx}
                  className={`relative flex h-12 w-10 items-center justify-center rounded-xl font-black text-2xl shadow-md border ${
                    isPerfect
                      ? "bg-amber-950 border-amber-600 text-amber-300 shadow-amber-900/20"
                      : "bg-slate-900 border-slate-700 text-white"
                  }`}
                >
                  {digit}
                </div>
              ))}
            <span
              className={`text-xs font-black px-2 py-1 rounded-lg ml-1 border ${
                isPerfect
                  ? "bg-amber-200/80 border-amber-300 text-amber-900"
                  : "bg-indigo-50 border-indigo-100 text-indigo-600"
              }`}
            >
              PTS
            </span>
          </div>

          {noDuplicates && (
            <div
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border transition-colors ${
                isPerfect
                  ? "bg-amber-200/80 border-amber-400 text-amber-950 shadow-xs"
                  : "bg-emerald-50 border-emerald-200 text-emerald-800 shadow-xs"
              }`}
            >
              <span className="text-sm">✨</span>
              <span>
                Bonus Diversité : <strong className="font-extrabold">+25 pts</strong> (mots tous différents)
              </span>
            </div>
          )}

          <div className="flex items-center justify-center gap-2 pt-1 w-full max-w-xs flex-wrap">
            <div
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold border shadow-xs ${
                isPerfect
                  ? "bg-amber-200/60 border-amber-400 text-amber-900"
                  : "bg-indigo-50 border-indigo-100 text-indigo-700"
              }`}
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              <span>{scorePercentage.toFixed(1)}% du max</span>
            </div>

            <div
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-black border shadow-xs ${
                isPerfect
                  ? "bg-amber-300 border-amber-400 text-amber-950 shadow-amber-200"
                  : "bg-white border-slate-200 text-slate-800"
              }`}
            >
              <span>{rank.text}</span>
            </div>
          </div>

          <div className="w-full max-w-xs bg-slate-200 h-2 rounded-full overflow-hidden mt-1">
            <div
              className={`h-full rounded-full transition-all duration-500 ease-out ${
                isPerfect ? "bg-gradient-to-r from-amber-400 to-amber-600" : "bg-indigo-600"
              }`}
              style={{ width: `${Math.min(scorePercentage, 100)}%` }}
            />
          </div>

          {/* Badge Classement Global avec Loading */}
          <div className="pt-1">
            {isLoadingRank ? (
              <div className="flex items-center gap-2 px-3 py-1 rounded-full text-xs bg-slate-200/80 text-slate-600 animate-pulse border border-slate-300">
                <svg className="w-3.5 h-3.5 animate-spin text-slate-500" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span>Calcul du classement...</span>
              </div>
            ) : globalRank !== null ? (
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-s font-bold bg-indigo-100 text-indigo-900 border border-indigo-200 shadow-xs">
                <span>🏆 Classement du jour :</span>
                <strong className="font-extrabold text-indigo-700">#{globalRank}</strong>
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* Actions & Compte à rebours */}
      <div className="space-y-4">
        {isWon && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 active:bg-slate-100 font-semibold text-sm text-slate-900 transition-colors shadow-sm cursor-pointer"
              onClick={onClose}
            >
              <svg className="w-4 h-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Améliorer
            </button>

            <button
              onClick={handleShare}
              className={`flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl font-semibold text-sm transition-all shadow-md cursor-pointer ${
                copied
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white"
              }`}
            >
              {copied ? (
                <>
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  Copié !
                </>
              ) : (
                <>
                  <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                  Partager
                </>
              )}
            </button>
          </div>
        )}

        {/* Bloc Statistiques */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
          <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-50/80 border border-slate-100">
            <span className="text-xl font-black text-slate-900">{stats.totalGames}</span>
            <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider mt-0.5">
              Partie{stats.totalGames > 1 && "s"}
            </span>
          </div>

          <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-50/80 border border-slate-100">
            <span className="text-xl font-black text-slate-900">{stats.averageWin}%</span>
            <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider mt-0.5">Moyenne</span>
          </div>

          <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-50/80 border border-slate-100">
            <span className="text-xl font-black text-indigo-600">{stats.currentStreak}</span>
            <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider mt-0.5 text-center leading-tight">
              Série actuelle
            </span>
          </div>

          <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-50/80 border border-slate-100">
            <span className="text-xl font-black text-amber-600">{stats.bestStreak}</span>
            <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider mt-0.5 text-center leading-tight">
              Meilleure série
            </span>
          </div>
        </div>

        {/* Distribution des Rangs */}
        <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-100 space-y-2.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-3">
            Distribution des Rangs
          </span>

          {[
            {
              id: 1,
              label: "💎 Diamant",
              count: stats.numberDiamond,
              color: "bg-cyan-500",
              bgColor: "bg-cyan-100/50",
              textColor: "text-cyan-900",
            },
            {
              id: 2,
              label: "🥇 Or",
              count: stats.numberGold,
              color: "bg-amber-500",
              bgColor: "bg-amber-100/50",
              textColor: "text-amber-900",
            },
            {
              id: 3,
              label: "🥈 Argent",
              count: stats.numberSilver,
              color: "bg-slate-400",
              bgColor: "bg-slate-200/60",
              textColor: "text-slate-800",
            },
            {
              id: 4,
              label: "🥉 Bronze",
              count: stats.numberBronze,
              color: "bg-amber-700",
              bgColor: "bg-amber-100/30",
              textColor: "text-amber-950",
            },
          ].map((item) => {
            const percentage = stats.totalGames > 0 ? (item.count / stats.totalGames) * 100 : 0;

            return (
              <div key={item.id} className="flex items-center gap-3 text-xs">
                <span className={`w-24 shrink-0 font-bold px-2 py-1 rounded-md text-center ${item.bgColor} ${item.textColor}`}>
                  {item.label}
                </span>

                <div className="flex-1 bg-slate-200/70 h-3 rounded-full overflow-hidden relative">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ease-out ${item.color}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>

                <span className="w-6 text-right font-black text-slate-700">
                  {item.count}
                </span>
              </div>
            );
          })}
        </div>

        {/* Compte à Rebours */}
        <Countdown />
      </div>
    </div>
  );
}