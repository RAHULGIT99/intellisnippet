# Frontend (React)

This React app is extended with simple Event Management UI components.

Install
- cd my-react-app
- npm install

Environment
- Create `.env.local` and set `REACT_APP_API_URL` to backend API (default http://localhost:5000/api)

Notes
- This scaffold uses Zustand for state management and dayjs for timezone handling.
- Tailwind classes are referenced in components; you can optionally integrate Tailwind into the project for full styling.

Authentication
- Backend seed creates a sample user: username `admin` / password `password` (run `node server-modular/seed.js`)
- Use the app login page to authenticate. The app stores JWT in localStorage and sends it in Authorization header automatically.

