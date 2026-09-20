import { Popup } from "./Popup.js";
import { ICardData } from "./Card.js";

// Popup hijo especializado en mostrar la imagen ampliada de una tarjeta.
export class PopupWithImage extends Popup {
  private readonly imageElement: HTMLImageElement;
  private readonly captionElement: HTMLElement;

  constructor(popupSelector: string) {
    super(popupSelector);
    this.imageElement = this.popupElement.querySelector(
      ".popup__image"
    ) as HTMLImageElement;
    this.captionElement = this.popupElement.querySelector(
      ".popup__caption"
    ) as HTMLElement;
  }

  // Sobrescribe open() para rellenar la imagen y el pie de foto antes de
  // mostrar el popup.
  public open(data: ICardData): void {
    this.imageElement.src = data.link;
    this.imageElement.alt = data.name;
    this.captionElement.textContent = data.name;
    super.open();
  }
}
