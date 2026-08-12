export function setUserData(
    localStorageId: string = 'motdoku_userdata',
    todayGames: Record<string, any> = {},
    parisDateTodayString: string = ''
) {
    const rawData = localStorage.getItem(localStorageId);
    let parsedData = rawData ? JSON.parse(rawData) : null;
    let currentStreak = parsedData.currentStreak ? parsedData.currentStreak : 0;
    let gameHistory: any[] = Array.isArray(parsedData?.games) ? parsedData.games : [];
    let existingBestStreak = typeof parsedData?.bestStreak === 'number' ? parsedData.bestStreak : 0;

    if (gameHistory.length > 0 && gameHistory.at(-1)?.date === parisDateTodayString) {
        gameHistory.pop();
    } else {
        currentStreak = (parsedData?.currentStreak || 0) + 1;
    }

    const bestStreak = Math.max(currentStreak, existingBestStreak);

    gameHistory.push(todayGames);

    const userData = {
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