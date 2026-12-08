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
                                display: flex;
                                flex-wrap: wrap;
                                align-items: center;
                                gap: 4px 8px;
                                margin-bottom: 8px;
                            `}
                        >
                            <span>{sermon.authorName}</span>
                            {getSermonVideoUrl(sermon.videoUrl) && (
                                <span
                                    className={css`
                                        display: inline-flex;
                                        align-items: center;
                                        gap: 6px;
                                        padding: 2px 8px;
                                        border-radius: 5px;
                                        background-color: ${theme.colours.bgGray};
                                        background-color: color-mix(
                                            in srgb,
                                            ${theme.colours.primary} 17%,
                                            ${theme.colours.white}
                                        );
                                        color: ${theme.colours.darkGray};
                                        font-size: 13px;
                                        font-weight: 700;
                                        line-height: 1.4;
                                        white-space: nowrap;

                                        &::before {
                                            content: '';
                                            border-top: 5px solid transparent;
                                            border-bottom: 5px solid transparent;
                                            border-left: 7px solid currentColor;
                                        }
                                    `}
                                >
                                    Видео
                                </span>
                            )}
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
                        `}
                    >
                        <RightIcon />
                    </div>
                </div>
            </ButtonBox>
        </SwipeableLink>
    );
};
