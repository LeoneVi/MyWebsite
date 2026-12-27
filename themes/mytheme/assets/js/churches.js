var lightbox = null;

async function initChurchGallery() {
    if (lightbox) {
        lightbox.destroy();
        lightbox = null;
    }

    if (!document.querySelector('.pswp-gallery')) return;

    var module = await import('https://cdn.jsdelivr.net/npm/photoswipe@5/dist/photoswipe-lightbox.esm.js');
    if (!document.querySelector('.pswp-gallery')) return;

    lightbox = new module.default({
        gallery: '.pswp-gallery',
        children: 'a',
        pswpModule: function () {
            return import('https://cdn.jsdelivr.net/npm/photoswipe@5/dist/photoswipe.esm.js');
        }
    });
    lightbox.on('uiRegister', () => {
        const gallery = lightbox.pswp;
        gallery.ui.registerElement({
            name: 'png',
            order: 8,
            isButton: true,
            tagName: 'a',
            html: 'PNG ↗',
            onInit(link) {
                link.target = '_blank';
                link.rel = 'noopener';
                gallery.on('change', () => {
                    link.href = gallery.currSlide.data.element.href;
                });
            }
        });
    });
    lightbox.init();
}

initChurchGallery();
document.addEventListener('site:navigated', initChurchGallery);
