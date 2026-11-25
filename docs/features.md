# Features

This document provides detailed descriptions of InventoryHub's features and how to use them.

## Overview

InventoryHub provides comprehensive inventory and order management with the following core capabilities:

| Feature              | Description                                                      |
| -------------------- | ---------------------------------------------------------------- |
| Inventory Management | Track stock levels across multiple products and purchase sources |
| Order Management     | Add cost lines to imported sales orders and track profit         |
| Batch Import         | Import orders from Mercari marketplace                           |
| Analytics Dashboard  | View key metrics and statistics                                  |
| Data Export          | Export the order list to CSV                                     |

---

## Dashboard

The dashboard provides an at-a-glance view of your business metrics.

### Statistics Cards

| Metric                | Description                      | Calculation                                  |
| --------------------- | -------------------------------- | -------------------------------------------- |
| Total Inventory Value | Total value of current inventory | Sum of (stock × JPY unit price)              |
| Monthly Profit        | Profit for current month         | Sum of (revenue - cost) for orders with a known cost |
| Total Orders          | Total number of orders           | Count of all orders                          |
| Orders Without Cost   | Orders missing cost data         | Orders with no lines or unknown cost         |
| Low Stock Products    | Products with low inventory      | Products with 1 to 4 units in all batches    |
| Monthly Orders        | Orders this month                | Count of orders in current month             |

Amounts show in yen, for example 1,234円. The cards show a grey placeholder while the numbers load, and — when the load fails.

Click the 待补成本 card, or 去补成本 in the warning, to open the order list. The list then shows only the orders that need cost, with all other filters cleared.

### Quick Navigation

The dashboard provides quick access to all modules:

- Orders
- Inventory
- Products
- Categories
- Suppliers

---

## Inventory Management

### Viewing Inventory

The inventory page displays all inventory items with:

- Product name and category
- Purchase information
- Cost per unit
- 批次库存: the units left in this batch.
- 操作: click 调整换算 to change the conversion factor.
- 商品库存: the units left in all batches of the product. It is orange below 5 units and shows 缺货 at 0.
- Reference status (used in orders)

The header counts the products that are out of stock (缺货商品) and low on stock (低库存商品).

Batches with no units left are hidden. Turn on 显示空批次 to show them.

### Filtering Options

| Filter       | Description                                                       |
| ------------ | ----------------------------------------------------------------- |
| Category     | Filter products by category                                       |
| Stock Status | 低库存 shows products with 1 to 4 units. 缺货 shows products with 0 units. |

### Creating Inventory Items

When creating inventory, you specify:

| Field          | Description                       | Required |
| -------------- | --------------------------------- | -------- |
| Product        | Select from existing products     | Yes      |
| Price (JPY)    | Unit price in Japanese Yen        | Yes      |
| Price (CNY)    | Unit price in Chinese Yuan        | No       |
| Quantity       | Number of units purchased         | Yes      |
| Initial Stock  | Units available for sale          | Yes      |
| Purchase No    | Reference purchase order number   | No       |
| Supplier       | Supplier reference                | No       |
| Purchase Date  | Date of purchase                  | No       |
| Currency Type  | Currency code (JPY, CNY, etc.)    | No       |
| Exchange Rate  | Exchange rate at time of purchase | No       |

The inventory table shows JPY prices with 円 and CNY prices with 元.

### Purchase Import (采购导入)

The page selects the supplier you chose on your last visit.

The page converts each CNY price to a JPY unit price with the current CNY → JPY rate. The rate shows at the top of the page.

- When the rate does not load, the page uses the last rate that loaded. The rate line says so.
- When no rate is known, every 登录 button is disabled. Registering then would save a JPY price of 0.
- When a registration fails, the row shows the error under 登录. Click 登录 again to retry.
- When the batch saves but the product image does not, the row shows 完成 and a warning.
- When 新商品 fails, its dialog stays open and shows the error.

### Batch Creation

For bulk entries with the same purchase details:

1. Add multiple rows with different products
2. Set price and quantity for each product
3. Save all items at once

### Stock Updates

The app calculates stock from each batch's starting stock and the recorded sales. Adding, changing or deleting a sale updates stock on the next read.

### Changing a Batch With Sales

You can adjust or delete a batch that has sales. The app recalculates the related costs.

When you adjust the conversion factor, the app first shows how the change affects past sales: the number of orders, the cost change, and the units that would have no matching batch. Click "仍然应用" to save, or "取消" to keep the batch as it is. A batch with no affected sales saves without this step.

---

## Order Management

### Order List

The orders page displays:

- Order number
- Item name and image
- Revenue
- Shipping fee
- Total cost: FIFO batch cost. An order with no lines shows 未输入.
- Profit (revenue - cost). An order with no lines shows —.
- Transaction date

Amounts show in yen, for example 1,234円.

Click anywhere on an order's row or card to open the order page. The Mercari item link is on the order page.

Click the view icon at the right end of the row above the list to switch between table view and card view. In card view, pick the sort field and direction in the same row. The page keeps the view and the sort you picked the next time you open it.

### Filtering and Search

| Filter      | Description                          |
| ----------- | ------------------------------------ |
| Date Range  | Filter by transaction date. The start day and the end day are included. |
| Search      | Search by order number or order name |
| Cost Status | 未输入成本 shows orders with no lines or an unknown cost. 已输入成本 shows the rest. |

Each filter applies as soon as you change it. The page keeps the filters the next time you open it. 清除筛选 clears all of them. It does not change the sort.

Orders come from the Mercari import. The app has no form to create an order by hand.

### Order Details (Line Items)

Each order can have multiple line items:

| Field          | Description                    |
| -------------- | ------------------------------ |
| Category       | Filter products by category    |
| Product        | Select the product             |
| Quantity       | Number of units                |

**Automatic Values:**

- Batch allocation: the app uses the oldest batches first.
- Subtotal: the batch cost of the units.

### Order Page

Click an order's row to open its page. The page has its own address, so you can bookmark it or open it in a new tab. Click 返回订单列表 or the browser's Back button to go back. The list scrolls to where you left it after the orders load. If you picked products and did not save them, the app asks before it leaves the page.

The top of the page shows the order: image, name, order number, time, revenue, shipping fee, total cost and profit. Click the image or 在 Mercari 查看 to open the Mercari item in a new tab.

Under 订单详细 you see the order's lines:

- To change a quantity, type the new number in the line and press Enter or click elsewhere. The field shows 已保存 when the save works. A value that is not a whole number of 1 or more goes back to the saved quantity and shows 请输入正整数.
- To remove a line, click its delete button and confirm.
- To change a line's product, delete the line and add the new product.

Under 添加商品 you add lines:

1. Search, or pick a category, and click a product. It moves to the 已选商品 list.
   - A search looks in all products. The category applies only when the search box is empty.
   - The category list opens on 选择历史 when you have picked products before. Otherwise it opens on 全部分类.
2. Set the quantity of each picked product.
3. Click 保存. Cost and profit at the top update.

**Validation Rules:**

- Quantity must be at least 1
- Each product can appear in only one line of an order. To sell more units, raise the quantity of the existing line.

### Unknown Cost

An order shows "未知" for cost and profit when a sold unit has no matching batch. This happens when stock is short, or when every batch with stock was purchased after the sale. Add the missing purchase or correct the date to fix it.

Past costs can change when you add, edit or delete an earlier sale or purchase of the same product.

---

## Mercari Import

### Overview

Import sold orders from Mercari marketplace using the browser's network request.

### How to Get cURL Command

1. Open Mercari seller dashboard
2. Go to transaction history (sold items)
3. Open browser developer tools (F12)
4. Go to Network tab
5. Find the API request for sold items
6. Right-click → Copy as cURL

### Import Process

1. Click "Import from Mercari" button
2. Paste the cURL command
3. Click "Import"
4. System processes all pages automatically

**Field Mapping:**

| Mercari Field           | InventoryHub Field |
| ----------------------- | ------------------ |
| item.item_id            | order_no           |
| item.name               | name               |
| photo_thumbnail_url     | image_url          |
| sales_profit            | revenue            |
| transaction_finished_at | transaction_time   |

### Import Results

After import, you'll see:

- Total orders found
- Successfully imported
- Skipped (already exist)
- Failed (with error details)

**Note:** Imported orders have no cost data. You'll need to add order details manually.

---

## Product Management

Click the view icon next to **新增商品** to switch between table view and card view. The page keeps your choice the next time you open it.

### Creating Products

| Field    | Description      | Required |
| -------- | ---------------- | -------- |
| Category | Product category | Yes      |
| Name     | Product name     | Yes      |

### Product-Category Relationship

- Each product belongs to one category
- Categories group related products
- Product selection shows category hierarchy

### Deletion Rules

- Cannot delete products with inventory
- Must delete/reassign inventory first
- Soft delete preserves history

---

## Category Management

### Creating Categories

| Field | Description            | Required |
| ----- | ---------------------- | -------- |
| Name  | Category name (unique) | Yes      |

When a save fails, the dialog stays open with your text and shows the error.

### Category Usage

Categories are used for:

- Organizing products
- Filtering product selection
- Reporting and analytics

### Deletion Rules

- Cannot delete categories with products
- Must delete/reassign products first

---

## Supplier Management

### Creating Suppliers

| Field | Description            | Required |
| ----- | ---------------------- | -------- |
| Name  | Supplier name (unique) | Yes      |

### Supplier Usage

Suppliers/channels represent:

- Purchase sources (Taobao, 1688, Amazon)
- Vendors or wholesalers
- Platforms for procurement

### Deletion Rules

- Suppliers cannot be deleted.

---

## Data Export

The order list exports to CSV:

1. Set the filters on the order list.
2. Click 导出CSV.
3. The file holds the orders the list shows, in the same sort.

**Columns:** 订单号, 订单名, 图片URL, 营业额(円), 运费(円), 总成本(円), 利润(円), 交易时间.

Amounts have two decimals and no unit. Cost and profit show 未输入 for an order with no lines and 未知 for an unknown cost. The file is UTF-8 with a byte order mark, so Excel reads the Chinese headers.

---

## Keyboard Shortcuts

| Shortcut     | Action              |
| ------------ | ------------------- |
| Ctrl/Cmd + S | Save current form   |
| Escape       | Close dialog/cancel |
| Enter        | Submit form         |

---

## Mobile Support

InventoryHub is responsive and works on mobile devices:

- Collapsible sidebar navigation
- Touch-friendly buttons and inputs
- Responsive data tables
- Mobile-optimized dialogs

---

## Tips and Best Practices

### Inventory Management

1. **Accurate exchange rates** - Use the rate at time of purchase

### Order Processing

1. **Check stock first** - Verify availability before creating orders
2. **Add details promptly** - Don't leave orders without cost data
3. **Use categories** - Filter products by category for faster selection

### Data Integrity

1. **Don't delete referenced items** - Deleting a batch with sales changes past costs. See [Changing a Batch With Sales](#changing-a-batch-with-sales).
2. **Use soft delete** - Data can be recovered if needed
3. **Regular backups** - Back up your database regularly
