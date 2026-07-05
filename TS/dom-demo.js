"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const input = document.getElementById('email');
const button = document.getElementById('go');
const output = document.getElementById('output');
button?.addEventListener("click", () => {
    output.textContent = input.value;
});
//# sourceMappingURL=dom-demo.js.map