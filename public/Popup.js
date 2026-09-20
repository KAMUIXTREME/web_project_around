// Clase padre de toda ventana emergente (modal). Sabe abrir, cerrar y
// reaccionar a Esc o al clic en la superposición; no sabe nada sobre lo
// que hay dentro del popup (eso lo agregan las clases hijas).
export class Popup {
    constructor(popupSelector) {
        this.handleEscClose = (evt) => {
            if (evt.key === "Escape") {
                this.close();
            }
        };
        const popupElement = document.querySelector(popupSelector);
        if (!popupElement) {
            throw new Error(`No se encontró el popup: ${popupSelector}`);
        }
        this.popupElement = popupElement;
    }
    // El parámetro opcional permite que las clases hijas (como
    // PopupWithImage) sobrescriban open() recibiendo los datos que
    // necesiten mostrar antes de abrir el popup.
    open(_data) {
        this.popupElement.classList.add("popup_is-opened");
        document.addEventListener("keydown", this.handleEscClose);
    }
    close() {
        this.popupElement.classList.remove("popup_is-opened");
        document.removeEventListener("keydown", this.handleEscClose);
    }
    // Conecta el botón de cerrar y el clic en la superposición (fuera de la
    // tarjeta blanca de contenido) para que ambos cierren el popup.
    setEventListeners() {
        const closeButton = this.popupElement.querySelector(".popup__close");
        closeButton === null || closeButton === void 0 ? void 0 : closeButton.addEventListener("click", () => this.close());
        this.popupElement.addEventListener("mousedown", (evt) => {
            if (evt.target === evt.currentTarget) {
                this.close();
            }
        });
    }
}
//# sourceMappingURL=Popup.js.map