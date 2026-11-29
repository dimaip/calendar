import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

import ts from 'typescript';

const source = ts.transpileModule(readFileSync(new URL('./useAudio.ts', import.meta.url), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true },
}).outputText;

function createMockElement(tagName) {
    const attributes = new Map();
    const children = [];
    const listeners = [];

    const element = {
        tagName: tagName.toUpperCase(),
        attributes,
        children,
        dataset: {},
        style: {},
        innerHTML: '',
        innerText: '',
        parentNode: null,
        paused: true,
        duration: 120,
        currentTime: 0,
        hasAttribute(name) {
            return attributes.has(name);
        },
        setAttribute(name, value) {
            attributes.set(name, String(value));
        },
        removeAttribute(name) {
            attributes.delete(name);
        },
        appendChild(child) {
            child.parentNode = element;
            children.push(child);
            return child;
        },
        insertBefore(node, referenceNode) {
            node.parentNode = element;
            const index = children.indexOf(referenceNode);
            if (index === -1) {
                children.push(node);
            } else {
                children.splice(index, 0, node);
            }
            return node;
        },
        addEventListener(type, listener) {
            listeners.push({ type, listener });
        },
        getBoundingClientRect() {
            return { left: 0, width: 100 };
        },
        play() {
            element.paused = false;
        },
        pause() {
            element.paused = true;
        },
    };
    return element;
}

test('useAudio augments audio synchronously in useLayoutEffect and never duplicates UI or restores controls', () => {
    const layoutCallbacks = [];
    const effectCallbacks = [];
    const documentListeners = [];
    const container = createMockElement('div');
    const audioElement = createMockElement('audio');
    audioElement.setAttribute('controls', '');
    container.appendChild(audioElement);
    container.querySelectorAll = (selector) => (selector === 'audio' ? [audioElement] : []);

    const module = { exports: {} };
    vm.runInNewContext(source, {
        module,
        exports: module.exports,
        window: {},
        document: {
            createElement: createMockElement,
            addEventListener(type, listener) {
                documentListeners.push({ type, listener });
            },
        },
        requestAnimationFrame: () => 0,
        require(name) {
            if (name === 'react') {
                return {
                    useEffect: (fn) => effectCallbacks.push(fn),
                    useLayoutEffect: (fn) => layoutCallbacks.push(fn),
                };
            }
            if (name === 'emotion-theming') {
                return {
                    useTheme: () => ({
                        colours: { primary: '#000', darkGray: '#333', gray: '#666' },
                    }),
                };
            }
            if (name === 'emotion') {
                return { css: () => 'mock-class' };
            }
            throw new Error(`Unexpected require: ${name}`);
        },
    });

    const useAudio = module.exports.default;
    const ref = { current: container };

    useAudio(ref);
    assert.equal(layoutCallbacks.length, 1, 'Browser environment must schedule augmentation in useLayoutEffect');
    assert.equal(effectCallbacks.length, 0, 'Browser environment must not defer augmentation to post-paint useEffect');

    layoutCallbacks[0]();
    assert.equal(audioElement.hasAttribute('controls'), false);
    assert.equal(audioElement.dataset.augmented, 'true');
    assert.equal(container.children.length, 2, 'Custom player UI should be inserted before audio element');

    // Even if native controls were re-added on an already-augmented audio element, re-running strips them without duplicating UI.
    audioElement.setAttribute('controls', '');
    useAudio(ref);
    layoutCallbacks[1]();
    assert.equal(audioElement.hasAttribute('controls'), false);
    assert.equal(container.children.length, 2);
});
