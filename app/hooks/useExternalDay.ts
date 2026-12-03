import { useQuery } from 'react-query';

import type { Sermon } from './useFilteredSermons';

import cachedFetch from 'utils/cachedFetch';
import useDay from 'hooks/useDay';

interface ExternalDay {
    sermons?: Sermon[];
    thisDays?: { id: string; title: string; link?: string; image?: string; bodytext: string }[];
}

const fetchExternalDay = async (date: string, verses?: string[]) =>
    cachedFetch<ExternalDay>(
        `https://psmb.ru/?calendarDate=${date}${verses ? `&verses=${JSON.stringify(verses)}` : ''}`
    );

const useExternalDay = (date: string) => {
    const dayQuery = useDay(date);

    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const readings = dayQuery.data?.readings?.Литургия;

    return useQuery(['ext-day', { date }], async () => fetchExternalDay(date, readings), {
        retry: false,
        enabled: dayQuery.isFetched,
    });
};

export default useExternalDay;
