-- ========================================================================
-- CONSTY - Construction Management System
-- MySQL Database Schema (Compatible with PostgreSQL)
-- Version: 1.0
-- Date: November 25, 2025
-- ========================================================================

-- Drop tables in reverse order of dependencies
DROP TABLE IF EXISTS salary_logs;
DROP TABLE IF EXISTS expense_logs;
DROP TABLE IF EXISTS material_usage_logs;
DROP TABLE IF EXISTS machine_usage_logs;
DROP TABLE IF EXISTS employee_work_logs;
DROP TABLE IF EXISTS task_logs;
DROP TABLE IF EXISTS project_logs;
DROP TABLE IF EXISTS project_expenses;
DROP TABLE IF EXISTS project_budget_categories;
DROP TABLE IF EXISTS budget_categories;
DROP TABLE IF EXISTS employee_salaries;
DROP TABLE IF EXISTS task_assignments;
DROP TABLE IF EXISTS tasks;
DROP TABLE IF EXISTS project_architects;
DROP TABLE IF EXISTS architects;
DROP TABLE IF EXISTS machine_maintenance;
DROP TABLE IF EXISTS machines;
DROP TABLE IF EXISTS material_inventory;
DROP TABLE IF EXISTS materials;
DROP TABLE IF EXISTS suppliers;
DROP TABLE IF EXISTS project_team_members;
DROP TABLE IF EXISTS projects;
DROP TABLE IF EXISTS clients;
DROP TABLE IF EXISTS employees;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS roles;

-- ========================================================================
-- CORE AUTHENTICATION & AUTHORIZATION
-- ========================================================================

-- Roles table: Define user roles in the system
CREATE TABLE roles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE COMMENT 'Role name: admin, project_manager, employee, contractor, etc.',
    description TEXT COMMENT 'Description of role permissions and responsibilities',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_role_name (name)
) COMMENT='User roles for access control';

-- Users table: System authentication and core user information
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    role_id BIGINT NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE COMMENT 'User email for authentication',
    password_hash VARCHAR(255) NOT NULL COMMENT 'Hashed password',
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    avatar_url VARCHAR(500) COMMENT 'Profile picture URL',
    is_active BOOLEAN DEFAULT TRUE COMMENT 'Account status',
    last_login_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE RESTRICT,
    INDEX idx_user_email (email),
    INDEX idx_user_role (role_id),
    INDEX idx_user_active (is_active),
    INDEX idx_user_name (last_name, first_name)
) COMMENT='System users with authentication credentials';

-- ========================================================================
-- HUMAN RESOURCES
-- ========================================================================

-- Employees table: Employee-specific information
CREATE TABLE employees (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    employee_code VARCHAR(50) NOT NULL UNIQUE COMMENT 'Unique employee identifier',
    department VARCHAR(100) COMMENT 'Department or team',
    position VARCHAR(100) COMMENT 'Job title/position',
    hire_date DATE NOT NULL,
    termination_date DATE NULL,
    hourly_rate DECIMAL(10, 2) COMMENT 'Hourly wage for time-based pay',
    monthly_salary DECIMAL(12, 2) COMMENT 'Monthly salary for salaried employees',
    employment_type ENUM('full_time', 'part_time', 'contract', 'temporary') DEFAULT 'full_time',
    address TEXT,
    emergency_contact_name VARCHAR(100),
    emergency_contact_phone VARCHAR(20),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_employee_code (employee_code),
    INDEX idx_employee_department (department),
    INDEX idx_employee_status (termination_date)
) COMMENT='Employee details and employment information';

-- Employee Salaries: Track salary payments
CREATE TABLE employee_salaries (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    employee_id BIGINT NOT NULL,
    payment_date DATE NOT NULL,
    period_start DATE NOT NULL COMMENT 'Start of pay period',
    period_end DATE NOT NULL COMMENT 'End of pay period',
    base_amount DECIMAL(12, 2) NOT NULL COMMENT 'Base salary/wage amount',
    overtime_hours DECIMAL(8, 2) DEFAULT 0,
    overtime_amount DECIMAL(10, 2) DEFAULT 0,
    bonus DECIMAL(10, 2) DEFAULT 0,
    deductions DECIMAL(10, 2) DEFAULT 0 COMMENT 'Taxes, insurance, etc.',
    net_amount DECIMAL(12, 2) NOT NULL COMMENT 'Final payment amount',
    payment_method ENUM('bank_transfer', 'cash', 'check') DEFAULT 'bank_transfer',
    payment_status ENUM('pending', 'paid', 'cancelled') DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
    INDEX idx_salary_employee (employee_id),
    INDEX idx_salary_date (payment_date),
    INDEX idx_salary_period (period_start, period_end),
    INDEX idx_salary_status (payment_status)
) COMMENT='Employee salary and wage payments';

