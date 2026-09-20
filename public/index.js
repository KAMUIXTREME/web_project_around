import { FormValidator } from "./FormValidator.js";
import { Card } from "./Card.js";
import { Section } from "./Section.js";
import { PopupWithImage } from "./PopupWithImage.js";
import { PopupWithForm } from "./PopupWithForm.js";
import { UserInfo } from "./UserInfo.js";
import { defaultFormConfig, cardTemplateSelector, initialCards, } from "./utils/constants.js";
// --- Perfil ---
const userInfo = new UserInfo({
    nameSelector: ".profile__title",
    descriptionSelector: ".profile__description",
});
// --- Popup de imagen ampliada ---
const imagePopup = new PopupWithImage("#image-popup");
imagePopup.setEventListeners();
function handleCardClick(data) {
    imagePopup.open(data);
}
// --- Tarjetas ---
function createCard(data) {
    const card = new Card(data, cardTemplateSelector, handleCardClick);
    return card.generateCard();
}
const cardSection = new Section({
    items: initialCards,
    renderer: (item) => {
        cardSection.addItem(createCard(item));
    },
}, ".cards__list");
cardSection.renderItems();
// --- Popup y validación: "Editar perfil" ---
const editProfilePopup = new PopupWithForm("#edit-popup", (data) => {
    userInfo.setUserInfo(data);
    editProfilePopup.close();
});
editProfilePopup.setEventListeners();
const editProfileForm = document.querySelector("#edit-profile-form");
const editProfileFormValidator = new FormValidator(defaultFormConfig, editProfileForm);
editProfileFormValidator.enableValidation();
const nameInput = document.querySelector("#name-input");
const descriptionInput = document.querySelector("#description-input");
const profileEditButton = document.querySelector(".profile__edit-button");
profileEditButton.addEventListener("click", () => {
    const currentData = userInfo.getUserInfo();
    nameInput.value = currentData.name;
    descriptionInput.value = currentData.description;
    editProfileFormValidator.resetValidation();
    editProfilePopup.open();
});
// --- Popup y validación: "Agregar tarjeta" ---
const newCardPopup = new PopupWithForm("#new-card-popup", (data) => {
    const newCardData = {
        name: data["place-name"],
        link: data.link,
    };
    cardSection.addItem(createCard(newCardData));
    newCardPopup.close();
});
newCardPopup.setEventListeners();
const newCardForm = document.querySelector("#new-card-form");
const newCardFormValidator = new FormValidator(defaultFormConfig, newCardForm);
newCardFormValidator.enableValidation();
const addCardButton = document.querySelector(".profile__add-button");
addCardButton.addEventListener("click", () => {
    newCardFormValidator.resetValidation();
    newCardPopup.open();
});
//# sourceMappingURL=index.js.map