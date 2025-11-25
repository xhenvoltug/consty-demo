# CONSTY - Construction Management System Database

## 📋 Overview

This directory contains the complete production-grade database schema for the CONSTY Construction Management System. The schema is designed to support enterprise-level construction project management with comprehensive tracking of projects, resources, finances, and operations.

## 🗄️ Database Files

- **`schema_mysql.sql`** - MySQL-compatible schema (also compatible with MariaDB)
- **`schema_postgresql.sql`** - PostgreSQL-optimized schema with custom types and triggers

## 🏗️ Schema Architecture

### Core Modules

#### 1. **Authentication & Authorization**
- `roles` - User role definitions (admin, project_manager, employee, contractor)
- `users` - System users with authentication credentials

#### 2. **Human Resources**
- `employees` - Employee details and employment information
- `employee_salaries` - Salary payments and compensation tracking
- `employee_work_logs` - Daily time tracking and attendance

#### 3. **Clients & Projects**
- `clients` - Client/customer information
- `projects` - Construction projects with budgets, timelines, and status
- `project_team_members` - Team assignments to projects

#### 4. **Architects**
- `architects` - Architect profiles and qualifications
- `project_architects` - Architect assignments to specific projects

#### 5. **Suppliers**
- `suppliers` - Material and equipment suppliers

#### 6. **Materials Management**
- `materials` - Materials catalog with pricing
- `material_inventory` - Stock levels by location
- `material_usage_logs` - Material transactions and consumption

#### 7. **Equipment Management**
- `machines` - Construction equipment and machinery
- `machine_maintenance` - Maintenance and repair records
- `machine_usage_logs` - Equipment usage tracking

#### 8. **Tasks & Work Breakdown**
- `tasks` - Project tasks with hierarchy support
- `task_assignments` - User assignments to tasks

#### 9. **Budget & Financial Management**
- `budget_categories` - Expense category definitions
- `project_budget_categories` - Budget allocation by project
- `project_expenses` - All project expenses and costs

#### 10. **Audit & Activity Logs**
- `project_logs` - Project change history
- `task_logs` - Task modification tracking
- `expense_logs` - Expense change audit trail
- `salary_logs` - Salary payment history

## 📊 Database Statistics

- **Total Tables**: 32
- **Relationships**: 50+ foreign key constraints
- **Indexes**: 100+ optimized indexes for query performance
- **Audit Trails**: 5 dedicated logging tables

## 🔑 Key Features

