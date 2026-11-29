import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import test from 'node:test';
import vm from 'node:vm';

import React from 'react';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const source = ts.transpileModule(readFileSync(new URL('./Parts.tsx', import.meta.url), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.React, esModuleInterop: true },
}).outputText;

function loadParts() {
    const LangContext = React.createContext({ lang: 'ru', langA: 'ru', langB: 'csj' });
    const module = { exports: {} };
    const mocks = {
        emotion: { css: () => '' },
        'hooks/useParts': { default: () => ({ data: {} }) },
        'components/RteText/RteText': { default: ({ html }) => React.createElement('div', null, html) },
        'containers/Service/LangContext': { LangContext },
        'components/HeightUpdate/HeightUpdater': { HeightUpdater: ({ children }) => children },
    };

    vm.runInNewContext(source, {
        module,
        exports: module.exports,
        require(name) {
            if (name === 'react') {
                return {
                    ...require('react'),
                    useContext: () => ({ lang: 'ru', langA: 'ru', langB: 'csj' }),
                };
            }
            return {
                __esModule: true,
                ...mocks[name],
            };
        },
    });

    return module.exports.default;
}

test('Parts keeps stable default Layout and partsProcessor identities across renders', () => {
    const Parts = loadParts();

    const firstRender = Parts({ date: '2026-11-29', partNames: ['shared.Тропари'] });
    const secondRender = Parts({ date: '2026-11-29', partNames: ['shared.Тропари'] });

    assert.equal(
        firstRender.props.Layout,
        secondRender.props.Layout,
        'Default Layout must keep the same component identity so children (including audio players) are not remounted'
    );
    assert.equal(firstRender.props.partsProcessor, secondRender.props.partsProcessor);
});