-- ========================================================================
-- CLIENTS & PROJECTS
-- ========================================================================

-- Clients table: Project clients/customers
CREATE TABLE clients (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    company_name VARCHAR(200),
    email VARCHAR(255),
    phone VARCHAR(20),
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    country VARCHAR(100),
    postal_code VARCHAR(20),
    tax_id VARCHAR(50) COMMENT 'Tax identification number',
    contact_person VARCHAR(100),
    contact_phone VARCHAR(20),
    payment_terms VARCHAR(100) COMMENT 'Payment terms and conditions',
    credit_limit DECIMAL(15, 2) COMMENT 'Maximum credit allowed',
    notes TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_client_name (name),
    INDEX idx_client_company (company_name),
    INDEX idx_client_active (is_active)
) COMMENT='Client information for projects';

-- Projects table: Construction projects
CREATE TABLE projects (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    project_code VARCHAR(50) NOT NULL UNIQUE COMMENT 'Unique project identifier',
    name VARCHAR(200) NOT NULL,
    description TEXT,
    client_id BIGINT NOT NULL,
    project_manager_id BIGINT NOT NULL COMMENT 'User ID of project manager',
    project_type VARCHAR(100) COMMENT 'Residential, Commercial, Infrastructure, etc.',
    status ENUM('planning', 'active', 'on_hold', 'completed', 'cancelled') DEFAULT 'planning',
    priority ENUM('low', 'medium', 'high', 'critical') DEFAULT 'medium',
    
    -- Location information
    site_address TEXT,
    site_city VARCHAR(100),
    site_state VARCHAR(100),
    site_country VARCHAR(100),
    site_postal_code VARCHAR(20),
    site_coordinates VARCHAR(100) COMMENT 'GPS coordinates if available',
    
    -- Budget and financial
    total_budget DECIMAL(15, 2) NOT NULL COMMENT 'Total approved budget',
    current_spent DECIMAL(15, 2) DEFAULT 0 COMMENT 'Amount spent so far',
    currency VARCHAR(3) DEFAULT 'USD',
    
    -- Timeline
    start_date DATE,
    planned_end_date DATE,
    actual_end_date DATE,
    
    -- Progress
    completion_percentage DECIMAL(5, 2) DEFAULT 0 COMMENT 'Project completion 0-100',
    
    -- Additional info
    contract_value DECIMAL(15, 2) COMMENT 'Contract amount with client',
    retention_percentage DECIMAL(5, 2) DEFAULT 0 COMMENT 'Retention held by client',
    notes TEXT,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE RESTRICT,
    FOREIGN KEY (project_manager_id) REFERENCES users(id) ON DELETE RESTRICT,
    INDEX idx_project_code (project_code),
    INDEX idx_project_client (client_id),
    INDEX idx_project_manager (project_manager_id),
    INDEX idx_project_status (status),
    INDEX idx_project_dates (start_date, planned_end_date),
    INDEX idx_project_priority (priority)
) COMMENT='Construction projects with budget and timeline';

-- Project Team Members: Assign users to projects
CREATE TABLE project_team_members (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    project_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    role_in_project VARCHAR(100) COMMENT 'Role in this specific project (foreman, supervisor, etc.)',
    assigned_date DATE NOT NULL,
    removed_date DATE NULL,
    is_active BOOLEAN DEFAULT TRUE,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_active_member (project_id, user_id, is_active),
    INDEX idx_team_project (project_id),
    INDEX idx_team_user (user_id),
    INDEX idx_team_active (is_active)
) COMMENT='Team member assignments to projects';

-- ========================================================================
-- ARCHITECTS
-- ========================================================================