### 1. **Foreign Key Integrity**
All relationships use proper foreign key constraints with appropriate ON DELETE actions:
- `CASCADE` - Auto-delete related records (e.g., project deletion removes tasks)
- `RESTRICT` - Prevent deletion if dependencies exist (e.g., can't delete client with active projects)
- `SET NULL` - Nullify references (e.g., optional supplier references)

### 2. **Comprehensive Indexing**
Indexes on all frequently queried columns:
- Primary and foreign keys
- Status and type fields
- Date ranges for timeline queries
- Email and code fields for lookups

### 3. **Timestamp Tracking**
Every table includes:
- `created_at` - Record creation timestamp
- `updated_at` - Last modification timestamp (auto-updated)

### 4. **Flexible Enumerations**
Status fields use appropriate enum types:
- Project status: planning, active, on_hold, completed, cancelled
- Priority levels: low, medium, high, critical
- Payment status: pending, paid, cancelled

### 5. **Hierarchical Data Support**
- Tasks support parent-child relationships for subtasks
- Budget categories support hierarchical organization
- Projects can be broken down into detailed work structures

### 6. **Financial Tracking**
- Budget allocation by category
- Actual vs. estimated cost tracking
- Multiple currency support
- Payment status tracking
- Retention and contract value management

### 7. **Resource Management**
- Material inventory with reorder levels
- Equipment availability and maintenance scheduling
- Employee time tracking and payroll
- Supplier rating and credit limit management

## 🚀 Installation

### MySQL/MariaDB

```bash
mysql -u root -p < database/schema_mysql.sql
```

Or via MySQL client:
```sql
SOURCE database/schema_mysql.sql;
```

### PostgreSQL

```bash
psql -U postgres -d consty < database/schema_postgresql.sql
```

Or via psql client:
```sql
\i database/schema_postgresql.sql
```

## 🔄 MySQL vs PostgreSQL Differences

### MySQL Version
- Uses `AUTO_INCREMENT` for primary keys
- Uses `ENUM` columns directly in table definitions
- Uses `ON UPDATE CURRENT_TIMESTAMP` for automatic timestamp updates
- Compatible with MySQL 5.7+ and MariaDB 10.2+

### PostgreSQL Version
- Uses `BIGSERIAL` for auto-incrementing primary keys
- Uses custom `TYPE` definitions for enums (more maintainable)
- Uses triggers with `update_updated_at_column()` function for timestamp updates
- Includes comprehensive `COMMENT ON` statements for documentation
- Uses `CASCADE` in DROP statements for cleaner resets

## 📈 Performance Optimization

### Recommended Configurations

#### MySQL
```ini
innodb_buffer_pool_size = 1G
innodb_log_file_size = 256M
max_connections = 200
query_cache_size = 64M
```

#### PostgreSQL
```ini
shared_buffers = 1GB
effective_cache_size = 3GB
work_mem = 16MB
maintenance_work_mem = 256MB
max_connections = 200
```

### Index Strategy
- All foreign keys are indexed
- Composite indexes on frequently joined columns
- Date range indexes for timeline queries
- Status field indexes for filtering

## 🔐 Security Considerations

1. **Password Hashing**: Store only hashed passwords in `users.password_hash`
2. **Audit Trails**: All major tables have corresponding log tables
3. **Soft Deletes**: Consider adding `deleted_at` columns for soft delete patterns
4. **IP Tracking**: Log tables capture IP addresses for security audits
5. **User Permissions**: Use role-based access control (RBAC) at application level

## 📝 Sample Queries

### Get Project Overview with Budget
```sql
SELECT 
    p.name AS project_name,
    c.name AS client_name,
    u.first_name || ' ' || u.last_name AS project_manager,
    p.total_budget,
    p.current_spent,
    (p.total_budget - p.current_spent) AS remaining_budget,
    p.completion_percentage,
    p.status
FROM projects p
JOIN clients c ON p.client_id = c.id
JOIN users u ON p.project_manager_id = u.id
WHERE p.status = 'active'
ORDER BY p.completion_percentage DESC;
```

### Get Active Tasks with Assignments
```sql
SELECT 
    t.name AS task_name,
    p.name AS project_name,
    t.status,
    t.priority,
    u.first_name || ' ' || u.last_name AS assigned_to,
    t.planned_end_date,
    t.completion_percentage
FROM tasks t
JOIN projects p ON t.project_id = p.id
LEFT JOIN users u ON t.assigned_to_user_id = u.id
WHERE t.status IN ('pending', 'in_progress')
ORDER BY t.priority DESC, t.planned_end_date ASC;
```

### Material Inventory with Low Stock Alert
```sql
SELECT 
    m.name AS material_name,
    m.category,
    m.reorder_level,
    SUM(mi.quantity_available) AS total_stock,
    s.name AS supplier_name
FROM materials m
LEFT JOIN material_inventory mi ON m.id = mi.material_id
LEFT JOIN suppliers s ON m.supplier_id = s.id
WHERE m.is_active = TRUE
GROUP BY m.id, m.name, m.category, m.reorder_level, s.name
HAVING SUM(mi.quantity_available) < m.reorder_level OR SUM(mi.quantity_available) IS NULL
ORDER BY m.category, m.name;
```

### Project Expenses by Category
```sql
SELECT 
    p.name AS project_name,
    bc.name AS category,
    pbc.allocated_amount,
    SUM(pe.amount) AS spent_amount,
    (pbc.allocated_amount - COALESCE(SUM(pe.amount), 0)) AS remaining
FROM projects p
JOIN project_budget_categories pbc ON p.id = pbc.project_id
JOIN budget_categories bc ON pbc.budget_category_id = bc.id
LEFT JOIN project_expenses pe ON p.id = pe.project_id AND pe.budget_category_id = bc.id
WHERE p.id = 1
GROUP BY p.name, bc.name, pbc.allocated_amount
ORDER BY bc.name;
```

### Employee Timesheet Report
```sql
SELECT 
    e.employee_code,
    u.first_name || ' ' || u.last_name AS employee_name,
    p.name AS project_name,
    ewl.work_date,
    ewl.hours_worked,
    ewl.overtime_hours,
    ewl.work_type
FROM employee_work_logs ewl
JOIN employees e ON ewl.employee_id = e.id
JOIN users u ON e.user_id = u.id
LEFT JOIN projects p ON ewl.project_id = p.id
WHERE ewl.work_date BETWEEN '2025-11-01' AND '2025-11-30'
ORDER BY e.employee_code, ewl.work_date;
```

## 🔧 Maintenance

### Regular Tasks
1. **Backup**: Daily automated backups recommended
2. **Index Optimization**: Monthly ANALYZE/OPTIMIZE tables
3. **Log Cleanup**: Archive old audit logs (older than 2 years)
4. **Statistics Update**: Weekly update table statistics

### MySQL Maintenance
```sql
-- Optimize tables
OPTIMIZE TABLE projects, tasks, materials, machines;

-- Analyze tables
ANALYZE TABLE projects, tasks, project_expenses;
```

### PostgreSQL Maintenance
```sql
-- Vacuum and analyze
VACUUM ANALYZE;

-- Reindex if needed
REINDEX DATABASE consty;
```

## 📚 Additional Documentation

- **Entity Relationship Diagram**: See ERD.png (to be generated)
- **API Integration Guide**: See ../docs/api-integration.md
- **Migration Guide**: See MIGRATION.md
- **Business Logic**: See ../docs/business-rules.md

## 🆘 Support

For schema-related questions or issues:
1. Check inline comments in SQL files
2. Review this documentation
3. Contact database administrator
4. Submit issue with schema version details

## 📄 License

Copyright © 2025 CONSTY Construction Management System. All rights reserved.

---

**Schema Version**: 1.0  
**Last Updated**: November 25, 2025  
**Compatibility**: MySQL 5.7+, MariaDB 10.2+, PostgreSQL 12+
