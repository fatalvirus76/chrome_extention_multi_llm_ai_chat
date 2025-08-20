// loader.js
// This script imports the highlight.js ES module and makes it globally available
// for other scripts in the popup, like popup.js, to use for syntax highlighting.
// This approach is used to comply with the extension's Content Security Policy (CSP),
// which prohibits inline scripts.
import hljs from './highlight.esm.js';
window.hljs = hljs;