-- Architects table: External or internal architects
CREATE TABLE architects (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    firm_name VARCHAR(200),
    email VARCHAR(255),
    phone VARCHAR(20),
    license_number VARCHAR(100) COMMENT 'Professional license number',
    specialization VARCHAR(100) COMMENT 'Area of expertise',
    address TEXT,
    city VARCHAR(100),
    hourly_rate DECIMAL(10, 2),
    is_active BOOLEAN DEFAULT TRUE,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_architect_name (name),
    INDEX idx_architect_firm (firm_name),
    INDEX idx_architect_active (is_active)
) COMMENT='Architects for project design';

-- Project Architects: Assign architects to projects
CREATE TABLE project_architects (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    project_id BIGINT NOT NULL,
    architect_id BIGINT NOT NULL,
    assignment_date DATE NOT NULL,
    completion_date DATE NULL,
    contract_amount DECIMAL(12, 2) COMMENT 'Contract value for this project',
    payment_status ENUM('pending', 'partial', 'paid') DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (architect_id) REFERENCES architects(id) ON DELETE RESTRICT,
    INDEX idx_project_arch_project (project_id),
    INDEX idx_project_arch_architect (architect_id)
) COMMENT='Architect assignments to projects';

-- ========================================================================
-- SUPPLIERS
-- ========================================================================

-- Suppliers table: Material and equipment suppliers
CREATE TABLE suppliers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    company_name VARCHAR(200),
    supplier_type ENUM('materials', 'equipment', 'both') DEFAULT 'materials',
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
    rating DECIMAL(3, 2) COMMENT 'Supplier rating 0-5',
    is_active BOOLEAN DEFAULT TRUE,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_supplier_name (name),
    INDEX idx_supplier_type (supplier_type),
    INDEX idx_supplier_active (is_active)
) COMMENT='Suppliers for materials and equipment';

-- ========================================================================
-- MATERIALS MANAGEMENT
-- ========================================================================

-- Materials table: Construction materials catalog
CREATE TABLE materials (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    material_code VARCHAR(50) NOT NULL UNIQUE COMMENT 'Unique material identifier/SKU',
    name VARCHAR(200) NOT NULL,
    description TEXT,
    category VARCHAR(100) COMMENT 'Cement, Steel, Wood, Electrical, etc.',
    unit_of_measure VARCHAR(20) NOT NULL COMMENT 'kg, m3, pieces, liters, etc.',
    unit_price DECIMAL(12, 2) NOT NULL COMMENT 'Price per unit',
    reorder_level DECIMAL(12, 2) COMMENT 'Minimum stock level before reorder',
    supplier_id BIGINT COMMENT 'Primary supplier',
    specifications TEXT COMMENT 'Technical specifications',
    is_active BOOLEAN DEFAULT TRUE,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (supplier_id) REFERENCES suppliers(id) ON DELETE SET NULL,
    INDEX idx_material_code (material_code),
    INDEX idx_material_name (name),
    INDEX idx_material_category (category),
    INDEX idx_material_supplier (supplier_id),
    INDEX idx_material_active (is_active)
) COMMENT='Materials catalog with pricing';

-- Material Inventory: Current stock levels
CREATE TABLE material_inventory (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    material_id BIGINT NOT NULL,
    project_id BIGINT NULL COMMENT 'NULL for central warehouse, specific project for site storage',
    quantity_available DECIMAL(12, 2) NOT NULL DEFAULT 0,
    quantity_reserved DECIMAL(12, 2) DEFAULT 0 COMMENT 'Allocated but not yet used',
    location VARCHAR(200) COMMENT 'Storage location details',
    last_restocked_date DATE,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (material_id) REFERENCES materials(id) ON DELETE CASCADE,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    UNIQUE KEY unique_material_location (material_id, project_id, location),
    INDEX idx_inventory_material (material_id),
    INDEX idx_inventory_project (project_id)
) COMMENT='Material inventory tracking by location';

