
# CampusDesk — Student Registration & Management

A responsive React application for registering and managing student records. Built independently with React function components, props, hooks, and CSS.

## Features
- Register students with client-side form validation
- View student details in a responsive directory
- Search by name, email, phone, course, or academic year
- Edit and delete student records (with delete confirmation)
- Dashboard statistics update automatically
- Records persist in browser `localStorage`
- Responsive layout for desktop, tablet, and mobile

## Tech stack
- React + Vite
- JavaScript (ES6+)
- CSS
- lucide-react icons
- Browser localStorage (no backend required)

## Run locally
1. Install Node.js (LTS).
2. Extract this project and open the folder in VS Code.
3. Open a terminal in the project folder and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build
```bash
npm run build
npm run preview
```

## Validation rules
- Name: at least 2 characters
- Email: valid email format
- Phone: 10-digit Indian mobile number beginning with 6–9
- Course and academic year: required

## GitHub submission
Create a new public GitHub repository, then run these commands from this project folder:

```bash
git init
git add .
git commit -m "Build student registration and management app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/student-management-app.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. Do not upload `node_modules` or secrets.

## Notes
This is a frontend demonstration project. Data is saved only in the current browser on the current device. A production system would use a secure backend, database, authentication, and server-side validation.
