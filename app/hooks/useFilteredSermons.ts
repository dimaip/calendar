import { useInfiniteQuery } from 'react-query';

import cachedFetch from 'utils/cachedFetch';

export interface Sermon {
    id: string;
    title: string;
    authorName: string;
    authorId: string;
    teaser: string;
    bodytext: string;
    date?: string;
    videoUrl?: string | null;
}

const useFilteredSermons = (
    authorId: string | undefined,
    themeId: string | undefined,
    limit: number,
    withVideo: boolean
) =>
    useInfiniteQuery(
        ['filtered-sermons', { authorId, themeId, limit, withVideo }],
        async ({ pageParam = 0 }) => {
            const url = new URL('https://psmb.ru/?listSermons=1');
            if (authorId) url.searchParams.set('author', authorId);
            if (themeId) url.searchParams.set('theme', themeId);
            if (withVideo) url.searchParams.set('withVideo', '1');
            url.searchParams.set('limit', String(limit));
            if (pageParam) url.searchParams.set('offset', String(pageParam));

            return cachedFetch<Sermon[]>(url.toString());
        },
        {
            retry: false,
            getNextPageParam: (lastPage, pages) => (lastPage.length === limit ? pages.length * limit : undefined),
        }
    );

export default useFilteredSermons;