-- Material Usage Logs: Track material consumption
CREATE TABLE material_usage_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    material_id BIGINT NOT NULL,
    project_id BIGINT NOT NULL,
    task_id BIGINT NULL COMMENT 'Specific task using the material',
    transaction_type ENUM('purchase', 'usage', 'return', 'adjustment', 'transfer') NOT NULL,
    quantity DECIMAL(12, 2) NOT NULL,
    unit_price DECIMAL(12, 2) COMMENT 'Price at time of transaction',
    total_cost DECIMAL(15, 2) COMMENT 'Total cost of transaction',
    supplier_id BIGINT NULL COMMENT 'Supplier for purchases',
    used_by_user_id BIGINT COMMENT 'User who recorded the transaction',
    transaction_date DATE NOT NULL,
    reference_number VARCHAR(100) COMMENT 'Invoice/PO number for purchases',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (material_id) REFERENCES materials(id) ON DELETE RESTRICT,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE SET NULL,
    FOREIGN KEY (supplier_id) REFERENCES suppliers(id) ON DELETE SET NULL,
    FOREIGN KEY (used_by_user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_material_log_material (material_id),
    INDEX idx_material_log_project (project_id),
    INDEX idx_material_log_task (task_id),
    INDEX idx_material_log_type (transaction_type),
    INDEX idx_material_log_date (transaction_date)
) COMMENT='Material transaction history';

-- ========================================================================
-- MACHINES & EQUIPMENT
-- ========================================================================

-- Machines table: Equipment and machinery
CREATE TABLE machines (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    machine_code VARCHAR(50) NOT NULL UNIQUE COMMENT 'Unique equipment identifier',
    name VARCHAR(200) NOT NULL,
    machine_type VARCHAR(100) COMMENT 'Excavator, Crane, Mixer, etc.',
    manufacturer VARCHAR(100),
    model VARCHAR(100),
    serial_number VARCHAR(100),
    year_manufactured INT,
    purchase_date DATE,
    purchase_price DECIMAL(15, 2),
    current_value DECIMAL(15, 2) COMMENT 'Depreciated value',
    supplier_id BIGINT COMMENT 'Supplier/dealer',
    ownership_type ENUM('owned', 'rented', 'leased') DEFAULT 'owned',
    hourly_rate DECIMAL(10, 2) COMMENT 'Cost per hour of operation',
    status ENUM('available', 'in_use', 'maintenance', 'retired') DEFAULT 'available',
    current_project_id BIGINT NULL COMMENT 'Currently assigned project',
    location VARCHAR(200),
    last_maintenance_date DATE,
    next_maintenance_date DATE,
    specifications TEXT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (supplier_id) REFERENCES suppliers(id) ON DELETE SET NULL,
    FOREIGN KEY (current_project_id) REFERENCES projects(id) ON DELETE SET NULL,
    INDEX idx_machine_code (machine_code),
    INDEX idx_machine_type (machine_type),
    INDEX idx_machine_status (status),
    INDEX idx_machine_project (current_project_id)
) COMMENT='Construction equipment and machinery';

-- Machine Maintenance: Maintenance records
CREATE TABLE machine_maintenance (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    machine_id BIGINT NOT NULL,
    maintenance_type ENUM('routine', 'repair', 'inspection', 'emergency') NOT NULL,
    maintenance_date DATE NOT NULL,
    performed_by VARCHAR(200) COMMENT 'Technician or company',
    description TEXT NOT NULL,
    cost DECIMAL(12, 2),
    parts_replaced TEXT,
    next_maintenance_date DATE,
    downtime_hours DECIMAL(8, 2) COMMENT 'Hours machine was unavailable',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE,
    INDEX idx_maintenance_machine (machine_id),
    INDEX idx_maintenance_date (maintenance_date),
    INDEX idx_maintenance_type (maintenance_type)
) COMMENT='Machine maintenance and repair history';

-- Machine Usage Logs: Track equipment usage
CREATE TABLE machine_usage_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    machine_id BIGINT NOT NULL,
    project_id BIGINT NOT NULL,
    task_id BIGINT NULL,
    operator_id BIGINT COMMENT 'Employee operating the machine',
    usage_date DATE NOT NULL,
    start_time TIME,
    end_time TIME,
    hours_used DECIMAL(8, 2) NOT NULL,
    hourly_cost DECIMAL(10, 2) COMMENT 'Cost rate at time of use',
    total_cost DECIMAL(12, 2) COMMENT 'Total cost for this usage',
    fuel_consumed DECIMAL(10, 2) COMMENT 'Fuel consumption in liters',
    meter_reading_start DECIMAL(12, 2) COMMENT 'Odometer/hour meter start',
    meter_reading_end DECIMAL(12, 2) COMMENT 'Odometer/hour meter end',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE RESTRICT,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE SET NULL,
    FOREIGN KEY (operator_id) REFERENCES employees(id) ON DELETE SET NULL,
    INDEX idx_machine_usage_machine (machine_id),
    INDEX idx_machine_usage_project (project_id),
    INDEX idx_machine_usage_date (usage_date),
    INDEX idx_machine_usage_operator (operator_id)
) COMMENT='Machine and equipment usage tracking';

