-- ========================================================================
-- CONSTY - Construction Management System
-- PostgreSQL Database Schema
-- Version: 1.0
-- Date: November 25, 2025
-- ========================================================================

-- Drop tables in reverse order of dependencies
DROP TABLE IF EXISTS salary_logs CASCADE;
DROP TABLE IF EXISTS expense_logs CASCADE;
DROP TABLE IF EXISTS material_usage_logs CASCADE;
DROP TABLE IF EXISTS machine_usage_logs CASCADE;
DROP TABLE IF EXISTS employee_work_logs CASCADE;
DROP TABLE IF EXISTS task_logs CASCADE;
DROP TABLE IF EXISTS project_logs CASCADE;
DROP TABLE IF EXISTS project_expenses CASCADE;
DROP TABLE IF EXISTS project_budget_categories CASCADE;
DROP TABLE IF EXISTS budget_categories CASCADE;
DROP TABLE IF EXISTS employee_salaries CASCADE;
DROP TABLE IF EXISTS task_assignments CASCADE;
DROP TABLE IF EXISTS tasks CASCADE;
DROP TABLE IF EXISTS project_architects CASCADE;
DROP TABLE IF EXISTS architects CASCADE;
DROP TABLE IF EXISTS machine_maintenance CASCADE;
DROP TABLE IF EXISTS machines CASCADE;
DROP TABLE IF EXISTS material_inventory CASCADE;
DROP TABLE IF EXISTS materials CASCADE;
DROP TABLE IF EXISTS suppliers CASCADE;
DROP TABLE IF EXISTS project_team_members CASCADE;
DROP TABLE IF EXISTS projects CASCADE;
DROP TABLE IF EXISTS clients CASCADE;
DROP TABLE IF EXISTS employees CASCADE;
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS roles CASCADE;

-- Drop custom types if they exist
DROP TYPE IF EXISTS user_role_type CASCADE;
DROP TYPE IF EXISTS employment_type CASCADE;
DROP TYPE IF EXISTS payment_method_type CASCADE;
DROP TYPE IF EXISTS payment_status_type CASCADE;
DROP TYPE IF EXISTS project_status_type CASCADE;
DROP TYPE IF EXISTS priority_type CASCADE;
DROP TYPE IF EXISTS supplier_type CASCADE;
DROP TYPE IF EXISTS ownership_type CASCADE;
DROP TYPE IF EXISTS machine_status_type CASCADE;
DROP TYPE IF EXISTS maintenance_type CASCADE;
DROP TYPE IF EXISTS task_status_type CASCADE;
DROP TYPE IF EXISTS transaction_type CASCADE;
DROP TYPE IF EXISTS expense_type CASCADE;
DROP TYPE IF EXISTS work_type CASCADE;

-- Create custom ENUM types for PostgreSQL
CREATE TYPE employment_type AS ENUM ('full_time', 'part_time', 'contract', 'temporary');
CREATE TYPE payment_method_type AS ENUM ('bank_transfer', 'cash', 'check');
CREATE TYPE payment_status_type AS ENUM ('pending', 'paid', 'cancelled');
CREATE TYPE project_status_type AS ENUM ('planning', 'active', 'on_hold', 'completed', 'cancelled');
CREATE TYPE priority_type AS ENUM ('low', 'medium', 'high', 'critical');
CREATE TYPE supplier_type AS ENUM ('materials', 'equipment', 'both');
CREATE TYPE ownership_type AS ENUM ('owned', 'rented', 'leased');
CREATE TYPE machine_status_type AS ENUM ('available', 'in_use', 'maintenance', 'retired');
CREATE TYPE maintenance_type AS ENUM ('routine', 'repair', 'inspection', 'emergency');
CREATE TYPE task_status_type AS ENUM ('pending', 'in_progress', 'on_hold', 'completed', 'cancelled');
CREATE TYPE transaction_type AS ENUM ('purchase', 'usage', 'return', 'adjustment', 'transfer');
CREATE TYPE expense_type AS ENUM ('material', 'labor', 'equipment', 'subcontractor', 'permit', 'overhead', 'other');
CREATE TYPE payment_method_expense AS ENUM ('cash', 'bank_transfer', 'check', 'credit_card', 'invoice');
CREATE TYPE architect_payment_status AS ENUM ('pending', 'partial', 'paid');
CREATE TYPE work_type AS ENUM ('regular', 'overtime', 'weekend', 'holiday');

-- ========================================================================
-- CORE AUTHENTICATION & AUTHORIZATION
-- ========================================================================

-- Roles table: Define user roles in the system
CREATE TABLE roles (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE roles IS 'User roles for access control';
COMMENT ON COLUMN roles.name IS 'Role name: admin, project_manager, employee, contractor, etc.';
COMMENT ON COLUMN roles.description IS 'Description of role permissions and responsibilities';

CREATE INDEX idx_role_name ON roles(name);

-- Users table: System authentication and core user information
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    role_id BIGINT NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    avatar_url VARCHAR(500),
    is_active BOOLEAN DEFAULT TRUE,
    last_login_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE RESTRICT
);

