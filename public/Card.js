export class Card {
    constructor(data, templateSelector, handleCardClick) {
        this.handleLikeButtonClick = () => {
            var _a;
            const likeButton = (_a = this.element) === null || _a === void 0 ? void 0 : _a.querySelector(".card__like-button");
            likeButton === null || likeButton === void 0 ? void 0 : likeButton.classList.toggle("card__like-button_is-active");
        };
        this.handleDeleteButtonClick = () => {
            var _a;
            (_a = this.element) === null || _a === void 0 ? void 0 : _a.remove();
            this.element = null;
        };
        this.title = data.name;
        this.link = data.link;
        this.templateSelector = templateSelector;
        this.handleCardClick = handleCardClick;
        this.element = null;
    }
    // Clona el contenido del <template> indicado y devuelve el nodo .card.
    getTemplate() {
        const template = document.querySelector(this.templateSelector);
        if (!template) {
            throw new Error(`No se encontró la plantilla: ${this.templateSelector}`);
        }
        const cardElement = template.content
            .querySelector(".card")
            .cloneNode(true);
        return cardElement;
    }
    setEventListeners() {
        const likeButton = this.element.querySelector(".card__like-button");
        const deleteButton = this.element.querySelector(".card__delete-button");
        const image = this.element.querySelector(".card__image");
        likeButton === null || likeButton === void 0 ? void 0 : likeButton.addEventListener("click", this.handleLikeButtonClick);
        deleteButton === null || deleteButton === void 0 ? void 0 : deleteButton.addEventListener("click", this.handleDeleteButtonClick);
        image === null || image === void 0 ? void 0 : image.addEventListener("click", () => {
            this.handleCardClick({ name: this.title, link: this.link });
        });
    }
    // Arma la tarjeta completa (marcado + datos + escuchadores) y la
    // devuelve lista para insertarse en el DOM.
    generateCard() {
        this.element = this.getTemplate();
        const image = this.element.querySelector(".card__image");
        const title = this.element.querySelector(".card__title");
        image.src = this.link;
        image.alt = this.title;
        title.textContent = this.title;
        this.setEventListeners();
        return this.element;
    }
}
//# sourceMappingURL=Card.js.map