-- ========================================================================
-- TASKS & ASSIGNMENTS
-- ========================================================================

-- Tasks table: Project tasks and work items
CREATE TABLE tasks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    project_id BIGINT NOT NULL,
    parent_task_id BIGINT NULL COMMENT 'For subtasks and task hierarchy',
    task_code VARCHAR(50) COMMENT 'Task identifier within project',
    name VARCHAR(200) NOT NULL,
    description TEXT,
    task_type VARCHAR(100) COMMENT 'Foundation, Framing, Electrical, etc.',
    status ENUM('pending', 'in_progress', 'on_hold', 'completed', 'cancelled') DEFAULT 'pending',
    priority ENUM('low', 'medium', 'high', 'critical') DEFAULT 'medium',
    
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
    assigned_to_user_id BIGINT COMMENT 'Primary person responsible',
    
    -- Dependencies
    dependencies TEXT COMMENT 'JSON array of task IDs this task depends on',
    
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (parent_task_id) REFERENCES tasks(id) ON DELETE SET NULL,
    FOREIGN KEY (assigned_to_user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_task_project (project_id),
    INDEX idx_task_parent (parent_task_id),
    INDEX idx_task_status (status),
    INDEX idx_task_assigned (assigned_to_user_id),
    INDEX idx_task_dates (planned_start_date, planned_end_date),
    INDEX idx_task_priority (priority)
) COMMENT='Project tasks and work breakdown structure';

-- Task Assignments: Multiple users can be assigned to tasks
CREATE TABLE task_assignments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    task_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    assigned_date DATE NOT NULL,
    role_in_task VARCHAR(100) COMMENT 'Lead, Assistant, Supervisor, etc.',
    estimated_hours DECIMAL(10, 2),
    actual_hours DECIMAL(10, 2),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_task_user (task_id, user_id),
    INDEX idx_assignment_task (task_id),
    INDEX idx_assignment_user (user_id)
) COMMENT='User assignments to tasks';

-- ========================================================================
-- BUDGET MANAGEMENT
-- ========================================================================

-- Budget Categories: Categories for expense tracking
CREATE TABLE budget_categories (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    parent_category_id BIGINT NULL COMMENT 'For category hierarchy',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (parent_category_id) REFERENCES budget_categories(id) ON DELETE SET NULL,
    INDEX idx_category_parent (parent_category_id)
) COMMENT='Budget and expense categories';

-- Project Budget Categories: Allocate budget to categories per project
CREATE TABLE project_budget_categories (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    project_id BIGINT NOT NULL,
    budget_category_id BIGINT NOT NULL,
    allocated_amount DECIMAL(15, 2) NOT NULL,
    spent_amount DECIMAL(15, 2) DEFAULT 0,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (budget_category_id) REFERENCES budget_categories(id) ON DELETE RESTRICT,
    UNIQUE KEY unique_project_category (project_id, budget_category_id),
    INDEX idx_project_budget_project (project_id),
    INDEX idx_project_budget_category (budget_category_id)
) COMMENT='Budget allocation by category for projects';

