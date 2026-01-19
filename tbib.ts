function t(sel: string): Element | null {
    return document.querySelector(sel);
}

function tt<K extends keyof HTMLElementEventMap>(
    sel: string,
    event: K,
    func: (e: HTMLElementEventMap[K]) => void
): Element | null {
    const el = document.querySelector<HTMLElement>(sel);
    if (el) {
        el.addEventListener(event, func as EventListener);
    }
    return el;
}
