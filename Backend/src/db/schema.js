const { pgTable, serial, varchar, timestamp, integer, text, numeric } = require("drizzle-orm/pg-core");

const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  password: varchar("password", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});


const userProfile = pgTable("user_profile", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .notNull()
    .unique()
    .references(() => users.id),
  name: varchar("name", { length: 100 }).notNull(),
  phone: varchar("phone", { length: 10 }).notNull(),
  dob: varchar("dob", { length: 10 }).notNull(),
  address: varchar("address", { length: 300 }),
  photo: text("photo"),
});

const wallets = pgTable("wallets", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .notNull()
    .unique()
    .references(() => users.id),
  balance: numeric("balance", {
    precision: 12,
    scale: 2
  }).notNull().default("0.00"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

const walletTransactions = pgTable("wallet_transactions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id),
  type: varchar("type", { length: 20 }).notNull(),
  amount: numeric("amount", {
    precision: 12,
    scale: 2
  }).notNull(),
  status: varchar("status", { length: 20 })
    .notNull()
    .default("success"),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow(),
});

const supportTickets = pgTable("support_tickets", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id),
  subject: varchar("subject", { length: 200 }).notNull(),
  description: text("description").notNull(),
  category: varchar("category", { length: 50 }).notNull(),
  priority: varchar("priority", { length: 20 }).notNull(),
  status: varchar("status", { length: 20 })
    .notNull()
    .default("open"),
  attachment: text("attachment"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

const supportMessages = pgTable("support_messages", {
  id: serial("id").primaryKey(),
  ticketId: integer("ticket_id")
    .notNull()
    .references(() => supportTickets.id),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id),
  senderType: varchar("sender_type", { length: 20 })
    .notNull()
    .default("customer"),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});



module.exports = { users, userProfile, wallets, walletTransactions, supportTickets, supportMessages };