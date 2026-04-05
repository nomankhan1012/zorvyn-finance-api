Zorvyn Finance Data Processing and Access Control API
A production-ready backend service designed for financial data management and role-based access control (RBAC). This API provides a secure, maintainable, and scalable architecture for managing financial records and generating analytics.

✨ Core Features

Granular Role-Based Access Control (RBAC) — Defined access levels for Admin, Analyst, and Viewer roles
Advanced Financial Analytics — Dashboard APIs with Income vs. Expenses, Net Balance, Categorical Breakdown, and Monthly Trends
Dynamic Records Management — Full CRUD with filtering, sorting, and pagination
Layered Architecture — Clean Controller-Service-Model pattern for testability and maintainability
RESTful API Documentation — Integrated Swagger UI for interactive API exploration
Security Implementation — JWT auth, Bcrypt hashing, Helmet headers, CORS, and Rate Limiting
Automated Testing — Unit and integration tests using Jest and Supertest


🛠️ Technical Stack
LayerTechnologyRuntimeNode.js (v18+)LanguageTypeScript (Strict Mode)FrameworkExpress.jsDatabasePostgreSQLORMSequelizeAuthJWT (jsonwebtoken + bcryptjs)ValidationYupTestingJest + SupertestDocumentationSwagger (swagger-jsdoc + swagger-ui-express)

📁 Project Structure
src/
├── config/             # Database and application configuration
├── models/             # Sequelize models and database schemas
├── middlewares/        # Security, Authentication, and Error Handling
├── modules/            # Domain-specific modules
│   ├── auth/           # Authentication and Token management
│   ├── users/          # User management and authorization
│   ├── records/        # Financial records CRUD operations
│   └── dashboard/      # Analytics and data aggregation
├── utils/              # Shared utilities, Error classes, response formatters
└── types/              # Global TypeScript type definitions

⚙️ Setup and Installation
1. Prerequisites

Node.js v18 or higher
npm
Docker (for PostgreSQL)

2. Environment Configuration
bashcp .env.example .env
Configure all database and authentication variables in .env.
3. Start Database
bashnpm run docker:up
4. Install and Seed
bashnpm install
npm run seed
5. Start Development Server
bashnpm run dev
API available at: http://localhost:3000
Swagger docs at: http://localhost:3000/api-docs

👥 Roles and Permissions
RoleAccess LevelDescriptionViewerRead-OnlyDashboard summary and trend analyticsAnalystFull ReadRecords and all dashboard analyticsAdminFull ManagementFull CRUD for records and user management
Seeded Credentials
RoleEmailPasswordAdminadmin@zorvyn.compassword123Analystanalyst@zorvyn.compassword123Viewerviewer@zorvyn.compassword123

🧪 Testing
bashnpm test

🚀 API Endpoints
Auth
POST   /api/auth/register     # Register new user
POST   /api/auth/login        # Login and get JWT token
Users (Admin only)
GET    /api/users             # List all users
PATCH  /api/users/:id         # Update user role/status
DELETE /api/users/:id         # Delete user
Financial Records
GET    /api/records           # List records (with filters)
POST   /api/records           # Create record (Admin/Analyst)
GET    /api/records/:id       # Get single record
PUT    /api/records/:id       # Update record (Admin)
DELETE /api/records/:id       # Soft delete record (Admin)
Dashboard
GET    /api/dashboard/summary          # Total income, expenses, net balance
GET    /api/dashboard/categories       # Category-wise totals
GET    /api/dashboard/trends           # Monthly/weekly trends
GET    /api/dashboard/recent           # Recent activity

📝 Implementation Details

Service-Based Logic — Business logic encapsulated in service layers for clean, testable controllers
Soft Deletes — Financial records use Sequelize paranoid mode to prevent accidental data loss
Automated Role Assignment — First registered user gets Admin role; subsequent users get Viewer
Aggregate Queries — Monthly trends use PostgreSQL date_trunc for accurate temporal grouping
Standardized Responses — All responses follow: { success, message, data, meta? }


🔐 Environment Variables
envNODE_ENV=development
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=zorvyn_finance
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d

© 2026 Zorvyn FinTech API Implementation by Noman Khan