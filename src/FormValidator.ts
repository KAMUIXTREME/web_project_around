import { IFormValidationConfig } from "./utils/constants.js";

// Encapsula toda la lógica de validación de un formulario: revisar cada
// campo con la Constraint Validation API nativa, mostrar/ocultar mensajes
// de error y activar o desactivar el botón de envío.
export class FormValidator {
  private readonly config: IFormValidationConfig;
  private readonly formElement: HTMLFormElement;
  private readonly inputList: HTMLInputElement[];
  private readonly submitButton: HTMLButtonElement;

  constructor(config: IFormValidationConfig, formElement: HTMLFormElement) {
    this.config = config;
    this.formElement = formElement;
    this.inputList = Array.from(
      this.formElement.querySelectorAll<HTMLInputElement>(
        this.config.inputSelector
      )
    );
    this.submitButton = this.formElement.querySelector<HTMLButtonElement>(
      this.config.submitButtonSelector
    ) as HTMLButtonElement;
  }

  private showInputError(inputElement: HTMLInputElement): void {
    const errorElement = this.formElement.querySelector<HTMLElement>(
      `#${inputElement.id}-error`
    );
    inputElement.classList.add(this.config.inputErrorClass);

    if (errorElement) {
      errorElement.textContent = inputElement.validationMessage;
      errorElement.classList.add(this.config.errorClass);
    }
  }

  private hideInputError(inputElement: HTMLInputElement): void {
    const errorElement = this.formElement.querySelector<HTMLElement>(
      `#${inputElement.id}-error`
    );
    inputElement.classList.remove(this.config.inputErrorClass);

    if (errorElement) {
      errorElement.classList.remove(this.config.errorClass);
      errorElement.textContent = "";
    }
  }

  private checkInputValidity(inputElement: HTMLInputElement): void {
    if (inputElement.validity.valid) {
      this.hideInputError(inputElement);
    } else {
      this.showInputError(inputElement);
    }
  }

  private hasInvalidInput(): boolean {
    return this.inputList.some(
      (inputElement) => !inputElement.validity.valid
    );
  }

  private toggleButtonState(): void {
    if (this.hasInvalidInput()) {
      this.submitButton.disabled = true;
      this.submitButton.classList.add(this.config.inactiveButtonClass);
    } else {
      this.submitButton.disabled = false;
      this.submitButton.classList.remove(this.config.inactiveButtonClass);
    }
  }

  private setEventListeners(): void {
    this.toggleButtonState();

    this.inputList.forEach((inputElement) => {
      inputElement.addEventListener("input", (_evt: Event) => {
        this.checkInputValidity(inputElement);
        this.toggleButtonState();
      });
    });
  }

  // Activa la validación: evita el envío nativo del formulario y conecta
  // los escuchadores que revisan cada campo mientras el usuario escribe.
  public enableValidation(): void {
    this.formElement.addEventListener("submit", (evt: Event) => {
      evt.preventDefault();
    });
    this.setEventListeners();
  }

  // Limpia los mensajes de error visuales y desactiva el botón. Se llama
  // cada vez que el usuario abre el modal que contiene este formulario.
  public resetValidation(): void {
    this.inputList.forEach((inputElement) => {
      this.hideInputError(inputElement);
    });
    this.toggleButtonState();
  }
}
