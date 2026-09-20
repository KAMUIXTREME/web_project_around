export interface IUserInfoSelectors {
  nameSelector: string;
  descriptionSelector: string;
}

export interface IUserInfoData extends Record<string, string> {
  name: string;
  description: string;
}

// Responsable únicamente de leer y escribir la información del perfil
// visible en la página (nombre y descripción).
export class UserInfo {
  private readonly nameElement: HTMLElement;
  private readonly descriptionElement: HTMLElement;

  constructor(selectors: IUserInfoSelectors) {
    this.nameElement = document.querySelector(
      selectors.nameSelector
    ) as HTMLElement;
    this.descriptionElement = document.querySelector(
      selectors.descriptionSelector
    ) as HTMLElement;
  }

  public getUserInfo(): IUserInfoData {
    return {
      name: this.nameElement.textContent ?? "",
      description: this.descriptionElement.textContent ?? "",
    };
  }

  public setUserInfo(data: IUserInfoData): void {
    this.nameElement.textContent = data.name;
    this.descriptionElement.textContent = data.description;
  }
}
