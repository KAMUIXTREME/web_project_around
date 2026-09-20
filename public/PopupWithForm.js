import { Popup } from "./Popup.js";
// Popup hijo especializado en formularios: recolecta los valores de los
// inputs y se los entrega a handleFormSubmit al enviarse.
export class PopupWithForm extends Popup {
    constructor(popupSelector, handleFormSubmit) {
        super(popupSelector);
        this.formElement = this.popupElement.querySelector(".popup__form");
        this.handleFormSubmit = handleFormSubmit;
    }
    getInputValues() {
        const inputList = Array.from(this.formElement.querySelectorAll(".popup__input"));
        const values = {};
        inputList.forEach((inputElement) => {
            values[inputElement.name] = inputElement.value;
        });
        return values;
    }
    // Además de lo que ya hace Popup (botón de cerrar y superposición),
    // agrega el manejador de envío del formulario.
    setEventListeners() {
        super.setEventListeners();
        this.formElement.addEventListener("submit", (evt) => {
            evt.preventDefault();
            this.handleFormSubmit(this.getInputValues());
        });
    }
    // Al cerrar, además de ocultar el popup, reinicia el formulario.
    close() {
        super.close();
        this.formElement.reset();
    }
}
//# sourceMappingURL=PopupWithForm.js.map