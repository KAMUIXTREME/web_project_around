// Encapsula toda la lógica de validación de un formulario: revisar cada
// campo con la Constraint Validation API nativa, mostrar/ocultar mensajes
// de error y activar o desactivar el botón de envío.
export class FormValidator {
    constructor(config, formElement) {
        this.config = config;
        this.formElement = formElement;
        this.inputList = Array.from(this.formElement.querySelectorAll(this.config.inputSelector));
        this.submitButton = this.formElement.querySelector(this.config.submitButtonSelector);
    }
    showInputError(inputElement) {
        const errorElement = this.formElement.querySelector(`#${inputElement.id}-error`);
        inputElement.classList.add(this.config.inputErrorClass);
        if (errorElement) {
            errorElement.textContent = inputElement.validationMessage;
            errorElement.classList.add(this.config.errorClass);
        }
    }
    hideInputError(inputElement) {
        const errorElement = this.formElement.querySelector(`#${inputElement.id}-error`);
        inputElement.classList.remove(this.config.inputErrorClass);
        if (errorElement) {
            errorElement.classList.remove(this.config.errorClass);
            errorElement.textContent = "";
        }
    }
    checkInputValidity(inputElement) {
        if (inputElement.validity.valid) {
            this.hideInputError(inputElement);
        }
        else {
            this.showInputError(inputElement);
        }
    }
    hasInvalidInput() {
        return this.inputList.some((inputElement) => !inputElement.validity.valid);
    }
    toggleButtonState() {
        if (this.hasInvalidInput()) {
            this.submitButton.disabled = true;
            this.submitButton.classList.add(this.config.inactiveButtonClass);
        }
        else {
            this.submitButton.disabled = false;
            this.submitButton.classList.remove(this.config.inactiveButtonClass);
        }
    }
    setEventListeners() {
        this.toggleButtonState();
        this.inputList.forEach((inputElement) => {
            inputElement.addEventListener("input", (_evt) => {
                this.checkInputValidity(inputElement);
                this.toggleButtonState();
            });
        });
    }
    // Activa la validación: evita el envío nativo del formulario y conecta
    // los escuchadores que revisan cada campo mientras el usuario escribe.
    enableValidation() {
        this.formElement.addEventListener("submit", (evt) => {
            evt.preventDefault();
        });
        this.setEventListeners();
    }
    // Limpia los mensajes de error visuales y desactiva el botón. Se llama
    // cada vez que el usuario abre el modal que contiene este formulario.
    resetValidation() {
        this.inputList.forEach((inputElement) => {
            this.hideInputError(inputElement);
        });
        this.toggleButtonState();
    }
}
//# sourceMappingURL=FormValidator.js.map