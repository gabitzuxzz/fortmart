# 🧪 FortMart - Testing & Example Commands

## Prerequisites
- Bot is running: `npm start`
- Tickets are configured: `/setup_tickets` was executed
- Web panel is accessible: `http://localhost:3000`

---

## 🧪 Testing Checklist

### 1. Bot Connection
```
✅ Check console output for:
   - "Bot logged in as FortMart#1234"
   - "✓ Successfully registered X slash commands"
   - "✓ Successfully loaded X handlers"
   - "🚀 FortMart bot is ready!"
```

### 2. Web Panel
```
✅ Open http://localhost:3000 in browser
✅ Should see login page
✅ Login with credentials from .env
✅ Dashboard should show 0 products, 0 tickets
```

---

## 📝 Testing Commands

### Setup Tickets System (First Time)
```
Command: /setup_tickets
Parameters:
  - support_channel: #support (or any channel)
  - ticket_category: tickets (or any category)
  - staff_role: @Staff (or any role)
  - log_channel: #logs (or any channel)

Expected Result:
  ✅ Support panel embed posted in selected channel
  ✅ Config saved
  ✅ Success message shown
```

### Add Test Products
```
Command: /add_product
Parameters:
  - id: OG001
  - name: Fortnite OG Account
  - description: Premium account with rare skins
  - image_url: https://images.unsplash.com/photo-1578296566078-840f4a0c6e42?w=400
  - stock: 5

Expected Result:
  ✅ Product created
  ✅ Embed shows product details
```

### Add More Test Products
```
Command: /add_product
Parameters:
  - id: RARE001
  - name: Rare Skins Bundle
  - description: All battle pass skins
  - image_url: https://images.unsplash.com/photo-1611339555312-e607c04352fa?w=400
  - stock: 3

Command: /add_product
Parameters:
  - id: VBUCKS500
  - name: 500 V-Bucks
  - description: Virtual currency for Fortnite
  - image_url: https://images.unsplash.com/photo-1550432163-7613c3f5c470?w=400
  - stock: 100
```

### List All Products
```
Command: /list_products

Expected Result:
  ✅ Embed showing all 3 products
  ✅ Shows ID, name, stock, status
```

### Post Products to Channel
```
Command: /post_product
Parameters:
  - id: OG001
  - channel: #shop (or any channel)

Expected Result:
  ✅ Beautiful product embed with:
    - Title: Fortnite OG Account
    - Image
    - Features list
    - Status & Stock
    - "Check Availability" button
    - "Buy Now" button
```

### Test "Check Availability" Button
```
Action: Click "Check Availability" on product embed

Expected Result:
  ✅ Ephemeral reply (only you see it):
    "✅ This product is currently available. (5 in stock)"
```

### Test "Buy Now" Button
```
Action: Click "Buy Now" on product embed

Expected Result:
  ✅ Modal form appears with fields:
    - Your Email for Invoice
    - Offer Price (You Decide)
    - Payment Method

Fill Form:
  - Email: your.email@example.com
  - Price: 29.99
  - Method: PayPal

Expected Result:
  ✅ Purchase order channel created (order-og001-yourname)
  ✅ Order embed shows all details
  ✅ Staff role mentioned
  ✅ Stats updated in /sales_stats
```

### Update Stock
```
Command: /set_stock
Parameters:
  - id: OG001
  - stock: 2

Expected Result:
  ✅ Stock updated to 2
  ✅ Can verify with /list_products
```

### Toggle Status
```
Command: /toggle_status
Parameters:
  - id: RARE001
  - status: coming_soon

Expected Result:
  ✅ Status changed to coming_soon

Re-post product:
Command: /post_product id:RARE001 channel:#shop

Action: Click "Check Availability"
Expected: "🔜 This product is coming soon!"
```

