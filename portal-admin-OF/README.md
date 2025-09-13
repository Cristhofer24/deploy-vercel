# OptiFace Admin Portal

## Estructura del Proyecto

```
src/
├── assets/      # Recursos estáticos
├── components/  # Componentes reutilizables
├── config/      # Configuración centralizada
├── icons/       # Iconos
├── layouts/     # Layouts de página
├── pages/       # Páginas de la aplicación
├── services/    # Servicios y lógica de negocio
├── styles/      # Estilos globales
└── type/        # Definiciones de tipos TypeScript
```

## Configuración

1. Copia el archivo `.env.example` a `.env`:
```bash
cp .env.example .env
```

2. Configura las variables de entorno en el archivo `.env`:
- `PUBLIC_API_URL`: URL base de la API
- `RESEND_API_KEY`: Clave API de Resend para el servicio de email
- `AUTH_TOKEN_KEY`: Clave para almacenar el token de autenticación

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

## Construcción

```bash
npm run build
```

## Características

- Autenticación de usuarios
- Envío de correos electrónicos
- Interfaz moderna con Tailwind CSS
- Tipado fuerte con TypeScript
- Arquitectura modular y mantenible

## Servicios

### AuthService
- `loginUser`: Iniciar sesión
- `logoutUser`: Cerrar sesión
- `getCurrentUser`: Obtener usuario actual

### EmailService
- `sendEmail`: Enviar correo electrónico

## Manejo de Errores

El proyecto implementa un sistema centralizado de manejo de errores a través de `ErrorService`. Todos los errores son tipados y manejados de manera consistente.

## Contribución

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

```sh
npm create astro@latest -- --template basics
```

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/withastro/astro/tree/latest/examples/basics)
[![Open with CodeSandbox](https://assets.codesandbox.io/github/button-edit-lime.svg)](https://codesandbox.io/p/sandbox/github/withastro/astro/tree/latest/examples/basics)
[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/withastro/astro?devcontainer_path=.devcontainer/basics/devcontainer.json)

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

![just-the-basics](https://github.com/withastro/astro/assets/2244813/a0a5533c-a856-4198-8470-2d67b1d7c554)

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src/
│   ├── layouts/
│   │   └── Layout.astro
│   └── pages/
│       └── index.astro
└── package.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
