// Responsable únicamente de leer y escribir la información del perfil
// visible en la página (nombre y descripción).
export class UserInfo {
    constructor(selectors) {
        this.nameElement = document.querySelector(selectors.nameSelector);
        this.descriptionElement = document.querySelector(selectors.descriptionSelector);
    }
    getUserInfo() {
        var _a, _b;
        return {
            name: (_a = this.nameElement.textContent) !== null && _a !== void 0 ? _a : "",
            description: (_b = this.descriptionElement.textContent) !== null && _b !== void 0 ? _b : "",
        };
    }
    setUserInfo(data) {
        this.nameElement.textContent = data.name;
        this.descriptionElement.textContent = data.description;
    }
}
//# sourceMappingURL=UserInfo.js.map