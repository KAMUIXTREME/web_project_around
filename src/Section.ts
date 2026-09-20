export interface ISectionConfig<T> {
  items: T[];
  renderer: (item: T) => void;
}

// Presenta una lista de elementos dentro de un contenedor. No sabe nada
// sobre cómo se construye el marcado de cada elemento: eso se lo entrega
// quien la usa a través de la función renderer (acoplamiento débil).
export class Section<T> {
  private readonly items: T[];
  private readonly renderer: (item: T) => void;
  private readonly containerElement: HTMLElement;

  constructor(config: ISectionConfig<T>, containerSelector: string) {
    this.items = config.items;
    this.renderer = config.renderer;

    const containerElement = document.querySelector<HTMLElement>(
      containerSelector
    );
    if (!containerElement) {
      throw new Error(`No se encontró el contenedor: ${containerSelector}`);
    }
    this.containerElement = containerElement;
  }

  // Renderiza cada elemento de items usando la función renderer.
  public renderItems(): void {
    this.items.forEach((item) => {
      this.renderer(item);
    });
  }

  // Agrega un elemento del DOM ya construido al principio del contenedor.
  public addItem(element: HTMLElement): void {
    this.containerElement.prepend(element);
  }
}
