# API Integration Guide for CONSTY

## Overview

This guide explains how to connect your CONSTY front-end to a real backend API. The application is currently using mock data from `src/data/mockData.js`, which can be easily swapped with real API calls.

## Quick Start

### 1. Create API Client

Create `src/utils/api.js`:

```javascript
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

class ApiClient {
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const config = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    };

    // Add auth token if available
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Projects
  getProjects() {
    return this.request('/projects');
  }

  getProject(id) {
    return this.request(`/projects/${id}`);
  }

  createProject(data) {
    return this.request('/projects', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  updateProject(id, data) {
    return this.request(`/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  deleteProject(id) {
    return this.request(`/projects/${id}`, {
      method: 'DELETE',
    });
  }

  // Tasks
  getTasks() {
    return this.request('/tasks');
  }

  createTask(data) {
    return this.request('/tasks', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Team Members
  getTeamMembers() {
    return this.request('/team');
  }

  // Materials
  getMaterials() {
    return this.request('/materials');
  }

  // Machines
  getMachines() {
    return this.request('/machines');
  }

  // Expenses
  getExpenses() {
    return this.request('/expenses');
  }

  createExpense(data) {
    return this.request('/expenses', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Dashboard Stats
  getDashboardStats() {
    return this.request('/dashboard/stats');
  }
}

export const api = new ApiClient();
```

### 2. Create Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### 3. Update Pages to Use API

#### Example: Projects Page

**Before (Mock Data):**
```javascript
import { mockProjects } from '@/data/mockData';

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setProjects(mockProjects);
      setLoading(false);
    }, 600);
  }, []);
}
```

**After (Real API):**
```javascript
import { api } from '@/utils/api';
import { showErrorAlert } from '@/utils/alerts';

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const data = await api.getProjects();
      setProjects(data);
    } catch (error) {
      showErrorAlert('Error', 'Failed to load projects');
    } finally {
      setLoading(false);
    }
  };
}
```

## Page-by-Page Integration

### Dashboard (`/dashboard`)

```javascript
const loadDashboardData = async () => {
  try {
    const [stats, projects, tasks] = await Promise.all([
      api.getDashboardStats(),
      api.getProjects(),
      api.getTasks(),
    ]);
    
    setStats(stats);
    setProjects(projects);
    setTasks(tasks);
  } catch (error) {
    showErrorAlert('Error', 'Failed to load dashboard data');
  }
};
```

### Projects (`/projects`)

```javascript
// GET all projects
const projects = await api.getProjects();

// CREATE new project
const handleCreateProject = async (formData) => {
  try {
    await api.createProject(formData);
    showSuccessAlert('Success', 'Project created successfully');
    loadProjects(); // Refresh list
  } catch (error) {
    showErrorAlert('Error', 'Failed to create project');
  }
};

// UPDATE project
const handleUpdateProject = async (id, formData) => {
  try {
    await api.updateProject(id, formData);
    showSuccessAlert('Success', 'Project updated successfully');
    loadProjects();
  } catch (error) {
    showErrorAlert('Error', 'Failed to update project');
  }
};

// DELETE project
const handleDeleteProject = async (id) => {
  const result = await showConfirmDialog(
    'Delete Project',
    'Are you sure you want to delete this project?'
  );
  
  if (result.isConfirmed) {
    try {
      await api.deleteProject(id);
      showSuccessAlert('Success', 'Project deleted successfully');
      loadProjects();
    } catch (error) {
      showErrorAlert('Error', 'Failed to delete project');
    }
  }
};
```

### Tasks (`/tasks`)

```javascript
const loadTasks = async () => {
  const data = await api.getTasks();
  setTasks(data);
};

