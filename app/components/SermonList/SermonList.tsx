import React from 'react';
import { css } from 'emotion';
import { useTheme } from 'emotion-theming';
import { Link } from 'react-router-dom';

import type { AppTheme } from 'styles/getTheme';
import Loader from 'components/Loader/Loader';
import ErrorMessage500 from 'components/ErrorMessage500/ErrorMessage500';
import useFilteredSermons from 'hooks/useFilteredSermons';
import SolidSection from 'components/SolidSection/SolidSection';
import { SermonSmall } from 'components/SermonSmall/SermonSmall';
import Button from 'components/Button/Button';

const SERMONS_PER_PAGE = 50;

export const SermonList = ({
    authorId,
    themeId,
    limit,
    withVideo = false,
}: {
    authorId?: string;
    themeId?: string;
    limit?: number;
    withVideo?: boolean;
}) => {
    const theme = useTheme<AppTheme>();
    const { data, status, hasNextPage, fetchNextPage, isFetchingNextPage } = useFilteredSermons(
        authorId,
        themeId,
        limit || SERMONS_PER_PAGE,
        withVideo
    );
    const displaySermons = data?.pages.flat();

    return (
        <SolidSection paddingTop={18} marginHorizontal={0} paddingHorizontal={8}>
            {status === 'loading' ? (
                <Loader />
            ) : status === 'error' && !data ? (
                <ErrorMessage500 />
            ) : displaySermons?.length ? (
                <div>
                    {displaySermons.map((sermon) => (
                        <SermonSmall key={sermon.id} sermon={sermon} />
                    ))}
                </div>
            ) : (
                <p
                    className={css`
                        color: ${theme.colours.gray};
                        font-style: italic;
                    `}
                >
                    {withVideo ? 'Проповеди с видео не найдены' : 'Проповеди не найдены'}
                </p>
            )}
            {limit && (
                <Link to={`/sermons/${authorId}`}>
                    <Button
                        className={css`
                            background-color: ${theme.colours.primary};
                            color: white;
                            width: 100%;
                            border-radius: 8px;
                            margin-top: 12px;
                            margin-bottom: 18px;
                            font-size: 15px;
                            font-weight: 600;
                        `}
                    >
                        Все проповеди автора
                    </Button>
                </Link>
            )}
            {!limit && hasNextPage && (
                <Button
                    onClick={() => {
                        void fetchNextPage();
                    }}
                    disabled={isFetchingNextPage}
                    className={css`
                        background-color: ${theme.colours.primary};
                        color: white;
                        width: 100%;
                        border-radius: 8px;
                        margin-top: 12px;
                        margin-bottom: 18px;
                        font-size: 15px;
                        font-weight: 600;
                        opacity: ${isFetchingNextPage ? 0.6 : 1};
                    `}
                >
                    {isFetchingNextPage ? 'Загрузка...' : status === 'error' ? 'Повторить загрузку' : 'Загрузить ещё'}
                </Button>
            )}
        </SolidSection>
    );
};
