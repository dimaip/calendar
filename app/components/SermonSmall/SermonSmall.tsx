import React from 'react';
import { css } from 'emotion';
import { useTheme } from 'emotion-theming';
import { useLocation } from 'react-router-dom';

import ButtonBox from 'components/ButtonBox/ButtonBox';
import RightIcon from 'components/svgs/RightIcon';
import SwipeableLink from 'components/SwipeableLink/SwipeableLink';
import type { AppTheme } from 'styles/getTheme';
import getSermonVideoUrl from 'domain/sermonVideoUrl';
import type { Sermon } from 'hooks/useFilteredSermons';
import Video from 'components/svgs/Video';

export const SermonSmall = ({
    sermon,
    horizontal,
}: {
    sermon: Pick<Sermon, 'id' | 'authorName' | 'title' | 'teaser' | 'videoUrl'>;
    horizontal?: boolean;
}) => {
    const theme = useTheme<AppTheme>();
    const location = useLocation();
    return (
        <SwipeableLink
            to={{
                pathname: `/sermon/${sermon.id}`,
                state: { backLink: location.pathname + location.search },
            }}
            key={sermon.id}
        >
            <ButtonBox
                className={css`
                    height: calc(100% - 1px);
                    margin: 0 0 ${horizontal ? 0 : 8}px 0 !important;
                `}
            >
                <div
                    className={css`
                        display: flex;
                    `}
                >
                    <div
                        className={css`
                            flex-grow: 1;
                            flex-shrink: 1;
                        `}
                    >
                        <p
                            className={css`
                                margin-bottom: 8px;
                            `}
                        >
                            {sermon.authorName}
                        </p>
                        <h3
                            className={css`
                                color: ${theme.colours.primary};
                                margin-bottom: 8px;
                            `}
                        >
                            {sermon.title}
                        </h3>
                        <p
                            className={css`
                                font-size: 16px;
                                color: ${theme.colours.gray};
                            `}
                        >
                            {sermon.teaser}
                        </p>
                    </div>
                    <div
                        className={css`
                            flex-grow: 0;
                            flex-shrink: 0;
                            color: ${theme.colours.primary};
                            display: flex;
                            align-items: flex-start;
                            gap: 6px;
                            margin-left: 4px;
                        `}
                    >
                        {getSermonVideoUrl(sermon.videoUrl) && (
                            <span role="img" aria-label="Есть видео" title="Есть видео">
                                <Video />
                            </span>
                        )}
                        <RightIcon />
                    </div>
                </div>
            </ButtonBox>
        </SwipeableLink>
    );
};
