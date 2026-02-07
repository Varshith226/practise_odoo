const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config();

// If Postgres env vars are provided, use Postgres; otherwise fall back to SQLite for local dev
let sequelize;
if (process.env.PGHOST || process.env.DATABASE_URL || process.env.PGDATABASE) {
  sequelize = new Sequelize(process.env.PGDATABASE || process.env.DATABASE_NAME || 'database_name', process.env.PGUSER || process.env.DATABASE_USER || 'username', process.env.PGPASSWORD || process.env.DATABASE_PASSWORD || 'password', {
    host: process.env.PGHOST || 'localhost',
    dialect: 'postgres',
    logging: false
  });
} else {
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: process.env.SQLITE_FILE || 'database.sqlite',
    logging: false
  });
}

// --- 1. Subscription Model ---
const Subscription = sequelize.define('Subscription', {
  customerName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  totalAmount: {
    type: DataTypes.FLOAT,
    defaultValue: 0.0
  },
  status: {
    type: DataTypes.ENUM('Draft', 'Quotation Sent', 'Confirmed', 'Cancelled'),
    defaultValue: 'Draft'
  }
});

// --- 2. Invoice Model ---
const Invoice = sequelize.define('Invoice', {
  amountDue: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('Draft', 'Confirmed', 'Cancelled'),
    defaultValue: 'Draft'
  }
});

// --- 3. Relationships ---
Subscription.hasMany(Invoice);
Invoice.belongsTo(Subscription);

// Sync database (creates tables)
sequelize.sync({ alter: true }).then(() => {
  console.log("Database & tables created!");
});

module.exports = { Subscription, Invoice };