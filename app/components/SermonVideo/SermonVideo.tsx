import React from 'react';
import { css } from 'emotion';
import { useTheme } from 'emotion-theming';

import type { AppTheme } from 'styles/getTheme';
import getSermonVideoUrl from 'domain/sermonVideoUrl';

export default function SermonVideo({ title, videoUrl }: { title: string; videoUrl?: string | null }) {
    const theme = useTheme<AppTheme>();
    const src = getSermonVideoUrl(videoUrl);

    return src ? (
        <iframe
            src={src}
            title={`Видео проповеди «${title}»`}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture; screen-wake-lock"
            className={css`
                display: block;
                width: 100%;
                aspect-ratio: 16 / 9;
                border: 0;
                border-radius: 8px;
                background-color: ${theme.colours.bgGray};
                margin-bottom: 16px;
            `}
        />
    ) : null;
}
