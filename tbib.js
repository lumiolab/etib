function t(sel) {
    return document.querySelector(sel);
}

function tt(sel, event, func) {
    const el = document.querySelector(sel);
    if (el) {
        el.addEventListener(event, func);
    }
    return el;
}
