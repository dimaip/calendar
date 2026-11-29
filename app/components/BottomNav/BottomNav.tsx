import React from 'react';
import { css } from 'emotion';
import { Link, useHistory, useParams } from 'react-router-dom';
import { useTheme } from 'emotion-theming';
import CrossIcon from 'components/svgs/CrossIcon';
import Bible from 'components/svgs/Bible';
import Prayer from 'components/svgs/Prayer';
import Sermons from 'components/svgs/Sermons';
import useTodayDateKey from 'hooks/useTodayDateKey';
import { formatDateKey } from 'utils/formatDateKey';

const BottomNav = ({ active }) => {
    const history = useHistory();
    const { date: paramDate } = useParams<{ date?: string }>();
    const todayDateString = useTodayDateKey(!paramDate);
    const date = paramDate || todayDateString;
    const theme = useTheme();

    const handleDateNavClick =
        (suffix = '') =>
        (event: React.MouseEvent<HTMLAnchorElement>) => {
            if (paramDate) {
                return;
            }
            if (event.metaKey || event.altKey || event.ctrlKey || event.shiftKey || event.button !== 0) {
                return;
            }
            const currentToday = formatDateKey(new Date());
            if (currentToday !== date) {
                event.preventDefault();
                history.push(`/date/${currentToday}${suffix}`);
            }
        };

    const itemClass = css`
        height: 60px;
        font-size: 13px;
        padding: 9px;
        color: ${theme.colours.gray};
        text-align: center;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        align-items: center;
    `;
    const activeClass = css`
        color: ${theme.colours.blue} !important;
    `;

    return (
        <div
            className={css`
                height: calc(60px + env(safe-area-inset-bottom));
            `}
        >
            <div
                className={css`
                    height: calc(60px + env(safe-area-inset-bottom));
                    flex-shrink: 0;
                    display: flex;
                    justify-content: space-evenly;
                    position: fixed;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background-color: ${theme.colours.bgGrayLight};
                    padding-bottom: env(safe-area-inset-bottom);
                    border-top: 1px solid ${theme.colours.lightGray};
                    user-select: none;
                `}
            >
                <Link
                    className={`${itemClass} ${active === 'calendar' ? activeClass : ''}`}
                    to={`/date/${date}`}
                    onClick={handleDateNavClick()}
                >
                    <CrossIcon colour={active === 'calendar' ? theme.colours.blue : theme.colours.gray} />
                    Календарь
                </Link>
                <Link
                    className={`${itemClass} ${active === 'services' ? activeClass : ''}`}
                    to={`/date/${date}/services`}
                    onClick={handleDateNavClick('/services')}
                >
                    <Prayer colour={active === 'services' ? theme.colours.blue : theme.colours.gray} />
                    Богослужение
                </Link>
                <Link className={`${itemClass} ${active === 'sermons' ? activeClass : ''}`} to="/sermons">
                    <Sermons colour={active === 'sermons' ? theme.colours.blue : theme.colours.gray} />
                    Проповеди
                </Link>
                <a
                    className={`${itemClass} ${active === 'bible' ? activeClass : ''}`}
                    rel="noopener"
                    href="https://bible.psmb.ru"
                    target="_blank"
                >
                    <Bible colour={active === 'bible' ? theme.colours.blue : theme.colours.gray} />
                    Библия
                </a>
            </div>
        </div>
    );
};
export default BottomNav;