const handleCreateTask = async (formData) => {
  await api.createTask(formData);
  loadTasks();
};
```

### Team (`/team`)

```javascript
const loadTeamMembers = async () => {
  const data = await api.getTeamMembers();
  setTeamMembers(data);
};
```

## Expected API Response Formats

### Projects

```json
{
  "id": 1,
  "project_code": "PRJ-2025-001",
  "name": "Skyline Tower Construction",
  "description": "High-rise commercial building",
  "client_id": 1,
  "client_name": "Metro Realty Corp",
  "project_manager_id": 1,
  "project_manager_name": "John Anderson",
  "status": "active",
  "priority": "high",
  "total_budget": 15000000,
  "current_spent": 8500000,
  "completion_percentage": 56,
  "start_date": "2024-03-15",
  "planned_end_date": "2026-09-30",
  "location": "Downtown District, New York",
  "team_size": 45
}
```

### Tasks

```json
{
  "id": 1,
  "project_id": 1,
  "project_name": "Skyline Tower Construction",
  "name": "Foundation Excavation",
  "description": "Complete excavation work",
  "status": "in_progress",
  "priority": "high",
  "assigned_to_user_id": 5,
  "assigned_to": "Robert Martinez",
  "planned_start_date": "2024-03-20",
  "planned_end_date": "2024-05-15",
  "completion_percentage": 65
}
```

### Dashboard Stats

```json
{
  "totalProjects": 5,
  "activeProjects": 2,
  "completedProjects": 1,
  "totalBudget": 67000000,
  "totalSpent": 28000000,
  "teamMembers": 117,
  "activeTasks": 156,
  "completedTasks": 89,
  "materialsInStock": 42,
  "machinesAvailable": 18,
  "recentActivities": [...]
}
```

## Error Handling

### Create Error Boundary

```javascript
// src/components/ErrorBoundary.js
'use client';

import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Something went wrong</h1>
            <button
              onClick={() => this.setState({ hasError: false })}
              className="px-6 py-2 bg-primary-600 text-white rounded-lg"
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
```

## Authentication

### Add Auth Context

```javascript
// src/context/AuthContext.js
'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { api } from '@/utils/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem('authToken');
    if (token) {
      try {
        const userData = await api.request('/auth/me');
        setUser(userData);
      } catch (error) {
        localStorage.removeItem('authToken');
      }
    }
    setLoading(false);
  };

  const login = async (email, password) => {
    const data = await api.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    
    localStorage.setItem('authToken', data.token);
    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
```

## Loading States

Use the existing `LoadingSkeleton` component:

```javascript
if (loading) {
  return <LoadingSkeleton type="stats" />;
}
```

## Real-time Updates

### Using WebSockets

```javascript
// src/utils/websocket.js
class WebSocketClient {
  constructor() {
    this.ws = null;
    this.listeners = new Map();
  }

  connect() {
    this.ws = new WebSocket('ws://localhost:8000/ws');
    
    this.ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      this.notify(data.type, data.payload);
    };
  }

  subscribe(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event).push(callback);
  }

  notify(event, data) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).forEach(callback => callback(data));
    }
  }
}

export const ws = new WebSocketClient();
```

## File Uploads

```javascript
const handleFileUpload = async (file) => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${API_BASE_URL}/upload`, {
    method: 'POST',
    body: formData,
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
    },
  });

  return await response.json();
};
```

## Pagination

```javascript
const [page, setPage] = useState(1);
const [totalPages, setTotalPages] = useState(1);

const loadProjects = async (pageNum = 1) => {
  const data = await api.request(`/projects?page=${pageNum}&limit=10`);
  setProjects(data.items);
  setTotalPages(data.totalPages);
  setPage(pageNum);
};
```

## Search & Filtering

```javascript
const [filters, setFilters] = useState({
  search: '',
  status: 'all',
  priority: 'all',
});

const loadProjects = async () => {
  const params = new URLSearchParams();
  if (filters.search) params.append('search', filters.search);
  if (filters.status !== 'all') params.append('status', filters.status);
  if (filters.priority !== 'all') params.append('priority', filters.priority);

  const data = await api.request(`/projects?${params.toString()}`);
  setProjects(data);
};

useEffect(() => {
  const debounce = setTimeout(() => {
    loadProjects();
  }, 500);
  
  return () => clearTimeout(debounce);
}, [filters]);
```

## Testing

```javascript
// Mock API for testing
jest.mock('@/utils/api', () => ({
  api: {
    getProjects: jest.fn(() => Promise.resolve(mockProjects)),
    createProject: jest.fn(() => Promise.resolve({ id: 1 })),
  }
}));
```

## Environment-Specific Configuration

```javascript
// config/api.config.js
export const apiConfig = {
  development: {
    baseURL: 'http://localhost:8000/api',
    timeout: 10000,
  },
  production: {
    baseURL: 'https://api.consty.com',
    timeout: 30000,
  },
};

export const getApiConfig = () => {
  const env = process.env.NODE_ENV || 'development';
  return apiConfig[env];
};
```

## Summary

To integrate with your backend:

1. ✅ Create API client (`src/utils/api.js`)
2. ✅ Add environment variables (`.env.local`)
3. ✅ Replace mock data imports with API calls
4. ✅ Add error handling
5. ✅ Implement authentication
6. ✅ Test thoroughly
7. ✅ Deploy!

Your front-end is structured to make this integration seamless. All mock data can be replaced without changing any UI code.

---

**Ready for Backend Integration! 🚀**
