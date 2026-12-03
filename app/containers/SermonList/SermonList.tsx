import React from 'react';
import { css } from 'emotion';
import { useTheme } from 'emotion-theming';
import { useHistory, useLocation, useParams } from 'react-router-dom';

import type { AppTheme } from 'styles/getTheme';
import LayoutInner from 'components/LayoutInner/LayoutInner';
import { useDocumentTitle } from 'utils/useDocumentTitle';
import useSermonFacets from 'hooks/useSermonFacets';
import SelectBox from 'components/SelectBox/SelectBox';
import { SermonList } from 'components/SermonList/SermonList';
import SolidSection from 'components/SolidSection/SolidSection';
import Video from 'components/svgs/Video';
import BottomNav from 'components/BottomNav/BottomNav';

const SermonListContainer = () => {
    const theme = useTheme<AppTheme>();
    const history = useHistory();
    const { authorId } = useParams();
    const location = useLocation();
    const filters = new URLSearchParams(location.search);
    const themeId = filters.get('theme') || undefined;
    const withVideo = filters.get('video') === '1';

    const setFilter = (name: 'theme' | 'video', value?: string) => {
        if (value) {
            filters.set(name, value);
        } else {
            filters.delete(name);
        }
        history.push({ pathname: location.pathname, search: filters.toString() });
    };

    const { data: facets } = useSermonFacets();

    useDocumentTitle('Проповеди - Православное богослужение на русском языке');

    return (
        <LayoutInner
            paddedContent={false}
            left={
                <h3
                    className={css`
                        color: ${theme.colours.black};
                        font-size: 20px;
                    `}
                >
                    Проповеди
                </h3>
            }
        >
            <div style={{ flexGrow: 1 }}>
                <SolidSection paddingTop={18} noBorder paddingHorizontal={8} marginHorizontal={0}>
                    <div
                        className={css`
                            position: stickey;
                            top: 50px;
                        `}
                    >
                        <div
                            className={css`
                                display: flex;
                                gap: 6px;
                                flex-wrap: wrap;
                                justify-content: flex-start;
                            `}
                        >
                            <SelectBox
                                items={[{ title: 'Все авторы', id: undefined }, ...(facets?.authors || [])].map(
                                    (author) =>
                                        author.title !== 'null' && {
                                            label: `${author.title} ${
                                                !withVideo && typeof author.count === 'number'
                                                    ? `(${author.count})`
                                                    : ''
                                            }`,
                                            shortLabel: author.title
                                                .replace('Митрополит ', 'митр. ')
                                                .replace('Священник ', 'свящ. ')
                                                .replace('Архимандрит ', 'архим. ')
                                                .replace('Протопресвитер ', 'протопресв. ')
                                                .replace('Протоиерей ', 'прот. ')
                                                .replace('Игумен ', 'игум. ')
                                                .replace('Священномученик ', 'сщмч. ')
                                                .replace('Святой праведный ', 'свт. ')
                                                .replace('Святитель ', 'свт. ')
                                                .replace('Архиепископ ', 'архиеп. '),
                                            value: author.id,
                                        }
                                )}
                                value={authorId}
                                onChange={(id) =>
                                    history.push({
                                        pathname: id ? `/sermons/${id}` : '/sermons',
                                        search: location.search,
                                    })
                                }
                                inverse
                                showChevron
                                heighlightActive
                                activeOnTop
                                title="Авторы"
                            />

                            <SelectBox
                                items={[{ title: 'Все темы', id: undefined }, ...(facets?.themes || [])].map(
                                    (theme) => ({
                                        label: `${theme.title} ${
                                            !withVideo && typeof theme.count === 'number' ? `(${theme.count})` : ''
                                        }`,
                                        shortLabel: theme.title,
                                        value: theme.id,
                                    })
                                )}
                                value={themeId}
                                onChange={(id) => setFilter('theme', id)}
                                inverse
                                showChevron
                                heighlightActive
                                activeOnTop
                                title="Темы"
                            />
                            <button
                                type="button"
                                aria-pressed={withVideo}
                                onClick={() => setFilter('video', withVideo ? undefined : '1')}
                                className={css`
                                    display: inline-flex;
                                    align-self: flex-start;
                                    align-items: center;
                                    gap: 6px;
                                    min-height: 32px;
                                    padding: 0 8px;
                                    border-radius: 5px;
                                    background-color: ${theme.colours.white};
                                    color: ${theme.colours.darkGray};
                                    font-size: 14px;
                                    line-height: 1.1;
                                    white-space: nowrap;
                                    cursor: pointer;

                                    &[aria-pressed='true'] {
                                        background-color: ${theme.colours.bgGrayLight};
                                        background-color: color-mix(
                                            in srgb,
                                            ${theme.colours.primary} 20%,
                                            ${theme.colours.white}
                                        );
                                        box-shadow: inset 0 0 0 1px ${theme.colours.primary};
                                    }
                                    &:focus-visible {
                                        outline: 2px solid ${theme.colours.primary};
                                        outline-offset: 2px;
                                    }
                                    > svg {
                                        display: block;
                                        flex: none;
                                    }
                                `}
                            >
                                <Video /> С видео
                            </button>
                        </div>
                    </div>
                </SolidSection>

                <SermonList authorId={authorId} themeId={themeId} withVideo={withVideo} />
            </div>
            <BottomNav active="sermons" />
        </LayoutInner>
    );
};

export default SermonListContainer;
