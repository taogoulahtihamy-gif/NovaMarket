import '@testing-library/jest-dom/vitest';
Object.defineProperty(window, 'sessionStorage', { value: { getItem: () => null, setItem: () => {}, removeItem: () => {}, clear: () => {} } });
Object.defineProperty(window, 'scrollTo', { value: () => {} });
Object.defineProperty(window.HTMLMediaElement.prototype, 'play', { configurable: true, value: () => Promise.resolve() });
Object.defineProperty(window.HTMLMediaElement.prototype, 'pause', { configurable: true, value: () => {} });
