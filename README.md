# Around the U.S. (SPRINT 8 - CODIGO LIMPIO POO Y DE CONFIANZA CON TYPESCRIPT)

Página web que muestra el perfil de un explorador y una galería de lugares
turísticos de Estados Unidos, donde el usuario puede editar su perfil,
agregar nuevas fotografías, darles "me gusta", eliminarlas y verlas en una
vista ampliada.

Este proyecto nació en el Sprint 6 como una página construida con
JavaScript puro. En el Sprint 8 se refactorizó por completo aplicando
Programación Orientada a Objetos (POO) y TypeScript: toda la lógica que
antes vivía en funciones sueltas ahora está organizada en clases con una
única responsabilidad cada una, y el código está tipado para detectar
errores antes de que lleguen al navegador.

## Funcionalidad

- **Tarjetas dinámicas**: cada tarjeta se genera a partir de la clase
  `Card`, que clona una plantilla `<template>` y le agrega sus propios
  datos y escuchadores de eventos.
- **Editar perfil**: un modal permite cambiar el nombre y la descripción
  del perfil, gestionado por `UserInfo` (lectura/escritura de los datos) y
  `PopupWithForm` (la ventana y el formulario).
- **Agregar tarjeta**: un modal con formulario crea una tarjeta nueva que
  aparece de inmediato al principio de la galería.
- **Me gusta / Eliminar**: cada tarjeta administra su propio estado de
  "me gusta" y puede eliminarse a sí misma del DOM.
- **Vista ampliada**: `PopupWithImage` muestra la foto en grande junto con
  su título al hacer clic en cualquier tarjeta.
- **Validación de formularios**: la clase `FormValidator` valida cada
  campo mientras el usuario escribe, usando la Constraint Validation API
  nativa del navegador, y activa/desactiva el botón de envío según
  corresponda.
- **Cerrar ventanas emergentes**: cualquier modal (clase `Popup` y sus
  hijas) puede cerrarse con el botón "X", haciendo clic fuera de él o
  presionando la tecla Esc.

Toda esta información vive únicamente en el navegador: al recargar la
página, los cambios se pierden, ya que el proyecto no está conectado a un
servidor.

## Tecnologías y técnicas utilizadas

- HTML5 semántico, con un elemento `<template>` para las tarjetas
- CSS3 con metodología BEM, dividido en archivos independientes por bloque
- **TypeScript** con Programación Orientada a Objetos:
  - `Card`, `Section`, `UserInfo`, `FormValidator`: clases con una sola
    responsabilidad cada una (encapsulamiento)
  - `Popup` como clase padre, con `PopupWithImage` y `PopupWithForm` como
    clases hijas (herencia y polimorfismo del método `open()`)
  - Acoplamiento débil: ninguna clase instancia a otra directamente; se
    comunican mediante funciones de callback (`handleCardClick`,
    `renderer`, `handleFormSubmit`)
  - Interfaces y genéricos (`Section<T>`, `PopupWithForm<T>`) para tipar
    los datos que maneja cada clase
- Compilación con el compilador oficial de TypeScript (`tsc`), sin bundler

## Estructura del proyecto

```
├── src/                          # Código fuente en TypeScript
│   ├── Card.ts
│   ├── Section.ts
│   ├── FormValidator.ts
│   ├── Popup.ts
│   ├── PopupWithImage.ts
│   ├── PopupWithForm.ts
│   ├── UserInfo.ts
│   ├── index.ts                  # Crea las instancias y conecta los eventos
│   └── utils/
│       └── constants.ts          # defaultFormConfig y datos iniciales
├── public/                       # Todo lo que se sirve al navegador
│   ├── index.html
│   ├── index.js                  # Generado por tsc a partir de src/index.ts
│   ├── pages/index.css
│   ├── blocks/                   # Un archivo CSS por componente (BEM)
│   ├── images/
│   └── vendor/                   # Fuentes y normalize.css de terceros
├── tsconfig.json
└── package.json
```

## Cómo compilar y ver el proyecto

1. Instala las dependencias de desarrollo (solo TypeScript):
   ```
   npm install
   ```
2. Compila el código fuente de `src/` hacia `public/`:
   ```
   npm run build
   ```
   (usa `npm run watch` mientras programas, para recompilar automáticamente)
3. Sirve la carpeta `public/` con un servidor local (los módulos ES no
   funcionan abriendo el archivo directamente con `file://`), por ejemplo:
   ```
   npx serve public
   ```
   o publícala con GitHub Pages apuntando a `public/`.

## Proyecto publicado

[Agrega aquí el enlace a tu proyecto en GitHub Pages]
