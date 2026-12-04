# CareWell Clinic

A responsive multi-speciality clinic website built with React and Vite. CareWell Clinic helps patients explore medical departments, find doctors, learn about healthcare services, and request appointments through a simple and user-friendly interface.

## Features

- Responsive design for desktop, tablet, and mobile.
- Browse medical departments and their details.
- Search and explore doctors.
- View individual doctor profiles.
- Multi-step appointment booking form.
- Appointment form validation.
- Doctor availability and OPD information.
- About and Contact pages.
- Health Blog with individual blog details.
- Custom 404 Not Found page.
- Reusable Navbar and Footer components.

## Pages

- Home
- About Us
- Doctors
- Doctor Profile
- Departments
- Department Details
- Book Appointment
- Contact Us
- Health Blog
- Blog Details
- 404 Not Found

## Tech Stack

- React.js
- Vite
- JavaScript
- CSS3
- React Router DOM
- Tailwind CSS

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/jayshrinayke-oss/msg-carewell-clinic-template.git
```

### 2. Open the project folder

```bash
cd msg-carewell-clinic-template
```

If your React application is inside `carewell-app`, run:

```bash
cd carewell-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### 5. Create production build

```bash
npm run build
```

## Project Structure

```text
carewell-app/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── pages/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Customization

- Update doctor information in `src/data/doctors.js`.
- Update department information in `src/data/departments.js`.
- Update page content inside `src/pages/`.
- Update shared Navbar and Footer inside `src/components/`.
- Modify global styles in `src/index.css` and `src/App.css`.

## Image Credits

Images used in this project should be credited to their respective original sources. Add the source URLs and creator details here before final submission.

## Deployment

This project can be deployed using Netlify or Vercel.

Build command: `npm run build`

Publish directory: `dist`

## Project Information

- Project Name: CareWell Clinic
- Version: 1.0.0
- Category: Medical & Clinic
- Type: Multi-page React Website

