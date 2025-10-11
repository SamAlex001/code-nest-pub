# CodeNest Code Editor

CodeNest is a modern, lightweight, and feature-rich code editor designed for developers of all levels. With a focus on speed, extensibility, and a seamless user experience. CodeNest empowers you to write, edit, and execute code efficiently across multiple programming languages.

> Stay productive, stay creative, and let CodeNest simplify your coding journey.

## Features

- ``Multi-language Support`` Syntax highlighting and code intelligence for popular languages including Python, JavaScript, Java, C++, and more.
- ``Intuitive User Interface`` Clean, customizable UI with light and dark themes.
- ``Auto-completion & IntelliSense`` Smart code completion, parameter hints, and documentation popups.
- ``Error Checking & Linting`` On-the-fly error detection and code linting for improved code quality.
- ``Responsive Multi-Tab Support`` Easily switch between multiple files on mobile with a smooth tabbed interface.

---

### Upcoming Features

- ``Real-time Collaboration`` Collaborate with teammates in real-time with built-in sharing and editing features.
- ``Integrated Terminal`` Access a powerful terminal within the editor for running commands and scripts.
- ``Version Control Integration`` Seamless integration with Git for source control and version management.
- ``Customizable Keybindings`` Personalize shortcuts to match your workflow.

---

## Installation

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Steps

1. Clone the repository:
    ```bash
    git clone https://github.com/SamAlex001/code-nest-pub.git
    cd code-nest-pub
    ```
    
2. Install dependencies:
- *client*
   ```bash
    cd client
    npm install
    ```
- *api*
    ```bash
    cd api
    npm install 
    ```

3. Start the client side
   ```bash
    npm run dev
    ```

4. Start the development server:
    ```bash
    nodemon server.js
    ```

### Build for Production

```sh
npm run build
# or
yarn build
```

### Preview Production Build

```sh
npm run preview
# or
yarn preview
```

---

### Project Structure

```
code-nest-pub/
├── api/                      # Express backend for code execution
│   ├── server.js
│   ├── package.json
│   └── .env
├── client/                   # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── EditorOutput.jsx
│   │   │   └── EditorOptions.jsx
│   │   ├── pages/
│   │   │   └── CodeEditor.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── constants.js
│   ├── package.json
│   └── vite.config.js
├── .gitignore
├── README.md
```

---

## Technologies Used

- React
- Vite
- Tailwind CSS
- Material UI
- Monaco Editor
- Lucide Icons
- Express.js
- Axios
- Judge0 API
- ESLint

---

## Usage

- Open the editor in your browser or as a desktop app (if packaged).
- That's it, just start coding.

## Accessibility

The project provides basic accessibility features such as semantic HTML, some ARIA labels, keyboard navigation for main controls, and theme support, but does not yet offer comprehensive accessibility coverage.

---

## Contributing

Contributions are welcome!

---

Happy Coding with CodeNest!