### Test Ticket System
```
Action: Click "Open Ticket" button in #support

Expected Result:
  ✅ Modal appears with:
    - Issue Topic field
    - Describe Your Issue field

Fill Form:
  - Topic: Account Access Issue
  - Description: I can't login to my account

Expected Result:
  ✅ Ticket channel created (ticket-yourname-XXXXX)
  ✅ Ticket embed shows:
    - Your username
    - Topic
    - Description
    - "Close Ticket" button
  ✅ Staff can see the channel
  ✅ Log channel shows ticket creation
```

### Close Ticket
```
Action: Click "Close Ticket" in the ticket channel

Expected Result:
  ✅ Confirmation message appears
  ✅ Countdown: "Ticket will be closed in 10 seconds..."
  ✅ After 10 seconds, channel is deleted
  ✅ Transcript sent to logs channel
```

### View Statistics
```
Command: /sales_stats

Expected Result:
  ✅ Shows:
    - Total Tickets: 1
    - Total Sales Requests: 1
    - Top Requested Products with counts
```

### Web Panel - Dashboard
```
Visit: http://localhost:3000/dashboard

Expected Result:
  ✅ Shows cards with:
    - Total Products: 3
    - Total Tickets: 1
    - Sales Requests: 1
  ✅ Table with recent products
```

### Web Panel - Products
```
Visit: http://localhost:3000/products

Expected Result:
  ✅ Shows table with all 3 products
  ✅ Edit button works
  ✅ Delete button works
```

### Web Panel - Create Product
```
Visit: http://localhost:3000/products/create

Fill Form:
  - ID: NEW001
  - Name: New Product
  - Description: Test product
  - Image URL: https://...
  - Features: 
    - Feature 1
    - Feature 2
  - Stock: 10
  - Status: available

Expected Result:
  ✅ Product created
  ✅ Redirected to products list
  ✅ New product appears in list
  ✅ New product in /list_products command
```

### Web Panel - Edit Product
```
Visit: http://localhost:3000/products/edit/OG001

Change:
  - Name: "Fortnite OG Account (Premium)"
  - Stock: 7

Expected Result:
  ✅ Changes saved
  ✅ Changes visible in commands
```

### Edit Product via Command
```
Command: /edit_product
Parameters:
  - id: VBUCKS500
  - stock: 50

Expected Result:
  ✅ Stock updated to 50
  ✅ Changes visible in web panel
```

### Delete Product
```
Command: /delete_product
Parameters:
  - id: NEW001

Expected Result:
  ✅ Product deleted
  ✅ Not shown in /list_products
  ✅ Not in web panel
```

---

## 🐛 Debugging Tips

### Check Bot Status
1. Look at console output
2. Verify bot is online in Discord server
3. Check bot has proper permissions in channels

### Check Web Panel
1. Visit http://localhost:3000/login
2. Verify you can login
3. Check Dashboard loads
4. Try creating a product in web panel

### Check JSON Files
1. `data/products.json` - Should have your test products
2. `data/stats.json` - Should show ticket and sales counts
3. `config/config.json` - Should have channel/role IDs

### Common Issues
- Bot commands not showing → Run `/setup_tickets` or restart bot
- Panel not loading → Check port 3000 not in use
- Products not saving → Check `data/` folder permissions
- Tickets not creating → Verify channels/roles in config

---

## ✅ Full Test Scenario

1. Run bot: `npm start`
2. Execute `/setup_tickets`
3. Add 3 test products with `/add_product`
4. Post products with `/post_product`
5. Test all button interactions
6. Test ticket system
7. View stats with `/sales_stats`
8. Login to web panel
9. Create product in web panel
10. Edit product in web panel
11. Delete product in web panel

**If all passes → Bot is working perfectly! 🎉**

---

## 📊 Expected Final Stats

After running all tests:
```
{
  "totalTickets": 1,
  "totalSalesRequests": 1,
  "productsRequested": {
    "OG001": 1
  }
}
```

Dashboard should show:
- 4 Products (3 + 1 created in panel)
- 1 Ticket
- 1 Sales Request

---

**Happy Testing! 🚀**
