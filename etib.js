document.addEventListener("DOMContentLoaded", async () => {
    const elements = document.querySelectorAll("*");

    for (const el of elements) {
        const match = el.innerHTML.match(/{{(.*?)}}/s);
        if (!match) continue;

        const code = match[1];

        try {
            const result = await (async () => eval(code))();
            el.innerHTML = el.innerHTML.replace(match[0], result);
        } catch (err) {
            el.innerHTML = "ERR: " + err;
        }
    }
});
