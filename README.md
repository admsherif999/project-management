# Task Management

## Overview
A React-based Task Management application built with Vite, featuring a scalable project structure, centralized design tokens, and reusable components.

## Technologies & Libraries

| Library | Purpose in This Project |
|---|---|
| React | Building the user interface and reusable components. |
| Vite | Running the development server and building the application. |
| React Router DOM | Navigating between application pages. |
| Axios | Communicating with backend APIs and managing HTTP requests. |
| Zustand | Managing global application state. |
| Formik | Managing forms and form submissions. |
| Yup | Validating user input and form data. |
| Tailwind CSS | Styling the application using utility classes and centralized design tokens. |
| React Icons | Providing icons for the application interface. |

## Project Structure

- `assets/` — Images and static assets.
- `components/` — Reusable UI components.
- `pages/` — Application pages.
- `routes/` — Application routing configuration.
- `store/` — Global state management using Zustand.

## Design System

Design tokens are centralized in `src/index.css` using Tailwind CSS theme variables.

These tokens define:
- Colors
- Typography
- Spacing
- Border Radius
- Other reusable design values

All components should use centralized design tokens instead of hardcoded design values.
