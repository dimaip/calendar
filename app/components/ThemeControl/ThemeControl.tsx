import React from 'react';
import Button from 'components/Button/Button';
import { css } from 'emotion';
import { useRecoilState } from 'recoil';
import themeState from 'state/themeState';
import Sun from 'components/svgs/Sun';
import Moon from 'components/svgs/Moon';
import { useTheme } from 'emotion-theming';
import System from 'components/svgs/System';

const buttonStyle = css`
    display: grid;
    grid-template-rows: 70px auto;
    align-items: center;
    justify-content: center;
    justify-items: center;
    gap: 4px;
    text-align: center;
    border: 1px solid #d9dde5;
    border-radius: 8px;
    padding: 12px 4px;
    font-size: 14px;
`;
const ThemeControl = (): JSX.Element | null => {
    const theme = useTheme();
    const [themeStateValue, setTheme] = useRecoilState(themeState);

    const activeClass = css`
        ${buttonStyle}
        border: 1px solid ${theme.colours.primary};
    `;

    return (
        <div
            className={css`
                display: grid;
                grid-template-columns: repeat(3, minmax(0, 1fr));
                gap: 12px;
            `}
        >
            <Button
                className={themeStateValue === 'system' ? activeClass : buttonStyle}
                onClick={() => setTheme('system')}
            >
                <System />
                Системная
            </Button>
            <Button
                className={themeStateValue === 'light' ? activeClass : buttonStyle}
                onClick={() => setTheme('light')}
            >
                <Sun />
                Светлая
            </Button>
            <Button className={themeStateValue === 'dark' ? activeClass : buttonStyle} onClick={() => setTheme('dark')}>
                <Moon />
                Темная
            </Button>
        </div>
    );
};
export default ThemeControl;
