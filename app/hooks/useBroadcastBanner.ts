import { useEffect, useState } from 'react';
import { useQuery } from 'convex/react';

import { api } from '../../convex/_generated/api';

import { getBroadcastBanner } from 'domain/broadcastBanner';
import { formatDateKey } from 'utils/formatDateKey';

export default function useBroadcastBanner(date: string) {
    const [now, setNow] = useState(Date.now);

    const today = formatDateKey(new Date(now));
    const dayStart = new Date(`${date}T00:00:00`);
    const dayEnd = new Date(dayStart);
    dayEnd.setDate(dayEnd.getDate() + 1);
    const todayStart = new Date(`${today}T00:00:00`);
    const todayEnd = new Date(todayStart);
    todayEnd.setDate(todayEnd.getDate() + 1);
    const occurrences = useQuery(
        api.broadcasts.bannerCandidates,
        !Number.isFinite(dayStart.getTime())
            ? 'skip'
            : {
                  dayStart: dayStart.getTime(),
                  dayEnd: dayEnd.getTime(),
                  todayStart: todayStart.getTime(),
                  todayEnd: todayEnd.getTime(),
              }
    );

    // Unrelated dates remain empty while the schedule is loading.
    const banner = getBroadcastBanner(occurrences ?? [], date, now);
    const countdownStartAt = banner?.state === 'countdown' && banner.occurrence ? banner.occurrence.startAt : null;
    useEffect(() => {
        let timer: number;
        const scheduleNext = (current: number) => {
            window.clearTimeout(timer);
            const nextMinuteDelay = 60000 - (current % 60000);
            const startDelay = countdownStartAt !== null ? Math.max(10, countdownStartAt - current) : Infinity;
            timer = window.setTimeout(tick, Math.min(nextMinuteDelay, startDelay));
        };
        const tick = () => {
            const current = Date.now();
            setNow(current);
            scheduleNext(current);
        };
        const onVisibilityChange = () => {
            if (document.visibilityState === 'visible') tick();
        };
        scheduleNext(Date.now());
        window.addEventListener('focus', tick);
        document.addEventListener('visibilitychange', onVisibilityChange);
        return () => {
            window.clearTimeout(timer);
            window.removeEventListener('focus', tick);
            document.removeEventListener('visibilitychange', onVisibilityChange);
        };
    }, [countdownStartAt]);

    return { banner, now };
}
