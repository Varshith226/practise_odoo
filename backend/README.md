# Subscription Backend API

A Node.js + Express.js backend for managing subscriptions and invoices using Sequelize ORM.

## Prerequisites

- Node.js v18+
- npm v9+
- PostgreSQL (optional; SQLite is used as fallback)

## Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Configuration

### SQLite (Default - No Setup Required)

The backend uses SQLite by default for local development. A `database.sqlite` file will be created automatically when you start the server.

### PostgreSQL

To use PostgreSQL instead:

1. Create a `.env` file in the `backend` directory based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

2. Update `.env` with your PostgreSQL credentials:
   ```
   PGHOST=localhost
   PGPORT=5432
   PGDATABASE=subscription_db
   PGUSER=postgres
   PGPASSWORD=your_password
   ```

3. Ensure PostgreSQL is running and the database exists (or Sequelize will error).

## Running the Server

Start the development server:
```bash
npm start
```

The server will listen on **http://localhost:5000**

Expected output:
```
Server running on port 5000
Database & tables created!
```

## API Endpoints

### Subscriptions
- `GET /api/subscriptions` - List all subscriptions
- `POST /api/subscriptions/:id/send-quotation` - Send quotation
- `POST /api/subscriptions/:id/confirm` - Confirm subscription
- `POST /api/subscriptions/:id/create-invoice` - Create invoice from subscription

### Invoices
- `POST /api/invoices/:id/confirm` - Confirm invoice
- `POST /api/invoices/:id/cancel` - Cancel invoice
- `POST /api/invoices/:id/reset` - Reset cancelled invoice to draft

## Database

The backend uses Sequelize ORM with the following models:
- **Subscription** - Customer subscriptions with status tracking
- **Invoice** - Invoices linked to subscriptions
- **SubscriptionItem** & **InvoiceItem** - Line items for subscriptions/invoices

### Supported Status Values
- **Subscription**: Draft, Quotation Sent, Confirmed, Cancelled
- **Invoice**: Draft, Confirmed, Cancelled

## Notes

- Database schema is automatically synced on startup (`sequelize.sync({ alter: true })`)
- Tables are created if they don't exist
- SQLite file stored at: `database.sqlite` (in backend root)
