// Presenta una lista de elementos dentro de un contenedor. No sabe nada
// sobre cómo se construye el marcado de cada elemento: eso se lo entrega
// quien la usa a través de la función renderer (acoplamiento débil).
export class Section {
    constructor(config, containerSelector) {
        this.items = config.items;
        this.renderer = config.renderer;
        const containerElement = document.querySelector(containerSelector);
        if (!containerElement) {
            throw new Error(`No se encontró el contenedor: ${containerSelector}`);
        }
        this.containerElement = containerElement;
    }
    // Renderiza cada elemento de items usando la función renderer.
    renderItems() {
        this.items.forEach((item) => {
            this.renderer(item);
        });
    }
    // Agrega un elemento del DOM ya construido al principio del contenedor.
    addItem(element) {
        this.containerElement.prepend(element);
    }
}
//# sourceMappingURL=Section.js.map