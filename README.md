# CONSTY - Construction Management System

> **Professional Construction Project Management Platform**

A modern, full-featured construction management system built with Next.js, React, and Tailwind CSS. CONSTY provides comprehensive tools for managing construction projects, teams, materials, equipment, and budgets.

---

## ✨ Features

### 🏗️ Core Modules
- **Dashboard** - Real-time project statistics and analytics
- **Projects** - Comprehensive project tracking and management
- **Tasks** - Detailed task breakdown and assignment system
- **Team** - Employee and contractor management
- **Materials** - Inventory tracking and supplier management
- **Machines** - Equipment tracking and maintenance scheduling
- **Budget & Expenses** - Financial tracking and budget control
- **Settings** - Live UI customization and preferences

### 🎨 UI/UX Excellence
- **Stunning Landing Page** with scroll-triggered animations
- **Responsive Design** - Mobile-first approach
- **Dark Mode** - Complete dark theme support
- **Animations** - Smooth transitions with Framer Motion
- **Loading States** - Professional skeleton loaders
- **Sweet Alerts** - Beautiful notifications and confirmations
- **Live Customization** - Real-time theme and color adjustments

---

## 🛠️ Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

The application will be available at `http://localhost:3000`

---

## 📁 Project Structure

```
consty/
├── database/              # Database schemas (MySQL & PostgreSQL)
├── src/
│   ├── app/              # Next.js app directory
│   │   ├── dashboard/    # Dashboard page
│   │   ├── projects/     # Projects management
│   │   ├── tasks/        # Tasks management
│   │   ├── team/         # Team management
│   │   ├── materials/    # Materials inventory
│   │   ├── machines/     # Equipment management
│   │   ├── expenses/     # Budget & expenses
│   │   ├── settings/     # Settings page
│   │   └── page.js       # Landing page
│   ├── components/       # Reusable components
│   ├── context/          # React Context for state management
│   ├── data/             # Mock data
│   └── utils/            # Utility functions
├── public/               # Static assets
└── tailwind.config.js    # Tailwind configuration
```

---

## 🎨 Customization

Access **Settings** page to customize:
- **Theme**: Light / Dark mode
- **Primary Color**: Choose from presets or custom color
- **Font Size**: Small / Medium / Large
- **Animations**: Enable / Disable

Settings are automatically saved and persist across sessions.

---

## 🔧 Technologies

- **Next.js 16** - React framework
- **React 19** - UI library
- **Tailwind CSS 4** - Styling
- **Framer Motion** - Animations
- **Recharts** - Data visualization
- **SweetAlert2** - Notifications
- **Lucide React** - Icons

---

## 🗄️ Database

Complete production-grade database schemas are available in the `database/` directory for both MySQL and PostgreSQL.

---

## 📱 Responsive Design

Fully responsive across all devices (mobile, tablet, desktop, large screens).

---

## 📄 License

This project is licensed under the MIT License.

---

<div align="center">

**Built with ❤️ for the Construction Industry**

</div>

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
