import { FormValidator } from "./FormValidator.js";
import { Card, ICardData } from "./Card.js";
import { Section } from "./Section.js";
import { PopupWithImage } from "./PopupWithImage.js";
import { PopupWithForm } from "./PopupWithForm.js";
import { UserInfo, IUserInfoData } from "./UserInfo.js";
import {
  defaultFormConfig,
  cardTemplateSelector,
  initialCards,
} from "./utils/constants.js";

// Datos que envía el formulario "Nuevo lugar".
interface INewCardFormData extends Record<string, string> {
  "place-name": string;
  link: string;
}

// --- Perfil ---

const userInfo = new UserInfo({
  nameSelector: ".profile__title",
  descriptionSelector: ".profile__description",
});

// --- Popup de imagen ampliada ---

const imagePopup = new PopupWithImage("#image-popup");
imagePopup.setEventListeners();

function handleCardClick(data: ICardData): void {
  imagePopup.open(data);
}

// --- Tarjetas ---

function createCard(data: ICardData): HTMLElement {
  const card = new Card(data, cardTemplateSelector, handleCardClick);
  return card.generateCard();
}

const cardSection = new Section<ICardData>(
  {
    items: initialCards,
    renderer: (item) => {
      cardSection.addItem(createCard(item));
    },
  },
  ".cards__list"
);

cardSection.renderItems();

// --- Popup y validación: "Editar perfil" ---

const editProfilePopup = new PopupWithForm<IUserInfoData>(
  "#edit-popup",
  (data) => {
    userInfo.setUserInfo(data);
    editProfilePopup.close();
  }
);
editProfilePopup.setEventListeners();

const editProfileForm = document.querySelector(
  "#edit-profile-form"
) as HTMLFormElement;
const editProfileFormValidator = new FormValidator(
  defaultFormConfig,
  editProfileForm
);
editProfileFormValidator.enableValidation();

const nameInput = document.querySelector("#name-input") as HTMLInputElement;
const descriptionInput = document.querySelector(
  "#description-input"
) as HTMLInputElement;
const profileEditButton = document.querySelector(
  ".profile__edit-button"
) as HTMLButtonElement;

profileEditButton.addEventListener("click", () => {
  const currentData = userInfo.getUserInfo();
  nameInput.value = currentData.name;
  descriptionInput.value = currentData.description;
  editProfileFormValidator.resetValidation();
  editProfilePopup.open();
});

// --- Popup y validación: "Agregar tarjeta" ---

const newCardPopup = new PopupWithForm<INewCardFormData>(
  "#new-card-popup",
  (data) => {
    const newCardData: ICardData = {
      name: data["place-name"],
      link: data.link,
    };
    cardSection.addItem(createCard(newCardData));
    newCardPopup.close();
  }
);
newCardPopup.setEventListeners();

const newCardForm = document.querySelector(
  "#new-card-form"
) as HTMLFormElement;
const newCardFormValidator = new FormValidator(
  defaultFormConfig,
  newCardForm
);
newCardFormValidator.enableValidation();

const addCardButton = document.querySelector(
  ".profile__add-button"
) as HTMLButtonElement;

addCardButton.addEventListener("click", () => {
  newCardFormValidator.resetValidation();
  newCardPopup.open();
});
