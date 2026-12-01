// Small shared interactions. The site navigation is always visible.
// Performance archive cards can be expanded with your own images and clips.

(function () {
    const revealEls = [...document.querySelectorAll("[data-reveal]")];
    if (!revealEls.length) return;

    document.documentElement.classList.add("js-reveal");

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
        revealEls.forEach((el) => el.classList.add("is-in"));
        return;
    }

    const unseen = new Set(revealEls);

    const showIfVisible = () => {
        unseen.forEach((el) => {
            const box = el.getBoundingClientRect();
            const viewHeight = window.innerHeight || 800;
            if (box.top < viewHeight * 0.7 && box.bottom > 96) {
                el.classList.add("is-in");
                unseen.delete(el);
            }
        });
    };

    showIfVisible();
    window.addEventListener("scroll", showIfVisible, { passive: true });
    window.addEventListener("resize", showIfVisible);
})();
