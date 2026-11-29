import assert from 'node:assert/strict';
import test from 'node:test';
import { formatDateKey, getMsUntilNextLocalMidnight } from './formatDateKey.ts';
import { truncateText } from './truncateText.ts';

global.window = { matchMedia: () => ({ matches: false, addEventListener() {} }) };
const { default: getTheme } = await import('../styles/getTheme.ts');

test('date keys preserve the local calendar day and pad month/day', () => {
    assert.equal(formatDateKey(new Date(2024, 1, 29, 23, 59)), '2024-02-29');
    assert.equal(formatDateKey(new Date(2026, 0, 1, 0, 30)), '2026-01-01');
    assert.equal(formatDateKey(new Date(2026, 11, 31)), '2026-12-31');
});

test('ms until next local midnight schedules just after the next calendar day boundary', () => {
    assert.equal(getMsUntilNextLocalMidnight(new Date(2026, 10, 29, 23, 59, 55, 0)), 5050);
    assert.equal(getMsUntilNextLocalMidnight(new Date(2026, 10, 29, 23, 59, 59, 900)), 1000);
    assert.equal(getMsUntilNextLocalMidnight(new Date(2026, 10, 29, 23, 0, 0, 0)), 3600050);
});

test('truncation preserves short text and appends an ellipsis only beyond the boundary', () => {
    assert.equal(truncateText('', 5), '');
    assert.equal(truncateText('Молитва', 7), 'Молитва');
    assert.equal(truncateText('Молитва', 4), 'Моли…');
    assert.equal(truncateText('abc', 0), '…');
});

test('theme inputs preserve light, dark, legacy boolean, system, and custom primary behavior', () => {
    assert.equal(getTheme(undefined, 'light').colours.primary, '#AE841A');
    assert.equal(getTheme(null, 'dark').colours.primary, '#E1B74D');
    assert.deepEqual(getTheme('', true), getTheme(undefined, 'dark'));
    assert.deepEqual(getTheme(null, 'system'), getTheme(null, 'light'));
    assert.equal(getTheme('#123456', 'dark').colours.primary, '#123456');
    assert.deepEqual(Object.keys(getTheme(null, 'light').colours).sort(), [
        'bgGray',
        'bgGrayLight',
        'black',
        'blue',
        'darkGray',
        'gray',
        'lightGray',
        'lineGray',
        'onPrimary',
        'primary',
        'primaryTint',
        'readingHighlightOverlay',
        'red',
        'shadow',
        'textSecondary',
        'white',
    ]);
    for (const mode of ['light', 'dark']) {
        const theme = getTheme(null, mode);
        assert.equal(theme.colorScheme, mode);
        assert.equal(theme.colours.onPrimary, theme.colours.white);
        assert.notEqual(theme.colours.textSecondary, theme.colours.black);
        assert.notEqual(theme.colours.textSecondary, theme.colours.white);
        assert.deepEqual(Object.keys(theme.colours).sort(), Object.keys(getTheme(null, 'light').colours).sort());
    }
    assert.notEqual(getTheme(null, 'light').colours.textSecondary, getTheme(null, 'dark').colours.textSecondary);
});

test('theme calls still return independent objects; memoization is not part of this modernization', () => {
    const first = getTheme(null, 'dark');
    first.colours.primary = '#000000';
    assert.equal(getTheme(null, 'dark').colours.primary, '#E1B74D');
});