COMMENT ON TABLE users IS 'System users with authentication credentials';
COMMENT ON COLUMN users.email IS 'User email for authentication';
COMMENT ON COLUMN users.password_hash IS 'Hashed password';
COMMENT ON COLUMN users.avatar_url IS 'Profile picture URL';
COMMENT ON COLUMN users.is_active IS 'Account status';

CREATE INDEX idx_user_email ON users(email);
CREATE INDEX idx_user_role ON users(role_id);
CREATE INDEX idx_user_active ON users(is_active);
CREATE INDEX idx_user_name ON users(last_name, first_name);

-- ========================================================================
-- HUMAN RESOURCES
-- ========================================================================

-- Employees table: Employee-specific information
CREATE TABLE employees (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    employee_code VARCHAR(50) NOT NULL UNIQUE,
    department VARCHAR(100),
    position VARCHAR(100),
    hire_date DATE NOT NULL,
    termination_date DATE NULL,
    hourly_rate DECIMAL(10, 2),
    monthly_salary DECIMAL(12, 2),
    employment_type employment_type DEFAULT 'full_time',
    address TEXT,
    emergency_contact_name VARCHAR(100),
    emergency_contact_phone VARCHAR(20),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

COMMENT ON TABLE employees IS 'Employee details and employment information';
COMMENT ON COLUMN employees.employee_code IS 'Unique employee identifier';
COMMENT ON COLUMN employees.department IS 'Department or team';
COMMENT ON COLUMN employees.position IS 'Job title/position';
COMMENT ON COLUMN employees.hourly_rate IS 'Hourly wage for time-based pay';
COMMENT ON COLUMN employees.monthly_salary IS 'Monthly salary for salaried employees';

CREATE INDEX idx_employee_code ON employees(employee_code);
CREATE INDEX idx_employee_department ON employees(department);
CREATE INDEX idx_employee_status ON employees(termination_date);

-- Employee Salaries: Track salary payments
CREATE TABLE employee_salaries (
    id BIGSERIAL PRIMARY KEY,
    employee_id BIGINT NOT NULL,
    payment_date DATE NOT NULL,
    period_start DATE NOT NULL,
    period_end DATE NOT NULL,
    base_amount DECIMAL(12, 2) NOT NULL,
    overtime_hours DECIMAL(8, 2) DEFAULT 0,
    overtime_amount DECIMAL(10, 2) DEFAULT 0,
    bonus DECIMAL(10, 2) DEFAULT 0,
    deductions DECIMAL(10, 2) DEFAULT 0,
    net_amount DECIMAL(12, 2) NOT NULL,
    payment_method payment_method_type DEFAULT 'bank_transfer',
    payment_status payment_status_type DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
);

COMMENT ON TABLE employee_salaries IS 'Employee salary and wage payments';
COMMENT ON COLUMN employee_salaries.period_start IS 'Start of pay period';
COMMENT ON COLUMN employee_salaries.period_end IS 'End of pay period';
COMMENT ON COLUMN employee_salaries.base_amount IS 'Base salary/wage amount';
COMMENT ON COLUMN employee_salaries.deductions IS 'Taxes, insurance, etc.';
COMMENT ON COLUMN employee_salaries.net_amount IS 'Final payment amount';

CREATE INDEX idx_salary_employee ON employee_salaries(employee_id);
CREATE INDEX idx_salary_date ON employee_salaries(payment_date);
CREATE INDEX idx_salary_period ON employee_salaries(period_start, period_end);
CREATE INDEX idx_salary_status ON employee_salaries(payment_status);

-- ========================================================================
-- CLIENTS & PROJECTS
-- ========================================================================

-- Clients table: Project clients/customers
CREATE TABLE clients (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    company_name VARCHAR(200),
    email VARCHAR(255),
    phone VARCHAR(20),
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    country VARCHAR(100),
    postal_code VARCHAR(20),
    tax_id VARCHAR(50),
    contact_person VARCHAR(100),
    contact_phone VARCHAR(20),
    payment_terms VARCHAR(100),
    credit_limit DECIMAL(15, 2),
    notes TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE clients IS 'Client information for projects';
COMMENT ON COLUMN clients.tax_id IS 'Tax identification number';
COMMENT ON COLUMN clients.payment_terms IS 'Payment terms and conditions';
COMMENT ON COLUMN clients.credit_limit IS 'Maximum credit allowed';

CREATE INDEX idx_client_name ON clients(name);
CREATE INDEX idx_client_company ON clients(company_name);
CREATE INDEX idx_client_active ON clients(is_active);

-- Projects table: Construction projects
CREATE TABLE projects (
    id BIGSERIAL PRIMARY KEY,
    project_code VARCHAR(50) NOT NULL UNIQUE,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    client_id BIGINT NOT NULL,
    project_manager_id BIGINT NOT NULL,
    project_type VARCHAR(100),
    status project_status_type DEFAULT 'planning',
    priority priority_type DEFAULT 'medium',
    
    -- Location information
    site_address TEXT,
    site_city VARCHAR(100),
    site_state VARCHAR(100),
    site_country VARCHAR(100),
    site_postal_code VARCHAR(20),
    site_coordinates VARCHAR(100),
    
    -- Budget and financial
    total_budget DECIMAL(15, 2) NOT NULL,
    current_spent DECIMAL(15, 2) DEFAULT 0,
    currency VARCHAR(3) DEFAULT 'USD',
    
    -- Timeline
    start_date DATE,
    planned_end_date DATE,
    actual_end_date DATE,
    
    -- Progress
    completion_percentage DECIMAL(5, 2) DEFAULT 0,
    
    -- Additional info
    contract_value DECIMAL(15, 2),
    retention_percentage DECIMAL(5, 2) DEFAULT 0,
    notes TEXT,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE RESTRICT,
    FOREIGN KEY (project_manager_id) REFERENCES users(id) ON DELETE RESTRICT
);

COMMENT ON TABLE projects IS 'Construction projects with budget and timeline';
COMMENT ON COLUMN projects.project_code IS 'Unique project identifier';
COMMENT ON COLUMN projects.project_manager_id IS 'User ID of project manager';
COMMENT ON COLUMN projects.project_type IS 'Residential, Commercial, Infrastructure, etc.';
COMMENT ON COLUMN projects.site_coordinates IS 'GPS coordinates if available';
COMMENT ON COLUMN projects.total_budget IS 'Total approved budget';
COMMENT ON COLUMN projects.current_spent IS 'Amount spent so far';
COMMENT ON COLUMN projects.completion_percentage IS 'Project completion 0-100';
COMMENT ON COLUMN projects.contract_value IS 'Contract amount with client';
COMMENT ON COLUMN projects.retention_percentage IS 'Retention held by client';

CREATE INDEX idx_project_code ON projects(project_code);
CREATE INDEX idx_project_client ON projects(client_id);
CREATE INDEX idx_project_manager ON projects(project_manager_id);
CREATE INDEX idx_project_status ON projects(status);
CREATE INDEX idx_project_dates ON projects(start_date, planned_end_date);
CREATE INDEX idx_project_priority ON projects(priority);

-- Project Team Members: Assign users to projects
CREATE TABLE project_team_members (
    id BIGSERIAL PRIMARY KEY,
    project_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    role_in_project VARCHAR(100),
    assigned_date DATE NOT NULL,
    removed_date DATE NULL,
    is_active BOOLEAN DEFAULT TRUE,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE (project_id, user_id, is_active)
);

COMMENT ON TABLE project_team_members IS 'Team member assignments to projects';
COMMENT ON COLUMN project_team_members.role_in_project IS 'Role in this specific project (foreman, supervisor, etc.)';

CREATE INDEX idx_team_project ON project_team_members(project_id);
CREATE INDEX idx_team_user ON project_team_members(user_id);
CREATE INDEX idx_team_active ON project_team_members(is_active);

-- ========================================================================
-- ARCHITECTS
-- ========================================================================

-- Architects table: External or internal architects
CREATE TABLE architects (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    firm_name VARCHAR(200),
    email VARCHAR(255),
    phone VARCHAR(20),
    license_number VARCHAR(100),
    specialization VARCHAR(100),
    address TEXT,
    city VARCHAR(100),
    hourly_rate DECIMAL(10, 2),
    is_active BOOLEAN DEFAULT TRUE,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE architects IS 'Architects for project design';
COMMENT ON COLUMN architects.license_number IS 'Professional license number';
COMMENT ON COLUMN architects.specialization IS 'Area of expertise';

CREATE INDEX idx_architect_name ON architects(name);
CREATE INDEX idx_architect_firm ON architects(firm_name);
CREATE INDEX idx_architect_active ON architects(is_active);

-- Project Architects: Assign architects to projects
CREATE TABLE project_architects (
    id BIGSERIAL PRIMARY KEY,
    project_id BIGINT NOT NULL,
    architect_id BIGINT NOT NULL,
    assignment_date DATE NOT NULL,
    completion_date DATE NULL,
    contract_amount DECIMAL(12, 2),
    payment_status architect_payment_status DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (architect_id) REFERENCES architects(id) ON DELETE RESTRICT
);

COMMENT ON TABLE project_architects IS 'Architect assignments to projects';
COMMENT ON COLUMN project_architects.contract_amount IS 'Contract value for this project';

CREATE INDEX idx_project_arch_project ON project_architects(project_id);
CREATE INDEX idx_project_arch_architect ON project_architects(architect_id);

-- ========================================================================
-- SUPPLIERS
-- ========================================================================

-- Suppliers table: Material and equipment suppliers
CREATE TABLE suppliers (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    company_name VARCHAR(200),
    supplier_type supplier_type DEFAULT 'materials',
    email VARCHAR(255),
    phone VARCHAR(20),
    website VARCHAR(255),
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    country VARCHAR(100),
    postal_code VARCHAR(20),
    tax_id VARCHAR(50),
    contact_person VARCHAR(100),
    contact_phone VARCHAR(20),
    payment_terms VARCHAR(100),
    credit_limit DECIMAL(15, 2),
    rating DECIMAL(3, 2),
    is_active BOOLEAN DEFAULT TRUE,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE suppliers IS 'Suppliers for materials and equipment';
COMMENT ON COLUMN suppliers.rating IS 'Supplier rating 0-5';

CREATE INDEX idx_supplier_name ON suppliers(name);
CREATE INDEX idx_supplier_type ON suppliers(supplier_type);
CREATE INDEX idx_supplier_active ON suppliers(is_active);

-- ========================================================================
-- MATERIALS MANAGEMENT
-- ========================================================================

-- Materials table: Construction materials catalog
CREATE TABLE materials (
    id BIGSERIAL PRIMARY KEY,
    material_code VARCHAR(50) NOT NULL UNIQUE,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    unit_of_measure VARCHAR(20) NOT NULL,
    unit_price DECIMAL(12, 2) NOT NULL,
    reorder_level DECIMAL(12, 2),
    supplier_id BIGINT,
    specifications TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (supplier_id) REFERENCES suppliers(id) ON DELETE SET NULL
);

COMMENT ON TABLE materials IS 'Materials catalog with pricing';
COMMENT ON COLUMN materials.material_code IS 'Unique material identifier/SKU';
COMMENT ON COLUMN materials.category IS 'Cement, Steel, Wood, Electrical, etc.';
COMMENT ON COLUMN materials.unit_of_measure IS 'kg, m3, pieces, liters, etc.';
COMMENT ON COLUMN materials.unit_price IS 'Price per unit';
COMMENT ON COLUMN materials.reorder_level IS 'Minimum stock level before reorder';
COMMENT ON COLUMN materials.supplier_id IS 'Primary supplier';
COMMENT ON COLUMN materials.specifications IS 'Technical specifications';

CREATE INDEX idx_material_code ON materials(material_code);
CREATE INDEX idx_material_name ON materials(name);
CREATE INDEX idx_material_category ON materials(category);
CREATE INDEX idx_material_supplier ON materials(supplier_id);
CREATE INDEX idx_material_active ON materials(is_active);

-- Material Inventory: Current stock levels
CREATE TABLE material_inventory (
    id BIGSERIAL PRIMARY KEY,
    material_id BIGINT NOT NULL,
    project_id BIGINT NULL,
    quantity_available DECIMAL(12, 2) NOT NULL DEFAULT 0,
    quantity_reserved DECIMAL(12, 2) DEFAULT 0,
    location VARCHAR(200),
    last_restocked_date DATE,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (material_id) REFERENCES materials(id) ON DELETE CASCADE,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    UNIQUE (material_id, project_id, location)
);

COMMENT ON TABLE material_inventory IS 'Material inventory tracking by location';
COMMENT ON COLUMN material_inventory.project_id IS 'NULL for central warehouse, specific project for site storage';
COMMENT ON COLUMN material_inventory.quantity_reserved IS 'Allocated but not yet used';
COMMENT ON COLUMN material_inventory.location IS 'Storage location details';

CREATE INDEX idx_inventory_material ON material_inventory(material_id);
CREATE INDEX idx_inventory_project ON material_inventory(project_id);

-- Material Usage Logs: Track material consumption
CREATE TABLE material_usage_logs (
    id BIGSERIAL PRIMARY KEY,
    material_id BIGINT NOT NULL,
    project_id BIGINT NOT NULL,
    task_id BIGINT NULL,
    transaction_type transaction_type NOT NULL,
    quantity DECIMAL(12, 2) NOT NULL,
    unit_price DECIMAL(12, 2),
    total_cost DECIMAL(15, 2),
    supplier_id BIGINT NULL,
    used_by_user_id BIGINT,
    transaction_date DATE NOT NULL,
    reference_number VARCHAR(100),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (material_id) REFERENCES materials(id) ON DELETE RESTRICT,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE SET NULL,
    FOREIGN KEY (supplier_id) REFERENCES suppliers(id) ON DELETE SET NULL,
    FOREIGN KEY (used_by_user_id) REFERENCES users(id) ON DELETE SET NULL
);

COMMENT ON TABLE material_usage_logs IS 'Material transaction history';
COMMENT ON COLUMN material_usage_logs.task_id IS 'Specific task using the material';
COMMENT ON COLUMN material_usage_logs.unit_price IS 'Price at time of transaction';
COMMENT ON COLUMN material_usage_logs.total_cost IS 'Total cost of transaction';
COMMENT ON COLUMN material_usage_logs.supplier_id IS 'Supplier for purchases';
COMMENT ON COLUMN material_usage_logs.used_by_user_id IS 'User who recorded the transaction';
COMMENT ON COLUMN material_usage_logs.reference_number IS 'Invoice/PO number for purchases';

CREATE INDEX idx_material_log_material ON material_usage_logs(material_id);
CREATE INDEX idx_material_log_project ON material_usage_logs(project_id);
CREATE INDEX idx_material_log_task ON material_usage_logs(task_id);
CREATE INDEX idx_material_log_type ON material_usage_logs(transaction_type);
CREATE INDEX idx_material_log_date ON material_usage_logs(transaction_date);

-- ========================================================================
-- MACHINES & EQUIPMENT
-- ========================================================================

-- Machines table: Equipment and machinery
CREATE TABLE machines (
    id BIGSERIAL PRIMARY KEY,
    machine_code VARCHAR(50) NOT NULL UNIQUE,
    name VARCHAR(200) NOT NULL,
    machine_type VARCHAR(100),
    manufacturer VARCHAR(100),
    model VARCHAR(100),
    serial_number VARCHAR(100),
    year_manufactured INT,
    purchase_date DATE,
    purchase_price DECIMAL(15, 2),
    current_value DECIMAL(15, 2),
    supplier_id BIGINT,
    ownership_type ownership_type DEFAULT 'owned',
    hourly_rate DECIMAL(10, 2),
    status machine_status_type DEFAULT 'available',
    current_project_id BIGINT NULL,
    location VARCHAR(200),
    last_maintenance_date DATE,
    next_maintenance_date DATE,
    specifications TEXT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (supplier_id) REFERENCES suppliers(id) ON DELETE SET NULL,
    FOREIGN KEY (current_project_id) REFERENCES projects(id) ON DELETE SET NULL
);

COMMENT ON TABLE machines IS 'Construction equipment and machinery';
COMMENT ON COLUMN machines.machine_code IS 'Unique equipment identifier';
COMMENT ON COLUMN machines.machine_type IS 'Excavator, Crane, Mixer, etc.';
COMMENT ON COLUMN machines.current_value IS 'Depreciated value';
COMMENT ON COLUMN machines.supplier_id IS 'Supplier/dealer';
COMMENT ON COLUMN machines.hourly_rate IS 'Cost per hour of operation';
COMMENT ON COLUMN machines.current_project_id IS 'Currently assigned project';

CREATE INDEX idx_machine_code ON machines(machine_code);
CREATE INDEX idx_machine_type ON machines(machine_type);
CREATE INDEX idx_machine_status ON machines(status);
CREATE INDEX idx_machine_project ON machines(current_project_id);

-- Machine Maintenance: Maintenance records
CREATE TABLE machine_maintenance (
    id BIGSERIAL PRIMARY KEY,
    machine_id BIGINT NOT NULL,
    maintenance_type maintenance_type NOT NULL,
    maintenance_date DATE NOT NULL,
    performed_by VARCHAR(200),
    description TEXT NOT NULL,
    cost DECIMAL(12, 2),
    parts_replaced TEXT,
    next_maintenance_date DATE,
    downtime_hours DECIMAL(8, 2),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE
);

COMMENT ON TABLE machine_maintenance IS 'Machine maintenance and repair history';
COMMENT ON COLUMN machine_maintenance.performed_by IS 'Technician or company';
COMMENT ON COLUMN machine_maintenance.downtime_hours IS 'Hours machine was unavailable';

CREATE INDEX idx_maintenance_machine ON machine_maintenance(machine_id);
CREATE INDEX idx_maintenance_date ON machine_maintenance(maintenance_date);
CREATE INDEX idx_maintenance_type ON machine_maintenance(maintenance_type);

-- Machine Usage Logs: Track equipment usage
CREATE TABLE machine_usage_logs (
    id BIGSERIAL PRIMARY KEY,
    machine_id BIGINT NOT NULL,
    project_id BIGINT NOT NULL,
    task_id BIGINT NULL,
    operator_id BIGINT,
    usage_date DATE NOT NULL,
    start_time TIME,
    end_time TIME,
    hours_used DECIMAL(8, 2) NOT NULL,
    hourly_cost DECIMAL(10, 2),
    total_cost DECIMAL(12, 2),
    fuel_consumed DECIMAL(10, 2),
    meter_reading_start DECIMAL(12, 2),
    meter_reading_end DECIMAL(12, 2),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE RESTRICT,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE SET NULL,
    FOREIGN KEY (operator_id) REFERENCES employees(id) ON DELETE SET NULL
);

COMMENT ON TABLE machine_usage_logs IS 'Machine and equipment usage tracking';
COMMENT ON COLUMN machine_usage_logs.operator_id IS 'Employee operating the machine';
COMMENT ON COLUMN machine_usage_logs.hourly_cost IS 'Cost rate at time of use';
COMMENT ON COLUMN machine_usage_logs.total_cost IS 'Total cost for this usage';
COMMENT ON COLUMN machine_usage_logs.fuel_consumed IS 'Fuel consumption in liters';
COMMENT ON COLUMN machine_usage_logs.meter_reading_start IS 'Odometer/hour meter start';
COMMENT ON COLUMN machine_usage_logs.meter_reading_end IS 'Odometer/hour meter end';

CREATE INDEX idx_machine_usage_machine ON machine_usage_logs(machine_id);
CREATE INDEX idx_machine_usage_project ON machine_usage_logs(project_id);
CREATE INDEX idx_machine_usage_date ON machine_usage_logs(usage_date);
CREATE INDEX idx_machine_usage_operator ON machine_usage_logs(operator_id);

-- ========================================================================
-- TASKS & ASSIGNMENTS
-- ========================================================================

-- Tasks table: Project tasks and work items
CREATE TABLE tasks (
    id BIGSERIAL PRIMARY KEY,
    project_id BIGINT NOT NULL,
    parent_task_id BIGINT NULL,
    task_code VARCHAR(50),
    name VARCHAR(200) NOT NULL,
    description TEXT,
    task_type VARCHAR(100),
    status task_status_type DEFAULT 'pending',
    priority priority_type DEFAULT 'medium',
    
    -- Timeline
    planned_start_date DATE,
    planned_end_date DATE,
    actual_start_date DATE,
    actual_end_date DATE,
    estimated_hours DECIMAL(10, 2),
    actual_hours DECIMAL(10, 2),
    
    -- Budget
    estimated_cost DECIMAL(12, 2),
    actual_cost DECIMAL(12, 2),
    
    -- Progress
    completion_percentage DECIMAL(5, 2) DEFAULT 0,
    
    -- Assignment
    assigned_to_user_id BIGINT,
    
    -- Dependencies
    dependencies TEXT,
    
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (parent_task_id) REFERENCES tasks(id) ON DELETE SET NULL,
    FOREIGN KEY (assigned_to_user_id) REFERENCES users(id) ON DELETE SET NULL
);

COMMENT ON TABLE tasks IS 'Project tasks and work breakdown structure';
COMMENT ON COLUMN tasks.parent_task_id IS 'For subtasks and task hierarchy';
COMMENT ON COLUMN tasks.task_code IS 'Task identifier within project';
COMMENT ON COLUMN tasks.task_type IS 'Foundation, Framing, Electrical, etc.';
COMMENT ON COLUMN tasks.assigned_to_user_id IS 'Primary person responsible';
COMMENT ON COLUMN tasks.dependencies IS 'JSON array of task IDs this task depends on';

CREATE INDEX idx_task_project ON tasks(project_id);
CREATE INDEX idx_task_parent ON tasks(parent_task_id);
CREATE INDEX idx_task_status ON tasks(status);
CREATE INDEX idx_task_assigned ON tasks(assigned_to_user_id);
CREATE INDEX idx_task_dates ON tasks(planned_start_date, planned_end_date);
CREATE INDEX idx_task_priority ON tasks(priority);

-- Task Assignments: Multiple users can be assigned to tasks
CREATE TABLE task_assignments (
    id BIGSERIAL PRIMARY KEY,
    task_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    assigned_date DATE NOT NULL,
    role_in_task VARCHAR(100),
    estimated_hours DECIMAL(10, 2),
    actual_hours DECIMAL(10, 2),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE (task_id, user_id)
);

COMMENT ON TABLE task_assignments IS 'User assignments to tasks';
COMMENT ON COLUMN task_assignments.role_in_task IS 'Lead, Assistant, Supervisor, etc.';

CREATE INDEX idx_assignment_task ON task_assignments(task_id);
CREATE INDEX idx_assignment_user ON task_assignments(user_id);

-- ========================================================================
-- BUDGET MANAGEMENT
-- ========================================================================

-- Budget Categories: Categories for expense tracking
CREATE TABLE budget_categories (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    parent_category_id BIGINT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (parent_category_id) REFERENCES budget_categories(id) ON DELETE SET NULL
);

COMMENT ON TABLE budget_categories IS 'Budget and expense categories';
COMMENT ON COLUMN budget_categories.parent_category_id IS 'For category hierarchy';

CREATE INDEX idx_category_parent ON budget_categories(parent_category_id);

-- Project Budget Categories: Allocate budget to categories per project
CREATE TABLE project_budget_categories (
    id BIGSERIAL PRIMARY KEY,
    project_id BIGINT NOT NULL,
    budget_category_id BIGINT NOT NULL,
    allocated_amount DECIMAL(15, 2) NOT NULL,
    spent_amount DECIMAL(15, 2) DEFAULT 0,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (budget_category_id) REFERENCES budget_categories(id) ON DELETE RESTRICT,
    UNIQUE (project_id, budget_category_id)
);

COMMENT ON TABLE project_budget_categories IS 'Budget allocation by category for projects';

CREATE INDEX idx_project_budget_project ON project_budget_categories(project_id);
CREATE INDEX idx_project_budget_category ON project_budget_categories(budget_category_id);

-- Project Expenses: Track all project expenses
CREATE TABLE project_expenses (
    id BIGSERIAL PRIMARY KEY,
    project_id BIGINT NOT NULL,
    budget_category_id BIGINT NOT NULL,
    task_id BIGINT NULL,
    expense_type expense_type NOT NULL,
    description TEXT NOT NULL,
    amount DECIMAL(15, 2) NOT NULL,
    expense_date DATE NOT NULL,
    payment_method payment_method_expense DEFAULT 'invoice',
    payment_status payment_status_type DEFAULT 'pending',
    payment_date DATE,
    supplier_id BIGINT NULL,
    reference_number VARCHAR(100),
    approved_by_user_id BIGINT,
    recorded_by_user_id BIGINT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (budget_category_id) REFERENCES budget_categories(id) ON DELETE RESTRICT,
    FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE SET NULL,
    FOREIGN KEY (supplier_id) REFERENCES suppliers(id) ON DELETE SET NULL,
    FOREIGN KEY (approved_by_user_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (recorded_by_user_id) REFERENCES users(id) ON DELETE SET NULL
);

COMMENT ON TABLE project_expenses IS 'All project expenses and costs';
COMMENT ON COLUMN project_expenses.task_id IS 'Task related to this expense';
COMMENT ON COLUMN project_expenses.supplier_id IS 'Supplier for this expense';
COMMENT ON COLUMN project_expenses.reference_number IS 'Invoice/receipt number';
COMMENT ON COLUMN project_expenses.approved_by_user_id IS 'User who approved this expense';
COMMENT ON COLUMN project_expenses.recorded_by_user_id IS 'User who recorded this expense';

CREATE INDEX idx_expense_project ON project_expenses(project_id);
CREATE INDEX idx_expense_category ON project_expenses(budget_category_id);
CREATE INDEX idx_expense_task ON project_expenses(task_id);
CREATE INDEX idx_expense_type ON project_expenses(expense_type);
CREATE INDEX idx_expense_date ON project_expenses(expense_date);
CREATE INDEX idx_expense_status ON project_expenses(payment_status);

-- ========================================================================
-- ACTIVITY LOGS & AUDIT TRAILS
-- ========================================================================

-- Project Logs: Track project-level changes and events
CREATE TABLE project_logs (
    id BIGSERIAL PRIMARY KEY,
    project_id BIGINT NOT NULL,
    user_id BIGINT NULL,
    action_type VARCHAR(50) NOT NULL,
    description TEXT NOT NULL,
    old_value TEXT,
    new_value TEXT,
    ip_address VARCHAR(45),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

COMMENT ON TABLE project_logs IS 'Audit trail for project changes';
COMMENT ON COLUMN project_logs.user_id IS 'User who made the change';
COMMENT ON COLUMN project_logs.action_type IS 'created, updated, status_changed, etc.';
COMMENT ON COLUMN project_logs.old_value IS 'Previous value (JSON for complex changes)';
COMMENT ON COLUMN project_logs.new_value IS 'New value (JSON for complex changes)';

CREATE INDEX idx_project_log_project ON project_logs(project_id);
CREATE INDEX idx_project_log_user ON project_logs(user_id);
CREATE INDEX idx_project_log_action ON project_logs(action_type);
CREATE INDEX idx_project_log_date ON project_logs(created_at);

-- Task Logs: Track task-level changes and events
CREATE TABLE task_logs (
    id BIGSERIAL PRIMARY KEY,
    task_id BIGINT NOT NULL,
    user_id BIGINT NULL,
    action_type VARCHAR(50) NOT NULL,
    description TEXT NOT NULL,
    old_value TEXT,
    new_value TEXT,
    ip_address VARCHAR(45),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

COMMENT ON TABLE task_logs IS 'Audit trail for task changes';

CREATE INDEX idx_task_log_task ON task_logs(task_id);
CREATE INDEX idx_task_log_user ON task_logs(user_id);
CREATE INDEX idx_task_log_action ON task_logs(action_type);
CREATE INDEX idx_task_log_date ON task_logs(created_at);

-- Employee Work Logs: Daily time tracking for employees
CREATE TABLE employee_work_logs (
    id BIGSERIAL PRIMARY KEY,
    employee_id BIGINT NOT NULL,
    project_id BIGINT NULL,
    task_id BIGINT NULL,
    work_date DATE NOT NULL,
    clock_in TIME,
    clock_out TIME,
    hours_worked DECIMAL(8, 2) NOT NULL,
    overtime_hours DECIMAL(8, 2) DEFAULT 0,
    work_type work_type DEFAULT 'regular',
    description TEXT,
    location VARCHAR(200),
    approved_by_user_id BIGINT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE SET NULL,
    FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE SET NULL,
    FOREIGN KEY (approved_by_user_id) REFERENCES users(id) ON DELETE SET NULL
);

COMMENT ON TABLE employee_work_logs IS 'Employee daily work and time tracking';
COMMENT ON COLUMN employee_work_logs.description IS 'Work performed';

CREATE INDEX idx_work_log_employee ON employee_work_logs(employee_id);
CREATE INDEX idx_work_log_project ON employee_work_logs(project_id);
CREATE INDEX idx_work_log_task ON employee_work_logs(task_id);
CREATE INDEX idx_work_log_date ON employee_work_logs(work_date);

-- Expense Logs: Track changes to expenses
CREATE TABLE expense_logs (
    id BIGSERIAL PRIMARY KEY,
    expense_id BIGINT NOT NULL,
    user_id BIGINT NULL,
    action_type VARCHAR(50) NOT NULL,
    description TEXT NOT NULL,
    old_value TEXT,
    new_value TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (expense_id) REFERENCES project_expenses(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

COMMENT ON TABLE expense_logs IS 'Audit trail for expense changes';
COMMENT ON COLUMN expense_logs.action_type IS 'created, updated, approved, paid, etc.';

CREATE INDEX idx_expense_log_expense ON expense_logs(expense_id);
CREATE INDEX idx_expense_log_user ON expense_logs(user_id);
CREATE INDEX idx_expense_log_date ON expense_logs(created_at);

-- Salary Logs: Track salary payment changes
CREATE TABLE salary_logs (
    id BIGSERIAL PRIMARY KEY,
    salary_id BIGINT NOT NULL,
    user_id BIGINT NULL,
    action_type VARCHAR(50) NOT NULL,
    description TEXT NOT NULL,
    old_value TEXT,
    new_value TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (salary_id) REFERENCES employee_salaries(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

COMMENT ON TABLE salary_logs IS 'Audit trail for salary payment changes';
COMMENT ON COLUMN salary_logs.action_type IS 'created, updated, paid, cancelled, etc.';

CREATE INDEX idx_salary_log_salary ON salary_logs(salary_id);
CREATE INDEX idx_salary_log_user ON salary_logs(user_id);
CREATE INDEX idx_salary_log_date ON salary_logs(created_at);

-- ========================================================================
-- TRIGGERS FOR AUTOMATIC TIMESTAMP UPDATES
-- ========================================================================

-- Function to update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply triggers to all tables with updated_at column
CREATE TRIGGER update_roles_updated_at BEFORE UPDATE ON roles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_employees_updated_at BEFORE UPDATE ON employees FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_employee_salaries_updated_at BEFORE UPDATE ON employee_salaries FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_clients_updated_at BEFORE UPDATE ON clients FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_project_team_members_updated_at BEFORE UPDATE ON project_team_members FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_architects_updated_at BEFORE UPDATE ON architects FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_project_architects_updated_at BEFORE UPDATE ON project_architects FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_suppliers_updated_at BEFORE UPDATE ON suppliers FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_materials_updated_at BEFORE UPDATE ON materials FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_material_inventory_updated_at BEFORE UPDATE ON material_inventory FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_material_usage_logs_updated_at BEFORE UPDATE ON material_usage_logs FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_machines_updated_at BEFORE UPDATE ON machines FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_machine_maintenance_updated_at BEFORE UPDATE ON machine_maintenance FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_machine_usage_logs_updated_at BEFORE UPDATE ON machine_usage_logs FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_tasks_updated_at BEFORE UPDATE ON tasks FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_task_assignments_updated_at BEFORE UPDATE ON task_assignments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_budget_categories_updated_at BEFORE UPDATE ON budget_categories FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_project_budget_categories_updated_at BEFORE UPDATE ON project_budget_categories FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_project_expenses_updated_at BEFORE UPDATE ON project_expenses FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_employee_work_logs_updated_at BEFORE UPDATE ON employee_work_logs FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ========================================================================
-- INITIAL DATA SETUP
-- ========================================================================

-- Insert default roles
INSERT INTO roles (name, description) VALUES
('admin', 'System administrator with full access'),
('project_manager', 'Manages projects and teams'),
('employee', 'Regular employee'),
('contractor', 'External contractor'),
('viewer', 'Read-only access');

-- Insert default budget categories
INSERT INTO budget_categories (name, description) VALUES
('Labor', 'Labor costs and wages'),
('Materials', 'Construction materials'),
('Equipment', 'Equipment rental and purchase'),
('Subcontractors', 'Subcontractor payments'),
('Permits & Licenses', 'Government permits and licenses'),
('Insurance', 'Project insurance costs'),
('Overhead', 'General overhead and administrative costs'),
('Contingency', 'Contingency fund for unexpected costs');

-- ========================================================================
-- END OF SCHEMA
-- ========================================================================