-- Project Expenses: Track all project expenses
CREATE TABLE project_expenses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    project_id BIGINT NOT NULL,
    budget_category_id BIGINT NOT NULL,
    task_id BIGINT NULL COMMENT 'Task related to this expense',
    expense_type ENUM('material', 'labor', 'equipment', 'subcontractor', 'permit', 'overhead', 'other') NOT NULL,
    description TEXT NOT NULL,
    amount DECIMAL(15, 2) NOT NULL,
    expense_date DATE NOT NULL,
    payment_method ENUM('cash', 'bank_transfer', 'check', 'credit_card', 'invoice') DEFAULT 'invoice',
    payment_status ENUM('pending', 'paid', 'cancelled') DEFAULT 'pending',
    payment_date DATE,
    supplier_id BIGINT NULL COMMENT 'Supplier for this expense',
    reference_number VARCHAR(100) COMMENT 'Invoice/receipt number',
    approved_by_user_id BIGINT COMMENT 'User who approved this expense',
    recorded_by_user_id BIGINT COMMENT 'User who recorded this expense',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (budget_category_id) REFERENCES budget_categories(id) ON DELETE RESTRICT,
    FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE SET NULL,
    FOREIGN KEY (supplier_id) REFERENCES suppliers(id) ON DELETE SET NULL,
    FOREIGN KEY (approved_by_user_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (recorded_by_user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_expense_project (project_id),
    INDEX idx_expense_category (budget_category_id),
    INDEX idx_expense_task (task_id),
    INDEX idx_expense_type (expense_type),
    INDEX idx_expense_date (expense_date),
    INDEX idx_expense_status (payment_status)
) COMMENT='All project expenses and costs';

-- ========================================================================
-- ACTIVITY LOGS & AUDIT TRAILS
-- ========================================================================

-- Project Logs: Track project-level changes and events
CREATE TABLE project_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    project_id BIGINT NOT NULL,
    user_id BIGINT NULL COMMENT 'User who made the change',
    action_type VARCHAR(50) NOT NULL COMMENT 'created, updated, status_changed, etc.',
    description TEXT NOT NULL,
    old_value TEXT COMMENT 'Previous value (JSON for complex changes)',
    new_value TEXT COMMENT 'New value (JSON for complex changes)',
    ip_address VARCHAR(45),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_project_log_project (project_id),
    INDEX idx_project_log_user (user_id),
    INDEX idx_project_log_action (action_type),
    INDEX idx_project_log_date (created_at)
) COMMENT='Audit trail for project changes';

-- Task Logs: Track task-level changes and events
CREATE TABLE task_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    task_id BIGINT NOT NULL,
    user_id BIGINT NULL,
    action_type VARCHAR(50) NOT NULL,
    description TEXT NOT NULL,
    old_value TEXT,
    new_value TEXT,
    ip_address VARCHAR(45),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_task_log_task (task_id),
    INDEX idx_task_log_user (user_id),
    INDEX idx_task_log_action (action_type),
    INDEX idx_task_log_date (created_at)
) COMMENT='Audit trail for task changes';

-- Employee Work Logs: Daily time tracking for employees
CREATE TABLE employee_work_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    employee_id BIGINT NOT NULL,
    project_id BIGINT NULL,
    task_id BIGINT NULL,
    work_date DATE NOT NULL,
    clock_in TIME,
    clock_out TIME,
    hours_worked DECIMAL(8, 2) NOT NULL,
    overtime_hours DECIMAL(8, 2) DEFAULT 0,
    work_type ENUM('regular', 'overtime', 'weekend', 'holiday') DEFAULT 'regular',
    description TEXT COMMENT 'Work performed',
    location VARCHAR(200),
    approved_by_user_id BIGINT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE SET NULL,
    FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE SET NULL,
    FOREIGN KEY (approved_by_user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_work_log_employee (employee_id),
    INDEX idx_work_log_project (project_id),
    INDEX idx_work_log_task (task_id),
    INDEX idx_work_log_date (work_date)
) COMMENT='Employee daily work and time tracking';

-- Expense Logs: Track changes to expenses
CREATE TABLE expense_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    expense_id BIGINT NOT NULL,
    user_id BIGINT NULL,
    action_type VARCHAR(50) NOT NULL COMMENT 'created, updated, approved, paid, etc.',
    description TEXT NOT NULL,
    old_value TEXT,
    new_value TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (expense_id) REFERENCES project_expenses(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_expense_log_expense (expense_id),
    INDEX idx_expense_log_user (user_id),
    INDEX idx_expense_log_date (created_at)
) COMMENT='Audit trail for expense changes';

-- Salary Logs: Track salary payment changes
CREATE TABLE salary_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    salary_id BIGINT NOT NULL,
    user_id BIGINT NULL,
    action_type VARCHAR(50) NOT NULL COMMENT 'created, updated, paid, cancelled, etc.',
    description TEXT NOT NULL,
    old_value TEXT,
    new_value TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (salary_id) REFERENCES employee_salaries(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_salary_log_salary (salary_id),
    INDEX idx_salary_log_user (user_id),
    INDEX idx_salary_log_date (created_at)
) COMMENT='Audit trail for salary payment changes';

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
