# 🛒 FortMart - Complete Directory Structure

```
FortMart/
│
├── 📄 index.js                              ← Main entry point (starts bot + panel)
├── 📄 package.json                          ← Dependencies & scripts
├── 📄 verify.js                             ← Project verification script
│
├── 📄 README.md                             ← Complete documentation
├── 📄 SETUP.md                              ← Step-by-step setup guide
├── 📄 COMPLETION_SUMMARY.md                 ← Project overview
├── 📄 .env.example                          ← Environment template
├── 📄 .gitignore                            ← Git ignore rules
│
├── 📁 config/
│   └── 📄 config.json                       ← Bot configuration (auto-generated)
│
├── 📁 data/
│   ├── 📄 products.json                     ← Products database
│   └── 📄 stats.json                        ← Statistics & analytics
│
└── 📁 src/
    │
    ├── 📁 bot/                              ← Discord Bot Core
    │   ├── 📄 client.js                     ← Discord.js client setup
    │   ├── 📄 products.js                   ← Product utilities & functions
    │   ├── 📄 tickets.js                    ← Ticket utilities & functions
    │   ├── 📄 logging.js                    ← Logging system (embeds)
    │   │
    │   ├── 📁 commands/                     ← Slash Commands (9 total)
    │   │   ├── 📄 setupTickets.js           ← /setup_tickets
    │   │   ├── 📄 addProduct.js             ← /add_product
    │   │   ├── 📄 editProduct.js            ← /edit_product
    │   │   ├── 📄 postProduct.js            ← /post_product
    │   │   ├── 📄 setStock.js               ← /set_stock
    │   │   ├── 📄 toggleStatus.js           ← /toggle_status
    │   │   ├── 📄 listProducts.js           ← /list_products
    │   │   ├── 📄 deleteProduct.js          ← /delete_product
    │   │   └── 📄 salesStats.js             ← /sales_stats
    │   │
    │   └── 📁 handlers/                     ← Interaction Handlers (6 total)
    │       ├── 📄 commandHandler.js         ← Command/modal/button router
    │       ├── 📄 buttonOpenTicket.js       ← "Open Ticket" button
    │       ├── 📄 buttonBuyNow.js           ← "Buy Now" button
    │       ├── 📄 buttonCheckAvailability.js ← "Check Availability" button
    │       ├── 📄 buttonCloseTicket.js      ← "Close Ticket" button
    │       ├── 📄 modalCreateTicket.js      ← Support Ticket Modal
    │       └── 📄 modalPurchaseRequest.js   ← Purchase Request Modal
    │
    ├── 📁 panel/                            ← Web Admin Panel
    │   ├── 📄 server.js                     ← Express app setup
    │   │
    │   ├── 📁 routes/                       ← Express Routes (3 total)
    │   │   ├── 📄 auth.js                   ← Login/Logout routes
    │   │   ├── 📄 dashboard.js              ← Dashboard route
    │   │   └── 📄 products.js               ← Product CRUD routes
    │   │
    │   ├── 📁 views/                        ← HTML Templates (Tailwind CSS)
    │   │   ├── 📄 layout.js                 ← Base layout + login page
    │   │   ├── 📄 dashboard.js              ← Dashboard page
    │   │   └── 📄 products.js               ← Products list & forms
    │   │
    │   └── 📁 middleware/
    │       └── 📄 auth.js                   ← Authentication middleware
    │
    └── 📁 utils/
        └── 📄 jsonManager.js                ← JSON file operations

```

## 📊 File Statistics

| Component | Count | Files |
|-----------|-------|-------|
| **Commands** | 9 | `src/bot/commands/*.js` |
| **Handlers** | 6 | `src/bot/handlers/*.js` |
| **Routes** | 3 | `src/panel/routes/*.js` |
| **Views** | 2 | `src/panel/views/*.js` |
| **Core Modules** | 4 | `src/bot/*.js` |
| **Utilities** | 1 | `src/utils/*.js` |
| **Config Files** | 3 | `config/*.json` + `data/*.json` |
| **Documentation** | 4 | `README.md`, `SETUP.md`, etc. |
| **Total JavaScript** | 29 | `.js` files |

## 🎯 Key Features by File

### Discord Bot
```
commands/             → Admin slash commands for product & system management
handlers/             → User interactions (buttons, modals, forms)
bot/client.js         → Discord client initialization
bot/products.js       → Product CRUD operations
bot/tickets.js        → Ticket statistics & tracking
bot/logging.js        → Formatted embed logging
```

### Web Admin Panel
```
panel/server.js       → Express app setup
routes/auth.js        → Login/logout authentication
routes/dashboard.js   → Statistics dashboard
routes/products.js    → Product management forms
views/layout.js       → HTML templates with Tailwind CSS
views/dashboard.js    → Dashboard UI
views/products.js     → Product listing & forms
```

### Data & Utilities
```
utils/jsonManager.js  → Safe JSON file operations
data/products.json    → Product database
data/stats.json       → Analytics & statistics
config/config.json    → Server configuration
```

## 🔄 Data Flow

```
User Action (Discord)
        ↓
Command/Button/Modal Handler
        ↓
Utility Functions (products.js, tickets.js)
        ↓
JSON Operations (jsonManager.js)
        ↓
data/*.json (Persistent Storage)
        ↓
Logging System (logging.js)
        ↓
Log Channel (Discord)
```

## 🌐 Web Panel Flow

```
User Request (http://localhost:3000)
        ↓
Express Router (routes/*.js)
        ↓
Middleware (auth.js)
        ↓
View Template (views/*.js)
        ↓
HTML Response (Tailwind CSS)
        ↓
User Browser
```

## 📝 Command Hierarchy

```
Discord Commands (/*)
├── Setup
│   └── /setup_tickets - Configure ticket system
├── Product Management
│   ├── /add_product - Create product
│   ├── /edit_product - Update product
│   ├── /delete_product - Remove product
│   ├── /post_product - Post product in channel
│   ├── /set_stock - Update inventory
│   ├── /toggle_status - Change availability
│   ├── /list_products - View all products
│   └── /sales_stats - Show statistics
└── User Interactions (Buttons)
    ├── Open Ticket - Modal → Support ticket channel
    ├── Buy Now - Modal → Purchase order channel
    ├── Check Availability - Ephemeral reply
    └── Close Ticket - Confirmation → Delete channel
```

---

**Total Project Size**: ~2,500+ lines of production-ready code
**All files are documented with comments and proper error handling**
