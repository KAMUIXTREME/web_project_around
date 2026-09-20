// Forma de los datos que necesita cada tarjeta: título y enlace a la imagen.
export interface ICardData {
  name: string;
  link: string;
}

// Función que se ejecuta cuando el usuario hace clic en la imagen de la
// tarjeta. Recibe los datos de la tarjeta para que quien la use (por
// ejemplo, index.ts) decida qué hacer con ellos (acoplamiento débil).
export type CardClickHandler = (data: ICardData) => void;

export class Card {
  private readonly title: string;
  private readonly link: string;
  private readonly templateSelector: string;
  private readonly handleCardClick: CardClickHandler;
  private element: HTMLElement | null;

  constructor(
    data: ICardData,
    templateSelector: string,
    handleCardClick: CardClickHandler
  ) {
    this.title = data.name;
    this.link = data.link;
    this.templateSelector = templateSelector;
    this.handleCardClick = handleCardClick;
    this.element = null;
  }

  // Clona el contenido del <template> indicado y devuelve el nodo .card.
  private getTemplate(): HTMLElement {
    const template = document.querySelector<HTMLTemplateElement>(
      this.templateSelector
    );

    if (!template) {
      throw new Error(`No se encontró la plantilla: ${this.templateSelector}`);
    }

    const cardElement = template.content
      .querySelector(".card")!
      .cloneNode(true) as HTMLElement;

    return cardElement;
  }

  private handleLikeButtonClick = (): void => {
    const likeButton = this.element?.querySelector(".card__like-button");
    likeButton?.classList.toggle("card__like-button_is-active");
  };

  private handleDeleteButtonClick = (): void => {
    this.element?.remove();
    this.element = null;
  };

  private setEventListeners(): void {
    const likeButton = this.element!.querySelector(".card__like-button");
    const deleteButton = this.element!.querySelector(".card__delete-button");
    const image = this.element!.querySelector(".card__image");

    likeButton?.addEventListener("click", this.handleLikeButtonClick);
    deleteButton?.addEventListener("click", this.handleDeleteButtonClick);
    image?.addEventListener("click", () => {
      this.handleCardClick({ name: this.title, link: this.link });
    });
  }

  // Arma la tarjeta completa (marcado + datos + escuchadores) y la
  // devuelve lista para insertarse en el DOM.
  public generateCard(): HTMLElement {
    this.element = this.getTemplate();

    const image =
      this.element.querySelector<HTMLImageElement>(".card__image")!;
    const title = this.element.querySelector<HTMLElement>(".card__title")!;

    image.src = this.link;
    image.alt = this.title;
    title.textContent = this.title;

    this.setEventListeners();

    return this.element;
  }
}
