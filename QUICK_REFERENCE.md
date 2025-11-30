# ⚡ FortMart - Quick Reference Card

## 🚀 Getting Started (30 seconds)

```bash
npm install                 # Install dependencies
cp .env.example .env       # Copy environment template
# Edit .env with your Discord bot token
npm start                  # Start bot + web panel
```

**Visit**: http://localhost:3000

---

## 🎯 Essential Commands

### Setup (First Time)
```
/setup_tickets
  - Select support channel
  - Select ticket category
  - Select staff role
  - Select log channel
```

### Product Management
```
/add_product [id] [name] [description] [image_url] [stock]
/edit_product [id] [name?] [stock?] [status?]
/post_product [id] [channel]
/list_products
/delete_product [id]
/set_stock [id] [stock]
/toggle_status [id] [available|out_of_stock|coming_soon|paused]
```

### Analytics
```
/sales_stats
```

---

## 🌐 Web Panel URLs

| Page | URL | Purpose |
|------|-----|---------|
| Login | `http://localhost:3000` | Access admin panel |
| Dashboard | `/dashboard` | View statistics |
| Products | `/products` | List all products |
| Create | `/products/create` | Add new product |
| Edit | `/products/edit/[id]` | Edit product |
| Logout | `/logout` | Logout |

---

## 🔑 Environment Variables

```env
DISCORD_TOKEN=your_bot_token
DISCORD_CLIENT_ID=your_client_id
GUILD_ID=your_server_id
PANEL_PORT=3000
PANEL_USERNAME=admin
PANEL_PASSWORD=password123
```

---

## 📱 User Buttons

| Button | Action |
|--------|--------|
| 🎫 Open Ticket | Opens modal to create support ticket |
| 🛒 Buy Now | Opens modal to make purchase offer |
| ✅ Check Availability | Shows product availability (ephemeral) |
| 🔴 Close Ticket | Closes and deletes ticket channel |

---

## 📊 Data Structure

### Product
```json
{
  "id": "OG001",
  "name": "Fortnite OG",
  "description": "Premium account",
  "imageUrl": "https://...",
  "features": ["Email Changeable", "Full Access"],
  "stock": 5,
  "status": "available",
  "createdAt": "2025-01-01T00:00:00Z",
  "updatedAt": "2025-01-01T00:00:00Z"
}
```

### Stats
```json
{
  "totalTickets": 0,
  "totalSalesRequests": 0,
  "productsRequested": { "OG001": 5 }
}
```

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Commands not showing | Run `/setup_tickets` or restart bot |
| Panel won't load | Check port 3000, verify .env credentials |
| Products not saving | Check `data/` folder permissions |
| Bot offline | Check DISCORD_TOKEN in .env |
| Tickets not creating | Verify channels/roles in Discord |

---

## 📂 Important Files

| File | Purpose |
|------|---------|
| `index.js` | Start here - main entry point |
| `.env` | Your credentials (create from .env.example) |
| `config/config.json` | Auto-generated bot configuration |
| `data/products.json` | Product database |
| `data/stats.json` | Statistics database |

---

## 🎨 Customization

- **Bot name**: Change in embeds throughout code
- **Colors**: Edit hex codes in command files
- **Panel UI**: Edit Tailwind classes in `src/panel/views/`
- **Buttons**: Edit button labels in handlers
- **Error messages**: Update strings in command files

---

## 📖 Documentation Files

1. **README.md** - Full documentation
2. **SETUP.md** - Setup instructions
3. **TESTING_GUIDE.md** - Test scenarios
4. **DIRECTORY_STRUCTURE.md** - File organization

---

## ✅ Quick Checklist

- [ ] Run `npm install`
- [ ] Copy `.env.example` to `.env`
- [ ] Add Discord credentials to `.env`
- [ ] Run `npm start`
- [ ] Execute `/setup_tickets`
- [ ] Add test product with `/add_product`
- [ ] Post product with `/post_product`
- [ ] Test buttons in Discord
- [ ] Login to web panel
- [ ] Verify dashboard loads

---

## 🎯 Common Tasks

### Add a Product
```
/add_product id:PROD001 name:"My Product" description:"..." image_url:"https://..." stock:5
```

### Post Product to Shop
```
/post_product id:PROD001 channel:#shop
```

### Update Stock
```
/set_stock id:PROD001 stock:3
```

### View All Products
```
/list_products
```

### Check Statistics
```
/sales_stats
```

### Create in Web Panel
1. Go to http://localhost:3000/products/create
2. Fill form
3. Click "Create Product"

### Edit in Web Panel
1. Go to http://localhost:3000/products
2. Click "Edit" on product
3. Make changes
4. Click "Update Product"

### Delete in Web Panel
1. Go to http://localhost:3000/products
2. Click "Delete" on product
3. Confirm deletion

---

## 🔐 Credentials

**Web Panel**
- Default username: `admin`
- Default password: `password123`
- Change in `.env` file

**Discord Bot**
- Requires bot token from Discord Developer Portal
- Must be in the configured Discord server (GUILD_ID)

---

## 📞 Getting Help

1. Check `README.md` for full documentation
2. Review `SETUP.md` for setup issues
3. See `TESTING_GUIDE.md` for testing
4. Check code comments for implementation details
5. Review `.env.example` for configuration

---

## 🎁 What You Get

✅ 29 JavaScript files (all working)
✅ 5 documentation files
✅ 9 slash commands
✅ 6 button/modal handlers
✅ Web admin panel
✅ JSON data storage
✅ Production-ready code
✅ Complete setup guide

---

**FortMart Ready! 🚀**

*All commands are admin-only (Manage Guild permission required)*
*Users can create tickets, request products, and check availability*
