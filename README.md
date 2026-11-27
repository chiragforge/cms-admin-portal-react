# CMS Admin Portal

A React frontend for managing CMS reference data. The backend API is supplied separately by the company and is not included in this repository.

## Current frontend

- React with Vite
- React Router for application navigation
- Axios for API requests
- React Hook Form in the country, state, and language add/edit forms
- Country, state, and language list and form screens
- Dashboard with mock statistics

## Run locally

```powershell
npm install
npm run dev
```

Use the separately provided backend when exercising API-connected screens. Do not add backend source, company credentials, API keys, JWT secrets, database connection strings, or `.env` files to this frontend repository.

## Build

```powershell
npm run build
```
