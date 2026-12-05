# MADOX – Optical Store Management System

MADOX is a web-based management system designed to streamline and organize the daily operations of optical stores.

The platform centralizes patient records, optical prescriptions, order management, and user administration in one place, providing an intuitive and responsive interface for efficient business management.

Live Application: MADOX – Optical Store Management

## Badges

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Database-3FCF8E?logo=supabase&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-Deployment-000000?logo=vercel&logoColor=white)
## Features

- **Authentication:** Secure login with email and password, including Google OAuth authentication.
- **User Management:** Create, manage, and administer system users.
- **Patient Management:** Register, update, search, and manage patient information.
- **Optical History:** Store and manage patients' optical prescriptions and examination records.
- **Order Management:** Create, update, track, and manage optical orders and their statuses.
- **Patient Information:** Store personal details, including identification number, contact information, and age.
- **PDF Generation:** Generate printable patient records and reports.
- **Responsive Design:** Adaptable interface for desktop, tablet, and mobile devices.
- **User Profiles:** Manage user profile information.
## Tech Stack

**Frontend**
- React 18
- TypeScript
- Vite
- Tailwind CSS 4
- React Router DOM 7

**Backend and Database**
- Supabase
- PostgreSQL
- Supabase Authentication
- Supabase Edge Functions

**HTTP Client**
- Axios

**Deployment**
- Vercel
## Installation

Clone the repository:

```bash
git clone https://github.com/migayalach/maddox-optic
```

Install the dependencies:
```bash
npm install
```

Supabase Setup

MADOX uses Supabase for database management and authentication. You need a Supabase project configured with the required database tables, authentication settings, and environment variables.

See the Environment Variables section to configure your Supabase credentials.

## Environment Variables

Create a `.env` file in the root directory of the project and add the following variables:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_key
```
## Run Locally

Start the development server:

```bash
npm run dev
```
