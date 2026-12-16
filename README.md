# My Todo List

A responsive task management app built with React. Users can sign in, organize tasks, and track their progress.

## Features

- Sign in and sign out
- Protected Todos and Profile pages
- Add tasks and edit task titles
- Mark tasks complete or active
- Search tasks by title
- Sort tasks by creation date or title
- Filter tasks by completion status
- Browse tasks with pagination
- View task statistics on the Profile page
- Responsive layout for desktop and mobile

## Technologies Used

- React
- JavaScript
- React Router
- Vite
- CSS Modules
- Task API

## Screenshots

### Desktop

![Todos page on desktop](screenshots/desktop.png)

### Mobile

![Todos page on mobile](screenshots/mobile.png)

## Getting Started

### Prerequisites

Install Node.js and npm. Access to the task API and a valid account are also required.

### Installation

1. Clone this repository and open the project folder.
2. Install the dependencies:

   ```bash
   npm install
   ```

3. Create a local `.env` file and set `VITE_TARGET` to the backend URL provided for this project:

   ```env
   VITE_TARGET=your-backend-url
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown in the terminal and sign in.

The Vite development proxy forwards `/api` requests to the configured backend.

## Available Scripts

- `npm run dev` starts the development server.
- `npm run build` creates the production build in `dist`.
- `npm run preview` previews the production build locally.
- `npm run lint` runs ESLint.

## Design Decisions

The interface uses a light background, white content panels, and purple action buttons. CSS Modules organize the styles. The layout adapts to smaller screens, and interactive controls have visible keyboard focus indicators.

Task titles are trimmed before submission. Empty titles and titles longer than 120 characters are rejected.

## Deployment

The app currently runs locally. A public deployment would require a production configuration for `/api` requests.

## Future Improvements

- Add task deletion
- Add automated tests for important user flows
- Configure the production API and publish a live demo

## License

No license has been assigned to this project.

## Contact

[Sonia Samani on GitHub](https://github.com/soniasamani)