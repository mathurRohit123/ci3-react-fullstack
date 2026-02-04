# React + Vite Frontend: Optimized REST Client

A high-performance React 19 interface built for seamless CRUD operations. This frontend implements modern patterns like **Code Splitting** and **Asynchronous UI Rendering** to ensure a smooth interaction with the CodeIgniter 3 backend.

## 🏗️ Architectural Patterns

### Performance & Optimization
- **Lazy Loading (Code Splitting):** Utilizes `React.lazy()` and `Suspense` for route-based and component-based splitting. This minimizes the initial bundle size and speeds up the First Contentful Paint (FCP).
- **SWC Compilation:** Leverages the SWC compiler for near-instant Hot Module Replacement (HMR) during development.

### UI Architecture
- **Data-Driven Tables:** Implements dynamic table rendering to display REST API payloads, including custom logic for handling file/image URLs returned from the backend.
- **Controlled Forms:** Uses React state to manage complex form inputs, specifically handling `multipart/form-data` for unified text and file uploads via Axios.
- **Conditional Rendering:** Managed UI states for "Loading," "Empty," and "Error" scenarios during API calls.

## 🛠️ Tech Stack
- **Engine:** React 19 & Vite 6
- **HTTP Client:** [Axios](https://axios-http.com) (Centralized in `src/api/api.js`)
- **Styling:** [Tailwind CSS](https://tailwindcss.com) (Configuration initialized)
- **Icons/UI:** (Add your icon library here, e.g., Lucide or FontAwesome)

## 📡 API Integration Strategy
The application consumes a decoupled REST API. Every request is piped through a pre-configured Axios instance that automatically handles:
1. Base URL injection from `.env`.
2. Header management for JSON and File streams.

## 📂 Project Structure

```text
src/
├── api/             # Axios instance & REST service calls
├── pages/           # Lazy-loaded Table, Form elements
├── components/      # Has the modal for viewing files uploaded by the user
├── App.jsx          # Main Entry with Suspense boundaries
└── main.jsx         # React 19 Client Root

All you need is to apply your creativity for UI and the proficiency of tailwindcss 