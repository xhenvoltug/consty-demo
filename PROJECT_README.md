# CONSTY - Construction Management System

![CONSTY Logo](https://img.shields.io/badge/CONSTY-Construction%20Management-0ea5e9?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-16.0.4-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)

A modern, production-grade construction management platform built with Next.js, React, and Tailwind CSS. Features stunning animations, comprehensive project tracking, and real-time team collaboration tools.

## ✨ Features

### 🏗️ **Core Functionality**
- **Project Management** - Comprehensive project tracking with budgets, timelines, and progress monitoring
- **Task Management** - Detailed task breakdown with assignments, priorities, and deadlines
- **Team Collaboration** - Team member management with role-based assignments
- **Resource Management** - Materials and equipment tracking with inventory management
- **Budget Control** - Expense tracking with category-based budget allocation
- **Real-time Dashboard** - Live statistics and project insights
- **Audit Trails** - Complete activity logging for all major operations

### 🎨 **UI/UX Excellence**
- **Stunning Landing Page** - Professional sales-focused design with animated flow diagrams
- **Dark Mode** - Full dark mode support with smooth transitions
- **Responsive Design** - Mobile-first approach, works perfectly on all devices
- **Smooth Animations** - Framer Motion powered animations and micro-interactions
- **Loading Skeletons** - Professional loading states for better UX
- **Sweet Alerts** - Beautiful alerts and confirmations
- **Live Customization** - Real-time theme and UI customization from settings

### ⚡ **Technical Highlights**
- **Next.js 16** - Latest Next.js with App Router
- **React 19** - Modern React with Server Components
- **Tailwind CSS 4** - Latest Tailwind for styling
- **Framer Motion** - Smooth animations and transitions
- **SweetAlert2** - Beautiful alert dialogs
- **Lucide Icons** - Modern icon library
- **Context API** - Efficient state management
- **Mock Data Layer** - Easy to connect to real APIs later

## 📁 Project Structure

```
consty/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── dashboard/          # Dashboard page
│   │   ├── projects/           # Projects management
│   │   ├── tasks/              # Tasks management
│   │   ├── team/               # Team members
│   │   ├── materials/          # Materials inventory
│   │   ├── machines/           # Equipment management
│   │   ├── expenses/           # Budget & expenses
│   │   ├── settings/           # App settings
│   │   ├── layout.js           # Root layout
│   │   ├── page.js             # Landing page
│   │   └── globals.css         # Global styles
│   ├── components/             # Reusable components
│   │   ├── Header.js           # Navigation header
│   │   ├── Sidebar.js          # Sidebar navigation
│   │   └── LoadingSkeleton.js  # Loading components
│   ├── context/                # React Context
│   │   └── AppContext.js       # Global app state
│   ├── data/                   # Mock data
│   │   └── mockData.js         # All mock data
│   └── utils/                  # Utility functions
│       ├── alerts.js           # Alert helpers
│       └── helpers.js          # Format & helper functions
├── database/                   # Database schemas
│   ├── schema_mysql.sql        # MySQL schema
│   ├── schema_postgresql.sql   # PostgreSQL schema
│   └── README.md               # Database documentation
├── public/                     # Static assets
├── tailwind.config.js          # Tailwind configuration
├── next.config.mjs             # Next.js configuration
├── postcss.config.mjs          # PostCSS configuration
└── package.json                # Dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd consty
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📱 Pages Overview

### Landing Page (`/`)
- **Professional pitch** with animated statistics
- **Feature showcase** with hover effects
- **Project lifecycle** visualization
- **CTA sections** for conversions
- **Responsive design** for all devices

### Dashboard (`/dashboard`)
- **Live statistics** - Active projects, tasks, budget utilization
- **Project overview** - Active projects with progress bars
- **Recent tasks** - Latest task updates
- **Activity feed** - Real-time system activities
- **Animated cards** with smooth transitions

### Projects (`/projects`)
- **Project cards** with status indicators
- **Search & filter** by status, client, location
- **Budget tracking** - Visual budget utilization
- **Progress monitoring** - Completion percentages
- **Priority badges** - Quick priority identification

### Tasks (`/tasks`)
- **Task list** with status and priority
- **Assignment tracking** - See who's responsible
- **Deadline monitoring** - Visual date indicators
- **Project association** - Linked to projects
- **Filter & search** capabilities

### Team (`/team`)
- **Team member cards** with roles
- **Department organization**
- **Project assignments** count
- **Contact information**
- **Status indicators** (active/inactive)

### Materials (`/materials`)
- **Inventory tracking** - Current stock levels
- **Low stock alerts** - Reorder notifications
- **Category organization**
- **Supplier information**
- **Price tracking**

### Machines (`/machines`)
- **Equipment catalog** - All machinery
- **Availability status** - In use, available, maintenance
- **Maintenance schedules** - Due dates
- **Usage rates** - Hourly costs
- **Project assignments**

### Expenses (`/expenses`)
- **Expense tracking** - All project costs
- **Budget categories** - Organized spending
- **Payment status** - Paid, pending, cancelled
- **Visual charts** - Budget allocation
- **Export capabilities**

### Settings (`/settings`)
- **Theme toggle** - Light/Dark mode
- **Color customization** - Multiple color presets
- **Font size** - Small, Medium, Large
- **Animation control** - Enable/disable animations
- **Real-time preview** - See changes instantly
- **Persistent settings** - Saved to localStorage

## 🎨 Design System

### Colors
- **Primary**: Sky Blue (#0ea5e9) - Customizable
- **Secondary**: Purple (#d946ef)
- **Success**: Green
- **Warning**: Orange
- **Error**: Red
- **Info**: Blue

### Typography
- **Font**: Inter (Google Fonts)
- **Sizes**: Small (14px), Medium (16px), Large (18px)
- **Weights**: Regular (400), Medium (500), Semibold (600), Bold (700)

### Spacing
- Consistent spacing scale (4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px)

### Components
- Rounded corners (8px, 12px, 16px)
- Shadows (sm, md, lg, xl)
- Transitions (200ms, 300ms, 500ms)

## 🔧 Customization

### Adding New Pages
1. Create folder in `src/app/[page-name]/`
2. Add `page.js` and `layout.js`
3. Use dashboard layout for consistency
4. Add route to sidebar in `src/components/Sidebar.js`

### Connecting to Real API
1. Replace mock data imports in pages
2. Create API client in `src/utils/api.js`
3. Use async/await for data fetching
4. Add loading states
5. Handle errors gracefully

### Custom Themes
1. Go to Settings page
2. Choose from 6 color presets
3. Or add custom colors in `src/app/settings/page.js`
4. Colors saved to localStorage

## 📦 Dependencies

### Core
- **next** (16.0.4) - React framework
- **react** (19.2.0) - UI library
- **react-dom** (19.2.0) - React DOM

### UI & Styling
- **tailwindcss** (4.0) - Utility-first CSS
- **framer-motion** (11.11.17) - Animations
- **lucide-react** (0.462.0) - Icons
- **sweetalert2** (11.14.5) - Alerts

### Utilities
- **date-fns** (4.1.0) - Date formatting
- **recharts** (2.15.0) - Charts
- **clsx** (2.1.1) - Class names

## 🗄️ Database

The project includes production-ready database schemas:

### MySQL Schema
- 32 tables
- 50+ foreign key constraints
- 100+ indexes
- Complete audit trails

### PostgreSQL Schema
- Same structure as MySQL
- Custom ENUM types
- Trigger-based timestamps
- Comprehensive comments

See `/database/README.md` for detailed documentation.

## 🌐 Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📝 License
Copyright © 2025 CONSTY. All rights reserved.

## 🤝 Contributing
This is a demo/template project. Feel free to fork and customize for your needs.

## 📧 Support
For questions or support, please open an issue in the repository.

---

**Built with ❤️ using Next.js, React, and Tailwind CSS**
