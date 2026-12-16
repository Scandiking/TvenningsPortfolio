// Husker hvor siste klikk kom fra, slik at lysbokser kan vokse ut fra det (se .grow-from-click).
function remember(x, y) {
    document.documentElement.style.setProperty('--click-x', `${x}px`);
    document.documentElement.style.setProperty('--click-y', `${y}px`);
}

document.addEventListener('pointerdown', (e) => remember(e.clientX, e.clientY), true);

document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const rect = document.activeElement?.getBoundingClientRect();
    if (rect) remember(rect.left + rect.width / 2, rect.top + rect.height / 2);
}, true);
