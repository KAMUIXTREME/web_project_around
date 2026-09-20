import { Popup } from "./Popup.js";

// Función que recibe los valores del formulario cuando se envía.
export type FormSubmitHandler<T> = (data: T) => void;

// Popup hijo especializado en formularios: recolecta los valores de los
// inputs y se los entrega a handleFormSubmit al enviarse.
export class PopupWithForm<T extends Record<string, string>> extends Popup {
  private readonly formElement: HTMLFormElement;
  private readonly handleFormSubmit: FormSubmitHandler<T>;

  constructor(popupSelector: string, handleFormSubmit: FormSubmitHandler<T>) {
    super(popupSelector);
    this.formElement = this.popupElement.querySelector(
      ".popup__form"
    ) as HTMLFormElement;
    this.handleFormSubmit = handleFormSubmit;
  }

  private getInputValues(): T {
    const inputList = Array.from(
      this.formElement.querySelectorAll<HTMLInputElement>(".popup__input")
    );
    const values: Record<string, string> = {};

    inputList.forEach((inputElement) => {
      values[inputElement.name] = inputElement.value;
    });

    return values as T;
  }

  // Además de lo que ya hace Popup (botón de cerrar y superposición),
  // agrega el manejador de envío del formulario.
  public setEventListeners(): void {
    super.setEventListeners();
    this.formElement.addEventListener("submit", (evt: SubmitEvent) => {
      evt.preventDefault();
      this.handleFormSubmit(this.getInputValues());
    });
  }

  // Al cerrar, además de ocultar el popup, reinicia el formulario.
  public close(): void {
    super.close();
    this.formElement.reset();
  }
}
