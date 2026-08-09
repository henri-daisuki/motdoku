export function setUserData(
    localStorageId: string = 'motdoku_userdata',
    averagePercentageWin: number = 0, 
    currentStreak: number = 0,
    bestStreak: number = 0,
    todayGames: Record<string, any> = {},
    parisDateTodayString: string = ''
) {
    const rawData = localStorage.getItem(localStorageId);
    let parsedData = rawData ? JSON.parse(rawData) : null;

    let gameHistory: any[] = Array.isArray(parsedData?.games) ? parsedData.games : [];
    let existingBestStreak = typeof parsedData?.bestStreak === 'number' ? parsedData.bestStreak : 0;

    if (gameHistory.length > 0 && gameHistory.at(-1)?.date === parisDateTodayString) {
        gameHistory.pop();
        currentStreak = parsedData.currentStreak
    } else {
        currentStreak += 1;
    }

    bestStreak = Math.max(currentStreak, existingBestStreak);

    gameHistory.push(todayGames);

    const userData = {
        averagePercentageWin,
        currentStreak,
        bestStreak,
        games: gameHistory,
    };

    localStorage.setItem(localStorageId, JSON.stringify(userData));
}

export function getUserData(localStorageId: string = 'motdoku_userdata') {
    if (typeof window === 'undefined') return null;
    
    const data = localStorage.getItem(localStorageId);
    
    if (!data) return null;
    
    try {
        return JSON.parse(data);
    } catch {
        return null;
    }
}