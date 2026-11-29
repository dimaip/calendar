import { useEffect, useState } from 'react';

import { formatDateKey, getMsUntilNextLocalMidnight } from 'utils/formatDateKey';

export default function useTodayDateKey(enabled = true): string {
    const [today, setToday] = useState(() => formatDateKey(new Date()));

    useEffect(() => {
        if (!enabled) {
            return undefined;
        }

        let timer: number;
        const syncToday = () => {
            window.clearTimeout(timer);
            const now = new Date();
            setToday(formatDateKey(now));
            timer = window.setTimeout(syncToday, getMsUntilNextLocalMidnight(now));
        };
        const onVisibilityChange = () => {
            if (document.visibilityState === 'visible') {
                syncToday();
            }
        };

        syncToday();
        window.addEventListener('focus', syncToday);
        window.addEventListener('pageshow', syncToday);
        document.addEventListener('visibilitychange', onVisibilityChange);

        return () => {
            window.clearTimeout(timer);
            window.removeEventListener('focus', syncToday);
            window.removeEventListener('pageshow', syncToday);
            document.removeEventListener('visibilitychange', onVisibilityChange);
        };
    }, [enabled]);

    return today;
}
