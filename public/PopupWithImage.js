import { Popup } from "./Popup.js";
// Popup hijo especializado en mostrar la imagen ampliada de una tarjeta.
export class PopupWithImage extends Popup {
    constructor(popupSelector) {
        super(popupSelector);
        this.imageElement = this.popupElement.querySelector(".popup__image");
        this.captionElement = this.popupElement.querySelector(".popup__caption");
    }
    // Sobrescribe open() para rellenar la imagen y el pie de foto antes de
    // mostrar el popup.
    open(data) {
        this.imageElement.src = data.link;
        this.imageElement.alt = data.name;
        this.captionElement.textContent = data.name;
        super.open();
    }
}
//# sourceMappingURL=PopupWithImage.js.map