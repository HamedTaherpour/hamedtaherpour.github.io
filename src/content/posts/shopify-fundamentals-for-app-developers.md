---
title: "Shopify Fundamentals for App Developers: How Shopify Works"
description: "A guide to Shopify fundamentals for app developers, from Products and Variants to Carts, Checkout, discounts, Metafields, and Shopify Functions."
date: 2026-12-19
tags:
  - Shopify
  - Shopify Apps
  - E-commerce
  - Shopify Discounts
  - Shopify Functions
  - GraphQL
  - Metafields
  - Checkout
  - Admin API
  - Inventory
  - Shopify Markets
categories: [Shopify]
lang: en
cover: /covers/shopify-fundamentals-for-app-developers.jpeg
coverAlt: Shopify Fundamentals cover with a diagram of the main parts of a Shopify app
---

Learning Shopify app development isn’t just about learning a framework, a few APIs, or how to create an app with Shopify CLI. Before we start coding, we need to understand how a Shopify store works, what its main resources are, and how they connect during a purchase.

This matters even more when we’re building a discount app. Creating a campaign form in React might not be difficult, but if we don’t understand the difference between a Product and a Variant, a sale price and a discount, a Market and a Sales Channel, or a Cart Line and an Order Line Item, that simple form can turn into a set of incorrect business rules.

In this article, I’ll look at Shopify from a software developer’s point of view, not just as someone setting up an online store. The goal is to build a clear mental model of Shopify’s business domain before we get into GraphQL, Shopify Functions, and App Extensions.

The examples mostly use a clothing store and a fictional discount app. Prices, IDs, and sample data are for learning and don’t come from a real store. I’ve linked the documentation throughout the article. Actual features can vary by plan, API version, country, and store settings.

## Table of contents

1. The Shopify ecosystem and its overall architecture
2. Dev Stores and the development environment
3. Products, Options, Variants, and Compare-at Price
4. Collections and ways to group products
5. Inventory and Locations
6. Customers, Tags, and Segments
7. Carts, Checkout, and Orders
8. Shipping and Delivery
9. Shopify’s discount system
10. Metafields, Metaobjects, and where to store data
11. Markets, Sales Channels, and multiple currencies
12. Designing a discount campaign from start to finish
13. Common mistakes and a summary

---

## 1. The Shopify ecosystem: what are we building?

Shopify is an e-commerce platform that provides the infrastructure for selling products and managing orders, customers, inventory, payments, shipping, and discounts.

Say a merchant wants to sell clothes. If they build their store completely from scratch, they’ll need to create software for many of these needs themselves. Shopify provides a large part of that infrastructure out of the box.

### Merchant and Customer

- **Merchant:** a person or business that manages a store.
- **Customer:** someone who buys goods or services from the store.
- **Shop:** a specific store created on Shopify. Don’t confuse this with the Shop shopping app, which we’ll cover under Sales Channels.

### Shopify Admin

This is the store’s management interface. Merchants use it to manage products, orders, customers, discounts, shipping settings, and apps.

Developers often make their app’s interface available to merchants in this environment. An app that runs inside the Shopify Admin interface is usually called an **embedded app**.

### Storefront, Cart, and Checkout

The Storefront is where customers browse products and shop. In a theme-based online store, the theme and store features determine the structure of product pages, Collections, and the cart. Shopify also supports custom, headless Storefronts.

- **Cart:** the items a customer intends to buy.
- **Checkout:** the steps for collecting the information needed to complete a purchase, choose a delivery method, and pay.
- **Order:** a purchase recorded in the system.

### What is a Shopify app?

A Shopify app extends the platform’s features. For example, a merchant could install a discount app that creates tiered campaigns or shows discount offers on product pages.

Our app doesn’t replace the whole store. Shopify is still responsible for many parts of the experience.

```text
Merchant                         Customer
   |                                |
Shopify Admin                    Storefront
   |                                |
   +---------- Shopify -------------+
                  |
   Products / Inventory / Customers
   Cart / Checkout / Orders / Discounts
                  |
      APIs, Functions, Extensions
                  |
            Shopify App
```

This is a conceptual view of the ecosystem, not a diagram of Shopify’s actual internal services.

A discount app usually has three separate responsibilities:

- letting the merchant manage campaigns;
- showing offers to customers;
- calculating and applying a valid discount during the purchase.

We may use different tools for each one: an Admin UI, a Theme App Extension on the Storefront, and a Shopify Function to calculate the discount.

**Sources:** [Shopify app development](https://shopify.dev/docs/apps) and [Shopify discounts for developers](https://shopify.dev/docs/apps/build/discounts).

---

## 2. Dev Stores: a place to learn without affecting a real store

Before developing an app, it helps to get some hands-on experience with a Shopify store. A Dev Store is a test store available to developers for building and testing apps.

In a Dev Store, we can create sample products, customers, discounts, and orders, then check how Checkout behaves without working directly in a merchant’s live store.

To get started:

1. Sign in to the [Shopify Dev Dashboard](https://dev.shopify.com/).
2. Create a Dev Store from the Stores section.
3. Open the store’s Shopify Admin.
4. Look through Products, Customers, Orders, Discounts, and Settings.
5. Open the Storefront and try a sample purchase.

Depending on the current Dev Dashboard interface, you may see options for choosing a plan and adding test data. While learning, we should distinguish Shopify features in general from features limited to certain plans.

### Different work environments

| Environment | Main user | Responsibility |
|---|---|---|
| Dev Dashboard | Developer | Managing apps and development stores |
| Shopify Admin | Merchant | Managing the store and campaigns |
| Storefront | Customer | Browsing and choosing products |
| Checkout | Customer | Completing a purchase and payment |
| App Backend | Developer / App | Integration, data management, and app logic |

During development, it’s important to place a test order using a test payment method. For example, when we create a discount code, seeing “Active” in Admin isn’t enough. We should also check how it works in the cart, Checkout, and Order.

A Dev Store is for testing, not for accepting real payments. Use supported test payment methods such as Bogus Gateway or Test Mode, and keep the limits of development stores in mind.

**Sources:** [Dev stores](https://shopify.dev/docs/apps/build/stores/development-stores) and [Test orders](https://help.shopify.com/en/manual/checkout-settings/test-orders).

---

## 3. Products, Options, and Variants

One of the first things a Shopify developer needs to understand is the product data model.

### Product

A Product is what a merchant creates to sell. It has information such as a title, description, images, Vendor, Category, Product Type, Tags, and status.

But a Product alone doesn’t always tell us exactly what the customer is buying.

Say a product called Classic T-Shirt comes in two colors, black and white, and three sizes: S, M, and L.

### Option and Option Value

Color and Size are two Options. Black, White, S, M, and L are their selectable values, or **Option Values**.

### Variant

A Variant is a specific version of a Product that a customer can choose, such as a black T-shirt in size L.

If we create every combination in this example, we’ll have six Variants:

| Variant | Price | SKU | Sample inventory |
|---|---:|---|---:|
| Black / S | $20 | TS-B-S | 15 |
| Black / M | $20 | TS-B-M | 30 |
| Black / L | $25 | TS-B-L | 10 |
| White / S | $18 | TS-W-S | 20 |
| White / M | $18 | TS-W-M | 0 |
| White / L | $22 | TS-W-L | 12 |

Each Variant has its own ID and can have a different price, SKU, and inventory status. Having multiple Options doesn’t mean we have to create every possible combination.

Even a product with no custom Options has a default Variant in Shopify’s data model.

```text
Product: Classic T-Shirt
├── Options
│   ├── Color: Black, White
│   └── Size: S, M, L
└── Variants
    ├── Black / S
    ├── Black / M
    ├── Black / L
    ├── White / S
    ├── White / M
    └── White / L
```

### Why does a discount app need to understand Variants?

These two merchant requests are different:

- Apply a 20% discount to all T-shirts.
- Apply a discount only to the black T-shirt in size L.

The first targets a Product and its eligible Variants. The second targets one specific Variant.

As developers, we should represent this difference clearly in our `CampaignTarget` model instead of storing a list of IDs without their resource types.

```typescript
type ProductTarget =
  | { type: "all" }
  | { type: "products"; ids: string[] }
  | { type: "variants"; ids: string[] }
  | { type: "collections"; ids: string[] };
```

This is a suggested model for our own app, not an official Shopify type.

### Fetching product data with GraphQL

Here’s a simple Admin API query:

```graphql
query Products {
  products(first: 10) {
    nodes {
      id
      title
      options {
        name
        values
      }
      variants(first: 10) {
        nodes {
          id
          title
          price
          compareAtPrice
          sku
        }
      }
    }
  }
}
```

Shopify GraphQL IDs are usually GIDs, such as `gid://shopify/Product/100` or `gid://shopify/ProductVariant/101`. These IDs refer to different resource types. It’s better to keep the valid GID in our integrations instead of extracting the numeric part.

This is an educational query. It isn’t enough to fetch all the data from a large store because we also need to handle pagination.

### Price and Compare-at Price: a difference we shouldn’t miss

This can be a little confusing at first: if Shopify has a discount system, why is there also a Compare-at Price field?

That’s because they don’t have the same responsibility.

- **Price:** the Variant’s current selling price in the pricing context being used.
- **Compare-at Price:** a reference price to compare with the selling price, usually the price before a reduction.

Say a pair of shoes normally costs $100 and the merchant wants to sell it for $80.

| Status | Price | Compare-at Price |
|---|---:|---:|
| Regular price | $100 | Empty |
| On sale | $80 | $100 |

For a sale, the merchant has actually changed the selling price to $80. The Compare-at Price lets the Theme show the old price with a strikethrough. Changing only the Compare-at Price doesn’t lower the amount the customer pays.

For a product to show as on sale, its reference price should be higher than its selling price. The exact display also depends on the Theme, Context, and price display rules.

We can calculate the percentage difference like this:

```text
(Compare-at Price - Price) / Compare-at Price × 100
(100 - 80) / 100 × 100 = 20%
```

An educational example:

```typescript
const price = 80;
const compareAtPrice: number | null = 100;

const isOnSale =
  compareAtPrice !== null && compareAtPrice > price;

const salePercentage = isOnSale
  ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100)
  : 0;
```

This code only detects a sale. It doesn’t know about active discounts in the Cart.

### Compare-at Price versus a Shopify Discount

Say a customer buys the same product in each of these three scenarios. We’ll ignore taxes and shipping.

| Method | Price | Compare-at Price | Applied discount | Paid |
|---|---:|---:|---:|---:|
| Sale by changing the price | $80 | $100 | $0 | $80 |
| Automatic 20% discount | $100 | Empty | $20 | $80 |
| SAVE20 discount code | $100 | Empty | $20 | $80 |

The final amount is the same in all three cases, but the business setup and recorded data are different. In the first case, no Discount object is created; $80 is simply the selling price. In the other two, a discount rule is applied to the product.

Shopify discounts can include rules such as a minimum purchase, item count, schedule, or customer eligibility. A Compare-at Price doesn’t enforce any of these rules.

### Can an item on sale get another discount?

Yes, if the campaign considers that item eligible.

- Compare-at Price: $100
- Price: $80
- Automatic Discount: 20%

The new discount is $16, not $20, because it’s calculated from the $80 selling price. The customer pays $64, which is a 36% total reduction from the reference price.

This matters for a feature like “Exclude products already on sale.” Before building it, we need to decide whether “on sale” means a difference between Price and Compare-at Price, or whether it means any discount in the Cart. Those definitions aren’t the same.

For a Sale Scheduler that changes Variant prices, we also need to think about preserving the previous price, changes made by the merchant, and overlapping campaigns. Artificially increasing the Compare-at Price just to show a bigger discount isn’t a good approach. The comparison price should be real and follow the rules that apply in that market.

**Sources:** [Product variants](https://help.shopify.com/en/manual/products/variants), [Setting sale prices](https://help.shopify.com/en/manual/products/details/product-pricing/sale-pricing), and [ProductVariant API](https://shopify.dev/docs/api/admin-graphql/latest/objects/ProductVariant).

---

## 4. Collections: grouping products

A Collection is a group of Products that we put together for a particular purpose.

For example:

- Summer Collection
- Best Sellers
- Men’s Clothing
- Clearance Sale

A Product can belong to several Collections, and each Collection can include several Products. In database design terms, this is a many-to-many relationship.

| Product | Collections |
|---|---|
| T-Shirt | Summer, Best Sellers |
| Running Shoes | Sportswear, Best Sellers |
| Jacket | Winter, Clearance |

Collection membership is at the Product level. We usually don’t add a specific Variant to a Collection on its own. Variants can still have their own availability and prices.

### Manual and Smart Collections

In a Manual Collection, the merchant chooses the products. If they add a new product tomorrow, it won’t automatically become a member just because it exists.

In a Smart Collection, we define conditions and Shopify manages the grouping based on them. For example:

- Product Type = Clothing
- Product Tag = summer

With “All conditions,” both conditions have to match (AND). With “Any condition,” at least one has to match (OR).

If we use conditions related to price, inventory, or Variants, we should check how Collections evaluate them in the documentation. We shouldn’t assume a made-up `product.price` field behaves exactly like Shopify for a product with multiple Variants.

### Collection, Tag, Category, and Product Type

| Concept | Responsibility |
|---|---|
| Category | Shopify’s standard product classification |
| Product Type | The product type set by the Merchant |
| Tag | A label for organization or targeting |
| Collection | A group of products for display or business rules |

For example, a pair of shoes can have the standard Category Shoes, a Product Type of Footwear, the Tags `running` and `summer`, and membership in several Collections.

### Using Collections in a discount campaign

If a merchant wants to apply a 20% discount to the Summer Collection, we should check whether the campaign means “current members of this Collection” or “the products selected when the campaign was created.”

In the first case, we keep the Collection ID and check current membership during evaluation or through a native feature. In the second, we need a snapshot of the selected products.

This choice matters. If the merchant adds a new product to the Collection tomorrow, a dynamic model may include it in the discount, while a snapshot model may not.

**Sources:** [Collections](https://help.shopify.com/en/manual/products/collections) and [Collection API](https://shopify.dev/docs/api/admin-graphql/latest/objects/Collection).

---

## 5. Inventory and Locations: inventory isn’t just one number on a Product

A Location is a place used for sales operations, storing goods, or fulfilling orders. It could be a warehouse, a retail store, a fulfillment center, or a place managed by a fulfillment service.

Say a T-shirt Variant is available at three Locations.

| Location | Available |
|---|---:|
| Main Warehouse | 50 |
| Retail Branch A | 30 |
| Retail Branch B | 20 |
| Arithmetic total | 100 |

The total doesn’t necessarily mean that all 100 items are available for online purchase by every customer. Fulfillment settings, shipping availability, sales channels, and Location status also matter.

### ProductVariant, InventoryItem, and InventoryLevel

```text
Product
  └── ProductVariant
        └── InventoryItem
              ├── InventoryLevel ── Location A
              ├── InventoryLevel ── Location B
              └── InventoryLevel ── Location C
```

- A ProductVariant is a purchasable version of a product.
- An InventoryItem holds inventory tracking information and product details such as SKU and unit cost.
- An InventoryLevel connects an InventoryItem to a Location and shows the inventory state at that location.

Each Variant has a related InventoryItem. If the same Variant is stocked at three Locations, it has a related InventoryLevel for each one, not three new Variants.

### Inventory states

When we say a warehouse has 100 T-shirts, that doesn’t mean all of them are available to sell.

| State | Meaning | Example |
|---|---|---:|
| Available | Available for sale | 70 |
| Committed | Set aside for sales commitments or related operations | 20 |
| Unavailable | At the Location but not available for sale | 10 |
| On hand | Total inventory physically at the Location | 100 |
| Incoming | On its way, not received yet | 15 |

Unavailable inventory can include damaged goods, safety stock, items under quality control, and other items that can’t be sold. Reservations and transfers may also appear in different states depending on the operation and its lifecycle.

In this example:

```text
On hand = Available + Committed + Unavailable
100 = 70 + 20 + 10
```

We don’t count Incoming as current physical inventory.

If an order for five items is placed and fulfilled from this Location, in a simplified model Available goes down by five and Committed goes up by five. On hand stays the same until the goods are prepared and leave the warehouse. Cancellations, transfers, partial fulfillment, and returns are separate flows.

### Track Quantity and Continue Selling

Track Quantity determines whether Shopify tracks a Variant’s inventory. Continue selling when out of stock lets a merchant accept orders after inventory runs out in supported cases, such as preorders or made-to-order products.

So zero inventory doesn’t always mean an item can’t be purchased. And positive inventory doesn’t guarantee it’s available on every channel or for every destination.

### Inventory-based discounts

A merchant might want to sell products with high inventory sooner:

| Available inventory | Discount |
|---|---:|
| Less than 50 | 0% |
| 50 to 99 | 10% |
| 100 to 199 | 20% |
| 200 or more | 30% |

Before writing code, we need to ask: inventory for which Variant? At which Locations? Do we mean Available or On hand? And what happens if inventory changes after Checkout starts?

Technically, we shouldn’t assume a Shopify Function can directly access all inventory in the Admin API. If the required data isn’t in the Input Schema, one possible approach is to listen for inventory change events, sync the needed value to a Metafield, and read it in the Function. This can come with sync delays, so we need to take that limitation seriously for rules that require real-time certainty.

**Sources:** [Inventory states](https://help.shopify.com/en/manual/inventory-and-locations/fundamentals/inventory-states), [InventoryItem API](https://shopify.dev/docs/api/admin-graphql/latest/objects/InventoryItem), and [InventoryLevel API](https://shopify.dev/docs/api/admin-graphql/latest/objects/InventoryLevel).

---
## 6. Customers: figuring out who can use a discount

A Customer is a Shopify resource that holds customer information, such as name, contact details, addresses, order history, Tags, and Metafields.

For a discount app, the number of previous orders, customer ID, membership in a Segment, or a specific Tag can matter more than contact details.

### Guest Customer and Logged-in Customer

Having a Customer record is different from being logged in. Someone may have bought from the store before and have a Shopify history, but still not be logged in during the current purchase.

Shopify may also have different information for identifying the buyer at different stages of a purchase. That means the `customer` value in a Function input may be missing.

Say we want to give 15% off to customers making their first purchase. Does an unknown customer mean it’s their first purchase? No.

```typescript
type Customer = { numberOfOrders: number };

function isEligibleForFirstOrder(customer: Customer | null) {
  return customer !== null && customer.numberOfOrders === 0;
}
```

In this educational model, we don’t generate a discount for an unknown customer. In a real implementation, we need to check how to identify the buyer, what counts as purchase history, limits on repeated use, data access, and concurrent purchases. We may use Customer Segments and Shopify’s native discount features instead of a Function.

### Customer Tags

A Tag is a label for organizing customers. A merchant or app can create labels such as `vip`, `employee`, `loyal`, and `wholesale`.

Adding a Tag by itself doesn’t give the customer a discount. A discount rule still needs to check that Tag.

For example:

| Customer Tags | Suggested discount |
|---|---:|
| No related Tag | 0% |
| vip | 20% |
| wholesale | 30% |
| employee | 40% |

If a customer is both VIP and Employee, we need to decide whether the discounts combine or the customer gets the higher one. That’s a business decision, not a property of Tags.

### Customer Segments

A Customer Segment is a dynamic group of customers based on defined conditions. It’s similar to a Smart Collection, but for customers.

For example:

| Segment | Example condition |
|---|---|
| New Customers | No previous orders |
| Returning Customers | Has order history |
| Loyal Customers | At least five orders |
| High Value Customers | At least $500 spent |
| VIP Customers | Has the `vip` Tag |

Shopify lets us define Segment filters using ShopifyQL. For example, these expressions describe simple rules:

```sql
number_of_orders >= 5
AND amount_spent >= 500
```

The benefit of a Segment is that a customer can enter or leave it as their situation changes. The merchant doesn’t have to manage every member manually.

| Tag | Segment |
|---|---|
| A label on a customer | A customer group based on conditions |
| No built-in dynamic membership based on purchase history | Updated based on its defined rules |
| Can be used in Segment rules | Can combine several conditions |

### Customer eligibility

Customer eligibility determines who can use a campaign. Depending on the discount type and Shopify’s features, we can choose all customers, specific customers, or specific Segments. A Function may also be able to use supported buyer identity data, check Tags, or read supported Metafields for some rules.

Examples include a Welcome Offer, a VIP discount, a loyalty discount, or a Win-back Offer for customers who haven’t bought anything for a long time.

### B2C and B2B

B2C means a business sells to consumers. B2B means businesses sell to other businesses. For example, a regular customer buys two T-shirts for personal use, while a business customer orders 500 T-shirts to sell in their own store.

Shopify’s built-in B2B model has concepts such as Company, Company Location, Company Contact, and Catalog. Features vary by plan. Some B2B features are available on Basic, Grow, and Advanced, while advanced features such as assigning a Catalog directly to a company or its location are available on Shopify Plus. So we shouldn’t treat B2B as something that only exists on Plus.

A customer with a `wholesale` Tag isn’t necessarily a native Shopify B2B customer. A Tag is just a label; Company and its relationship to a customer are a different data model.

### Access to customer data

Customer data on Shopify is subject to access and privacy requirements. An app should only fetch and keep the data it needs for its features.

If all we need to know is whether a customer is VIP, keeping their email and shipping address in our app’s database may not be justified.

Also, having the right Admin API scope doesn’t mean all those fields are available in a Shopify Function’s Input Schema. The two APIs have different responsibilities and run in different environments.

**Sources:** [Customer segmentation](https://help.shopify.com/en/manual/customers/customer-segmentation), [Customer API](https://shopify.dev/docs/api/admin-graphql/latest/objects/Customer), [B2B features by plan](https://help.shopify.com/en/manual/b2b/getting-started/plan-features), and [Protected customer data](https://shopify.dev/docs/apps/launch/protected-customer-data).

---

## 7. Cart, Checkout, and Order: the purchase flow and price calculation

When we build a discount app, we need to know when a campaign’s business rule is evaluated and where its result is recorded.

```text
Product Page → Cart → Checkout → Order → Fulfillment
```

This is a simplified flow. Express purchases, asynchronous payments, manual orders, and other flows may have different steps.

### Cart and Cart Line

A Cart represents what the customer intends to buy. Each Cart Line is a specific row with a Merchandise item (such as a ProductVariant), a quantity, and information related to that row.

For example, a customer chooses three black T-shirts in size L and two white T-shirts in size M.

| Cart Line | Product | Variant | Quantity | Unit Price | Line Amount |
|---|---|---|---:|---:|---:|
| A | T-Shirt | Black / L | 3 | $25 | $75 |
| B | T-Shirt | White / M | 2 | $20 | $40 |

There are several different counts in this Cart:

- Product Count: one distinct product
- Distinct Variant Count: two Variants
- Cart Line Count: two rows
- Total Quantity: five items
- Subtotal before discount: $115

This difference matters for quantity-based campaigns. “Buy three items” might mean three total units to the Product team, or three distinct products.

### Cart Line ID versus Variant ID

The same Variant may appear in more than one Cart Line. This can happen because the lines have different custom attributes, personalization, Selling Plans, or purchase Context.

```text
Product ID: 100 (Custom Mug)
└── Variant ID: 101 (White)
    ├── Cart Line A: quantity=2, engraving=Alex
    └── Cart Line B: quantity=1, engraving=Sarah
```

The Variant ID tells us which version of a product was chosen. The Cart Line ID tells us which current row in the Cart we mean.

If a discount should apply only to Line B, the Discount Function output needs to target that specific line. We also shouldn’t treat a Cart Line ID or Line Key as a permanent ID for a product or an Order Line Item.

### Checkout

Checkout is where the customer completes the purchase. Information such as payment method, shipping address or delivery method, and customer Context may become more complete at this point. Some discounts can be calculated as early as the Cart, while others need information that isn’t available yet.

For example, a shipping discount for a specific destination may not have a final result until the destination and shipping options are known.

### Subtotal, Discount, Tax, and Total

In a simple example, a customer buys three items for $50 each. The Product Discount is 20%, shipping costs $10, and we’ll set tax to zero.

| Name | Amount |
|---|---:|
| Unit Price | $50 |
| Quantity | 3 |
| Original Subtotal | $150 |
| Product Discount | -$30 |
| Discounted Subtotal | $120 |
| Shipping | $10 |
| Tax | $0 |
| Total | $130 |

If a free shipping discount is eligible and can be combined, the customer pays $120.

Tax rules in a real store are more complex. Tax may be included in the product price or calculated separately. Also, different API fields containing the word Subtotal don’t necessarily use the same calculation basis. For a minimum-purchase campaign, we need to decide whether the threshold uses the amount before discounts, after Product Discounts, or another amount.

### Order and Order Line Item

After a purchase is placed, Shopify creates an Order. It holds information about the transaction, line items, prices, discounts, payments, and related details.

A Cart Line represents purchase intent. An Order Line Item represents a completed purchase.

If a customer bought an item for $20 yesterday and the merchant changes that Variant’s price to $30 today, that price change shouldn’t rewrite the price on the previous Order. For historical reporting, the price and discount allocation recorded on the Order matter, not just the current ProductVariant data.

### Discount Application and Discount Allocation

Say we have a $50 T-shirt, $100 shoes, and a $150 jacket. We apply a $30 order discount to them.

A proportional allocation could look like this:

| Line Item | Amount before discount | Discount share | Amount after discount |
|---|---:|---:|---:|
| T-Shirt | $50 | $5 | $45 |
| Shoes | $100 | $10 | $90 |
| Jacket | $150 | $15 | $135 |
| Total | $300 | $30 | $270 |

Discount Application describes the source and properties of an applied discount. Discount Allocation shows the amount assigned to an Order line or related option.

This example simplifies proportional allocation. For financial calculations, rounding, discount type, and allocation method matter. For a refund, we should check the data recorded on the Order and the refund rules instead of recalculating the discount from the campaign’s current percentage every time.

### Financial status and Fulfillment status

An Order has separate status dimensions. For example, it can be Paid and Unfulfilled: payment was collected, but the item hasn’t shipped yet.

- Financial Status: the payment state, such as Pending, Authorized, Paid, or Refunded.
- Fulfillment Status: the order fulfillment state, such as Unfulfilled, Partially Fulfilled, or Fulfilled.
- The overall order status can also include details such as cancellation or archiving.

An Order being created doesn’t necessarily mean payment succeeded. And being Paid doesn’t mean the item was shipped successfully.

### Quantity Scope: a small decision with a big impact

Say we have a campaign that gives 10% off when a customer buys three items. The Cart contains:

| Cart Line | Quantity | Unit Price |
|---|---:|---:|
| T-Shirt Black / L | 2 | $20 |
| T-Shirt White / M | 2 | $20 |
| Shoes | 1 | $100 |

The total purchase amount is $180.

| Scope | How items are counted | Result, assuming all eligible units get the discount |
|---|---|---:|
| Per Cart Line | Each row separately | No discount |
| Per Variant | Total quantity for each Variant | No discount |
| Per Product | Total Variants of each Product | $8 off the T-shirts |
| Entire Cart | Five items in total | $18 off if all items are eligible |

The Qualification Scope used to count the condition can differ from the Reward Target that gets the discount. For example, we could count all items but discount only the T-shirts.

### Who applies the discount?

The Frontend can show an offer, calculate a price difference, or display “Add one more item to get the discount.” But changing JavaScript in the browser must not change the valid Checkout amount.

The final rule needs to run through a trusted Shopify mechanism, such as a native discount or Shopify Discount Function.

**Sources:** [Cart API](https://shopify.dev/docs/api/storefront/latest/objects/Cart), [CartLine API](https://shopify.dev/docs/api/storefront/latest/objects/CartLine), [Order API](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order), and [DiscountAllocation](https://shopify.dev/docs/api/admin-graphql/latest/objects/DiscountAllocation).

---

## 8. Shipping and Delivery: how are shipping costs determined?

In e-commerce, Fulfillment, Shipping, and Delivery are related but different terms.

- Fulfillment: preparing and fulfilling an order.
- Shipping: transporting goods.
- Delivery: how goods reach the buyer, which can include shipping, local delivery, or pickup.

### Shipping Profile, Shipping Zone, and Shipping Rate

In the common Shipping Profiles model, a Profile manages shipping rules for specific products. For example, shipping a sofa can cost more than shipping a T-shirt.

| Profile | Products | Sample standard shipping cost |
|---|---|---:|
| General | Clothing | $5 |
| Furniture | Furniture | $50 |
| Fragile | Fragile items | $15 |

A Shipping Zone groups destinations that share shipping rules, such as Domestic, Europe, or North America.

A Shipping Rate sets the shipping option and cost at Checkout. One Zone can offer Standard and Express options with different prices.

```text
Shipping Profile
  └── Fulfillment Location Group
       ├── Domestic Zone
       │    ├── Standard Rate: $5
       │    └── Express Rate: $15
       └── International Zone
            ├── Standard Rate: $25
            └── Express Rate: $45
```

A rate can be fixed, depend on the order amount or weight, or be calculated by a carrier service. In each case, the store’s plan and settings matter.

**A change to Shopify’s shipping model:** According to the current documentation, Shopify is gradually replacing settings based on Shipping Profiles and Shipping Rates with a model called Shipping Options by Market. One store may still have Profiles and Zones, while another may see the newer settings in Markets. Developers need to check which model and API apply to a specific store instead of treating the older model as universal.

### Delivery Methods and Delivery Groups

A delivery method could be shipping to the customer’s address, Local Delivery, or Local Pickup.

We also shouldn’t assume every item in the Cart will be fulfilled using the same shipping option. A T-shirt and a sofa may come from different Locations or follow different rules. In the Function API, we may be able to inspect this through Delivery Groups and Delivery Options.

For a shipping discount, we need to decide whether the campaign applies to a specific option, several delivery groups, or all eligible shipping. Shopify may combine rates or options according to its own rules, so a Shipping Profile isn’t necessarily an exact match for one Delivery Group.

### How is a Free Shipping Rate different from a Free Shipping Discount?

Say the products cost $120 in total and regular shipping is $10.

| Method | Initial shipping rate | Separate discount | Final amount |
|---|---:|---:|---:|
| Set a free shipping rate | $0 | $0 | $120 |
| Apply a shipping discount | $10 | $10 | $120 |

In the first method, we create a free option in the shipping settings. In the second, we apply a Discount to the shipping cost. As with the difference between Compare-at Price and a Discount, the customer may pay the same amount, but the meaning and business data are different.

For campaigns that need a discount code, scheduling, customer targeting, or combination rules, a Shipping Discount may be a better fit when supported.

### Shipping Discount and Delivery Customization

Discount Functions and Delivery Customization have different responsibilities:

| Need | Suitable mechanism |
|---|---|
| Reduce shipping cost | Discount Function or native discount, when supported |
| Hide a specific shipping method | Delivery Customization |
| Change the order of shipping options | Delivery Customization |
| Change the name of a shipping option | Delivery Customization |
| Set a base shipping rate | Shipping settings or a suitable rate service |

Delivery Customization doesn’t directly calculate a discount on the shipping price.

### Free Shipping Progress Bar

Say standard shipping becomes free when the eligible purchase is at least $100, and the current eligible Cart amount is $65.

```typescript
const threshold = 100;
const qualifyingSubtotal = 65;

const remaining = Math.max(0, threshold - qualifyingSubtotal);
const progress = Math.min(100, qualifyingSubtotal / threshold * 100);
// remaining = 35; progress = 65
```

A widget could show “Spend $35 more to get free shipping.” But showing this message doesn’t make shipping free.

For a real version, we need to make the widget’s currency, country, shipping option, eligible products, and minimum-purchase basis match the rule that applies the discount. If the shipping destination isn’t known yet, it’s better to show the message conditionally.

**Sources:** [Shipping profiles](https://help.shopify.com/en/manual/fulfillment/setup/shipping-profiles), [Shipping options by market](https://help.shopify.com/en/manual/fulfillment/setup/shipping-options), [Delivery customization API](https://shopify.dev/docs/api/functions/latest/delivery-customization), and [Free shipping discounts](https://help.shopify.com/en/manual/discounts/discount-types/free-shipping).

---

## 9. Discounts: understand the business rules before building a discount engine

When we design a discount app, we need to keep a few separate dimensions clear.

| Dimension | Main question | Example |
|---|---|---|
| Method | How is the discount activated? | Automatic or Code |
| Class | Which part of the purchase does it affect? | Product, Order, Shipping |
| Value | What kind of price reduction is it, and how much? | Percentage or Fixed Amount |
| Eligibility | Which customers and products qualify? | VIP, Collection, minimum quantity |
| Implementation | How is the rule executed? | Native or App Discount |

For example, “an automatic 20% discount on the Summer Collection for VIP customers” is a Product Discount with an automatic method and a percentage value. None of these properties alone determines how it’s implemented.

### Discount Code and Automatic Discount

With a Discount Code, the customer enters a code such as SAVE20, or the code is passed to the purchase Context some other way. With an Automatic Discount, the customer doesn’t need to enter a code. Shopify considers the rule when its conditions are met.

Automatic doesn’t mean “all customers and all products.” The discount can still have conditions.

### Native Discounts

Shopify has built-in discounts for common needs:

- Amount off products: discount eligible products.
- Amount off order: reduce the order amount.
- Buy X get Y: discount products in Y when the conditions for X are met.
- Free shipping: make eligible shipping free.

We can manage Native Discounts in Shopify Admin or through supported Admin API mutations. Creating a native discount through the API doesn’t automatically turn it into a custom Function-based discount.

### Product, Order, and Shipping Discounts

A Product Discount affects eligible items. An Order Discount is calculated on the order amount. A Shipping Discount reduces the shipping cost.

Say we have a $50 T-shirt, $100 shoes, and an $80 jacket.

| Campaign type | Discount | Subtotal after discount |
|---|---:|---:|
| 20% off the T-shirt | $10 | $220 |
| 20% off the whole order | $46 | $184 |
| Free shipping | Eligible shipping cost | $230 before shipping and tax |

A custom Discount can include more than one class, such as a product discount and free shipping. We need to check the combination rules, Function type, and API support.

### Percentage and Fixed Amount

For three items priced at $40 each:

| Discount type | Discount | Final amount |
|---|---:|---:|
| 20 percent | $24 | $96 |
| $10 per item | $30 | $90 |
| One $10 discount on the total | $10 | $110 |

The second and third rows show why storing the number `10` without its discount type and application basis isn’t enough.

### Minimum Purchase Requirements

A discount can have no minimum, a minimum amount, or a minimum quantity. For native Product Discounts, we need to understand how the requirements are calculated against eligible items. In a custom discount, we need to model that explicitly.

For example, the Cart has two T-shirts, one pair of shoes, and two pairs of socks. Does “get 20% off T-shirts when you buy at least three items” apply? If the quantity condition only counts T-shirts, no. If it counts all products, yes.

That small ambiguity can make a developer and a Product Manager expect different results.

### Buy X Get Y (BXGY)

This model has two main parts:

- Customer Buys (X): eligible products or amount that forms the purchase condition.
- Customer Gets (Y): products that receive the reward discount.

For example, buy two $25 T-shirts and get one $10 pair of socks free.

| Cart item | Quantity | Amount before discount |
|---|---:|---:|
| T-Shirt (X) | 4 | $100 |
| Socks (Y) | 3 | $30 |

If the campaign can repeat, buying four T-shirts qualifies the customer for two free pairs of socks. The total is $130 and the discount is $20. The customer pays $110, and the third pair of socks remains full price.

In a simple model where X and Y are independent:

```typescript
const applications = Math.min(
  Math.floor(buyQuantity / buyX),
  Math.floor(rewardQuantity / getY),
  maxApplicationsPerOrder
);
const rewardedQuantity = applications * getY;
```

But if X and Y are the same products, we can’t count the same units for both the purchase condition and the reward without considering the campaign rules. For Buy 2 Get 1 Free on the same product, for example, we need three units to discount one as the reward.

Other important questions: should the cheapest or most expensive item be free? What happens if there aren’t enough reward items? How many times can the campaign repeat in an order? Is the discount on Y always 100%?

### Does a native BXGY discount add the free item to the Cart automatically?

No. The customer needs to put the required items in the Cart. Auto Add Gift is a separate responsibility that can be built using Storefront and Cart features on supported channels.

Showing or adding a gift is different from making it validly free. If a customer adds the gift to the Cart but doesn’t meet the X condition, the Function or discount rule shouldn’t make it free.

### Volume Discount and Quantity Break

Say a merchant wants the discount percentage to grow as the customer buys more:

| Eligible quantity | Discount on all eligible units |
|---|---:|
| 1 to 2 | 0% |
| 3 to 4 | 10% |
| 5 to 9 | 20% |
| 10 or more | 30% |

This is a **tiered discount**. In this example, reaching a new tier applies the new percentage to all eligible units (All-units Pricing). That differs from marginal tier pricing, where only the units in each tier get that tier’s rate.

```typescript
function getDiscountPercentage(quantity: number): number {
  if (quantity >= 10) return 30;
  if (quantity >= 5) return 20;
  if (quantity >= 3) return 10;
  return 0;
}
```

This function only selects the discount rate. A real Discount Function also needs to handle Cart Lines, product conditions, customer eligibility, currency, valid campaign settings, and output Targets.

### Usage Limits, Customer Eligibility, and scheduling

Some discounts have a store-wide usage limit, a one-time-per-customer limit, or a maximum number of rewards per order. These options aren’t shared by every discount type.

For example, say we want SAVE20 to be used only 100 times. If two customers try to use the last available uses at the same time, we shouldn’t manage this limit with a UI counter alone. Where possible, we should use Shopify’s own limits or a mechanism that works with the actual Checkout conditions.

Start and end times are also part of a discount’s lifecycle. The Admin API has standard fields such as `startsAt` and `endsAt`. An app might have its own management lifecycle, such as Draft, Pending Publish, Active, Paused, and Archived. These are app-level states, not necessarily official Shopify enum values.

### Discount Combinations

One of the most complex parts of a discount app is allowing several discounts to apply to the same Cart.

Each discount can specify which other classes it can combine with. In the Admin API, these settings are usually modeled with `combinesWith`:

```graphql
# Part of a discount input
combinesWith: {
  productDiscounts: false
  orderDiscounts: true
  shippingDiscounts: true
}
```

The related discounts need compatible combination settings. Enabling these options doesn’t guarantee that every existing discount can combine, given its conditions, target, or plan limits.

According to the current Shopify documentation, combining multiple Product Discounts on the same Line Item requires Shopify Plus. Compatible Product and Order Discounts can affect the same item. There are also special rules for multi-class discounts and BXGY.

### Calculation order and Discount Stacking

When Product and Order Discounts can combine, the Product Discount is applied before calculating the revised Subtotal. The Order Discount is then calculated on the revised amount. A Shipping Discount applies to shipping at the shipping stage.

Say the original product amount is $200. All products get a 20% Product Discount, followed by a 10% Order Discount. Shipping is $10 and gets discounted to free.

| Step | Amount |
|---|---:|
| Original Subtotal | $200 |
| Product Discount | -$40 |
| Revised Subtotal | $160 |
| Order Discount | -$16 |
| Shipping | +$10 |
| Shipping Discount | -$10 |
| Total before tax | $144 |

The effective product discount is 28%, not 30%, because:

```text
1 - (1 - 0.20) × (1 - 0.10) = 0.28
```

This formula is for two sequential discounts in this example. We shouldn’t assume every combination is sequential. Several combinable percentage Order Discounts may be calculated against the same Subtotal.

If several discounts can’t combine, Shopify selects the best discount or valid combination for the Cart. That means our app’s internal campaign priority can’t rewrite Shopify’s overall discount selection policy however we want.

### Native Discount versus App Discount

For a simple discount on one Collection, a Native Discount may be enough. But for custom quantity tiers, complex customer conditions, and multiple rewards in one rule, Shopify Functions may be a good fit.

The developer publishes a Function as part of the app. The merchant creates a Discount from the provided type and sets its configuration. During a purchase, the Function runs in Shopify’s infrastructure and generates discount operations or candidates for its own discount.

The important point is that a Discount Function isn’t responsible for changing every discount in the store. It can’t freely rewrite Native Discounts or discounts from other apps. Shopify evaluates the result according to platform rules.

The Admin API has suitable mutations for different discount types, including:

| Mutation | Use |
|---|---|
| `discountCodeBasicCreate` | Native code-based amount or percentage discount |
| `discountAutomaticBasicCreate` | Native automatic discount |
| `discountCodeBxgyCreate` | Code-based BXGY |
| `discountAutomaticBxgyCreate` | Automatic BXGY |
| `discountCodeFreeShippingCreate` | Free-shipping code |
| `discountAutomaticFreeShippingCreate` | Automatic free shipping |
| `discountCodeAppCreate` | Custom code-based discount |
| `discountAutomaticAppCreate` | Custom automatic discount |

To use these, we need to check the API version, access scopes, and input structure. This table is a conceptual introduction, not a complete production campaign guide.

**Sources:** [Discount types](https://help.shopify.com/en/manual/discounts/discount-types), [Buy X get Y](https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y), [Combining discounts](https://help.shopify.com/en/manual/discounts/discount-combinations), [About discounts for developers](https://shopify.dev/docs/apps/build/discounts), and [Discount Function API](https://shopify.dev/docs/api/functions/latest/discount).

## 10. Metafields and Metaobjects: extending Shopify’s data model

One important question when we start building an app is where to store our custom data. Do we need a separate database for everything? Can we add a new field to a Shopify Product?

To answer that, we first need to understand Metafields.

### What is a Metafield, and where is its data stored?

Shopify already has fields for a Product, such as ID, Title, Description, and Vendor. Say we want to set a maximum discount percentage for each product.

We don’t have direct access to Shopify’s internal database, and we can’t run our own migrations there. But we can extend the data model with a Metafield.

For example:

| Product | custom.max_discount |
|---|---:|
| T-Shirt | 30 |
| Shoes | 20 |
| Jacket | 50 |

These values are stored in Shopify’s own system. They don’t just live in React memory or the browser’s localStorage. We can even manage this data without having a separate database for our app.

But we need to keep two concepts separate.

### Metafield Definition and Metafield Value

A Metafield Definition describes the structure and rules for a custom field.

| Property | Sample value |
|---|---|
| Name | Maximum Discount |
| Owner Type | Product |
| Namespace | custom |
| Key | max_discount |
| Type | number_integer |
| Validation | From 0 to 100 |

Creating the Definition doesn’t necessarily create a value for any Product. We can then set the T-shirt’s value to 30 and the shoes’ value to 20.

Put simply, a Definition describes the field. A Value tells us what that field contains for one specific resource.

### Does a Metafield add a new column to Shopify’s database?

From the API consumer’s point of view, it can look like the Product has a custom field. But we shouldn’t assume Shopify actually adds a column to the internal SQL Product table.

If we want a mental model based on relational database design, we can imagine a Metafield entity with a structure like this:

```prisma
model Metafield {
  id        String @id
  ownerId   String
  ownerType String
  namespace String
  key       String
  type      String
  value     String

  @@unique([ownerType, ownerId, namespace, key])
}
```

This is only a Prisma analogy. We don’t know Shopify’s actual internal database model, and we don’t need to create this Schema in our own app.

The conceptual relationship looks like this:

```text
Product #101: T-Shirt
├── custom.material = "Cotton"
├── custom.max_discount = 30
└── custom.discount_eligible = true

Product #102: Shoes
├── custom.max_discount = 20
└── custom.discount_eligible = false
```

### Namespace, Key, Type, Value, and Owner

- Namespace: a namespace for organizing data and avoiding naming conflicts.
- Key: the field name inside that Namespace.
- Type: the data type and its semantics.
- Value: the actual field value.
- Owner: the specific Resource the value belongs to.

The combination of Namespace and Key identifies a Metafield for a particular Owner.

For example, we can have `custom.material` and `discount_lab.material`: the Key is the same, but the Namespace is different.

An ordinary Namespace such as `custom` doesn’t, by itself, create app-only access control.

### Metafield types

Metafields support different data types, including:

| Type | Use |
|---|---|
| single_line_text_field | Short text |
| number_integer | Integer |
| number_decimal | Decimal number |
| boolean | True or false |
| date_time | Date and time |
| money | Amount with a currency |
| json | Structured settings |
| product_reference | Reference to a Product |
| collection_reference | Reference to a Collection |
| metaobject_reference | Reference to a Metaobject |
| list.product_reference | A list of Products |

In many cases, it’s better to create a typed Definition so supported validation and management features are available. In supported cases, we can also create a Metafield without a Definition through the API, but its management and validation features won’t be the same.

### Creating a Metafield with the Admin API

Say we want to set the T-shirt’s maximum discount to 30%.

```graphql
mutation SetMetafields($metafields: [MetafieldsSetInput!]!) {
  metafieldsSet(metafields: $metafields) {
    metafields {
      id
      namespace
      key
      type
      value
    }
    userErrors {
      field
      message
      code
    }
  }
}
```

Sample variables:

```json
{
  "metafields": [
    {
      "ownerId": "gid://shopify/Product/101",
      "namespace": "custom",
      "key": "max_discount",
      "type": "number_integer",
      "value": "30"
    }
  ]
}
```

Notice that the Value is sent as a string in this Input, even though its Type is an integer. For JSON, we can convert a valid object with `JSON.stringify`.

We can then read the value from Shopify through the Admin API:

```graphql
query ProductDiscountLimit($id: ID!) {
  product(id: $id) {
    id
    title
    metafield(namespace: "custom", key: "max_discount") {
      type
      value
    }
  }
}
```

The response might include `value: "30"`. If no value is set for the Product, the Metafield can be null.

These Query and Mutation examples use sample data. A real implementation needs the correct Resource ID, access scope, API version, and handling for User Errors.

### Merchant-owned, App-owned, and App-data

Not all custom data has the same owner.

| Type | Meaning | Example |
|---|---|---|
| Merchant-owned | Custom data the merchant can manage with permitted access | custom.material |
| App-owned | Data owned and controlled by the app | A reserved app namespace |
| App-data | Data owned by the AppInstallation | Onboarding status or app installation settings |

For example, if only our app should control a campaign’s execution settings, an App-owned Metafield with the reserved `$app` Namespace is a better fit in GraphQL. In TOML settings, the corresponding reserved syntax is `app`. We should set access for the Merchant, Storefront, and other environments based on what each feature supports.

An App-data Metafield belongs to the app installation Resource. It isn’t the same as a Metafield on a Product, Customer, or Discount. We shouldn’t assume this kind of data can be read by every Function.

### Metafield versus Tag

| Tag | Metafield |
|---|---|
| A simple label | Custom data with a defined Type |
| Good for grouping | Good for storing a property or structured settings |
| For example, `vip` | For example, `loyalty_points = 500` |
| No Definition-like custom Schema | Supports Definitions and Validation |

If all we want is to label a group of products `summer`, a Tag may be enough. But if we need a data type, maximum discount, expiry date, a reference to another resource, or JSON settings, a Metafield is a better fit.

### What is a Metaobject?

A Metafield adds a property to an existing resource. A Metaobject lets us model a custom entity with several fields.

For example, instead of storing the same size chart on dozens of Products, we can create one Metaobject called Size Chart and have Products refer to the same Entry through a Metaobject Reference.

Another example is a Loyalty App:

| Field | Type |
|---|---|
| name | Text |
| minimum_points | Integer |
| discount_percentage | Integer |
| free_shipping | Boolean |

This is a Metaobject Definition. We can then create several Entries:

| Entry | Minimum Points | Discount | Free Shipping |
|---|---:|---:|---|
| Bronze | 0 | 5% | false |
| Silver | 200 | 10% | false |
| Gold | 500 | 15% | true |

Then we can create a Customer Metafield of type Metaobject Reference and connect the customer to the Gold Entry.

```text
Customer A ── membership_level ──┐
Customer B ── membership_level ──┤
Customer C ── membership_level ──┴── Gold Metaobject
                                      ├── points: 500
                                      ├── discount: 15
                                      └── free_shipping: true
```

We can think of a Metaobject as a custom Record type in Shopify. But it isn’t a universal replacement for a relational database when we need complex relational Queries or high-volume processing. Reading References in a Theme, API, or Function also depends on what that Schema supports.

### How does a Metafield help a Shopify Function?

Say a merchant creates a Quantity Break campaign:

- Buy 3 to 4 items: get 10% off.
- Buy 5 to 9 items: get 20% off.
- Buy 10 or more: get 30% off.

If a Function has all these values hard-coded, we’ll need to change the Function code every time the merchant changes a percentage. That doesn’t work for a multi-store app.

Instead, we can store a JSON Metafield on the Discount for the campaign:

```json
{
  "version": 1,
  "type": "quantity_break",
  "quantityScope": "product",
  "tiers": [
    { "minQuantity": 3, "percentage": 10 },
    { "minQuantity": 5, "percentage": 20 },
    { "minQuantity": 10, "percentage": 30 }
  ]
}
```

In a typical setup, the Backend validates the settings and publishes them to the Discount through the Admin API. During a calculation, the Shopify Function can read Cart data and published settings from its Input Query.

```graphql
query Input {
  cart {
    lines {
      id
      quantity
      cost {
        amountPerQuantity {
          amount
          currencyCode
        }
        compareAtAmountPerQuantity {
          amount
        }
      }
      merchandise {
        ... on ProductVariant {
          id
          product {
            id
          }
        }
      }
    }
  }
  discount {
    metafield(namespace: "$app", key: "function-configuration") {
      jsonValue
    }
  }
}
```

This is an educational Input example for a Discount Function, not a Query we send to the Admin API. These two Schemas are different. The code must match the Schema generated for the Function version in our project. For example, a shipping Target may use different Input from a product discount Target.

This Query shows how a Function can receive campaign settings and purchase data without a regular request to the app server. Network Access is available for some special cases, but we shouldn’t assume unrestricted access to an external database.

### Validating and versioning settings

Having a Metafield doesn’t mean every JSON structure is valid. The value may be missing, belong to an older version, or contain an invalid value.

In the Backend, we can use tools such as Zod. In the Function, we can also validate the data in a way that fits its runtime limits.

```typescript
import { z } from "zod";

const quantityBreakSchema = z.object({
  version: z.literal(1),
  type: z.literal("quantity_break"),
  quantityScope: z.enum(["line", "variant", "product", "cart"]),
  tiers: z.array(
    z.object({
      minQuantity: z.number().int().positive(),
      percentage: z.number().min(0).max(100),
    })
  ).min(1),
});
```

This is an initial Schema. We also need to check business rules such as unique thresholds, tier ordering, and compatible scopes.

Campaign settings should have a Version field so a Function upgrade doesn’t break existing campaigns. If settings are invalid or the version is unknown, the Function shouldn’t produce a wrong discount. Fail-safe behavior, debuggable errors, and version migrations matter.

### Should we store Metafields again in our own database?

Usually, no. Storing a Metafield in Shopify doesn’t mean we have to copy the same data into PostgreSQL without a reason. If Shopify can manage and provide that information, duplicating it can create extra complexity.

There are three common scenarios:

#### Shopify only

Say we only need to set a maximum discount per Product and have a Function check that value.

- Store the value in a Product Metafield.
- Use the Admin API to create or update it.
- Read it in the Function through a supported Input Schema.

We don’t need a separate `ProductMetafield` table for this. In a simple app, we may store settings for published campaigns directly on the Discount and its Metafields.

#### Database only

Say we need app-specific reporting, such as Widget impressions, conversion analysis, campaign drafts, audit logs, sessions, background job status, or change history.

These responsibilities aren’t necessarily used during Checkout or by a Shopify Function. PostgreSQL or the app’s own infrastructure may be a better fit for relational needs, reporting, and history.

For a high volume of events or complex Queries, repeatedly writing data to Metafields shouldn’t be our default. Shopify also has Analytics features we should consider before building a separate system.

#### Hybrid

Now say our campaign needs Drafts, audit logs, and analytics, while the Function needs to read the active settings.

One possible design could look like this:

| App Database (Management) | Shopify (Execution) |
|---|---|
| Internal campaign and Shop IDs | Discount Resource |
| Merchant’s intended settings | Published execution settings |
| Draft and history | Discount Metafield |
| Publish status and errors | StartsAt, EndsAt, and other standard fields |
| Custom reporting | Discount result recorded on the Order |

For example, the app database might have this Record:

```json
{
  "id": "campaign_123",
  "shopId": "shop_456",
  "shopifyDiscountId": "gid://shopify/DiscountAutomaticNode/789",
  "name": "Summer Quantity Break",
  "desiredConfig": {
    "version": 1,
    "tiers": [
      { "minQuantity": 3, "percentage": 10 },
      { "minQuantity": 5, "percentage": 20 }
    ]
  },
  "syncStatus": "SYNCED"
}
```

The Metafield only gets the part the Function needs:

```json
{
  "version": 1,
  "tiers": [
    { "minQuantity": 3, "percentage": 10 },
    { "minQuantity": 5, "percentage": 20 }
  ]
}
```

We can think of this as a Runtime Configuration Projection. We haven’t copied every Campaign field into Shopify; we’ve only published the settings needed to run it.

### Source of Truth and synchronization problems

When data exists in two systems, we need to define ownership and the source of truth.

Say the campaign is currently 20% off and the merchant changes it to 30%. The app database updates, but the request to publish the change to Shopify fails.

```text
App Database: desired configuration = 30%
                       |
                       X  Shopify update failed
                       |
Shopify Metafield: published configuration = 20%

Customer Checkout: applies the published 20% if eligible
```

In this case, the UI shouldn’t say the 30% discount is active. It should show Pending or Failed, allow a retry, and verify Shopify’s actual state after success.

In a more advanced version, we can add reconciliation, track the published version, use idempotency, use compare-and-set if supported, and apply patterns that handle failures. The core issue is that PostgreSQL and Shopify aren’t part of one shared atomic transaction.

### When should we use a Metafield, and when should we use a database?

For each new piece of data, we can ask ourselves:

1. Does Shopify already have a suitable standard field? If so, start there. For example, a campaign start date has a standard field.
2. Is this a custom property that belongs to a Shopify Resource? A Metafield is a first option to consider.
3. Do we have a custom Record with several reusable fields? Consider a Metaobject.
4. Does the data need to be readable in a specific Function, Theme, or API environment? If supported, keep it in Shopify.
5. Does the data belong to internal app operations, reporting, or history? Consider a separate database.
6. Is there a real need for the data to exist in both systems? Choose Hybrid only in that case.

| Data | Suggested location |
|---|---|
| Product title | Shopify standard field |
| Discount start date | Shopify standard field |
| Maximum product discount | Product / Variant Metafield, depending on Scope |
| Tiered discount execution settings | Discount Metafield |
| Shared loyalty level definition | Metaobject |
| Number of Widget clicks | Database or suitable Analytics service |
| Campaign drafts and history | App Database |
| Execution settings with an advanced management flow | Hybrid |
| Access tokens and server-side secrets | Secure Backend storage |

Remember that a Metafield readable from the Storefront or Theme shouldn’t contain Backend secrets or unnecessary sensitive data. Storage location alone doesn’t replace access control and security policies.

**Sources:** [Custom data](https://shopify.dev/docs/apps/build/custom-data), [Metafields and ownership](https://shopify.dev/docs/apps/build/metafields), [Metafield definitions](https://shopify.dev/docs/apps/build/metafields/definitions), [Metaobjects](https://shopify.dev/docs/apps/build/custom-data/metaobjects), [metafieldsSet](https://shopify.dev/docs/api/admin-graphql/latest/mutations/metafieldsSet), and [Discount Function API](https://shopify.dev/docs/api/functions/latest/discount).

---

## 11. Markets and Sales Channels: where and how does a customer shop?

Say a merchant wants to sell products in the US, Germany, and the UK. Instead of setting up three completely separate stores, they can use Shopify Markets to customize the shopping experience.

### Shopify Markets

A Market is a group of customers or purchase conditions for which different settings can be defined. In the classic international commerce model, a Market is based on a country or region. But Shopify Markets can also cover other Contexts, such as Company Locations in B2B, Retail Locations, or Sales Channels. Exact support depends on the store’s plan and available features.

For example:

| Market | Currency | Language | Sample price for one Variant |
|---|---|---|---:|
| United States | USD | English | $100 |
| Germany | EUR | German | €95 |
| United Kingdom | GBP | English | £85 |

Price, language, and available resources can change based on the Context, while the main Product or Variant Resource may keep the same ID.

A Market isn’t necessarily the same as one country. Several countries may be part of one Regional Market, or a more specific Market may be set up for a sales Context.

### Shop Currency and Presentment Currency

Shop Currency is the store’s base currency. Presentment Currency is the currency used to display a price in the customer’s purchase Context. Whether payment uses that same currency depends on the store’s payment settings and conditions.

A price in another market doesn’t have to be a simple conversion from the base currency. A merchant can set price adjustments, fixed prices, or market-specific rounding rules.

For example, a shoe with a base price of $100 might be priced at €99 in Germany, not necessarily the result of multiplying $100 by the current exchange rate.

### How multiple currencies affect discounts

Percentage discounts are usually more straightforward. 20% of $100 is $20, and 20% of €95 is €19.

But a fixed discount of $10 isn’t the same as a fixed discount of €10.

Say the sample exchange rate is €0.95 for every $1:

| Currency | Purchase price | Discount equal to $10 | Final amount |
|---|---:|---:|---:|
| USD | $100 | $10 | $90 |
| EUR | €95 | €9.50 | €85.50 |

If the merchant intends to offer 10 units of the local currency, the result in EUR is different. We need to separate these two business rules from the start.

```typescript
type Money = {
  amount: string;
  currencyCode: string;
};

const baseCurrencyDiscount: Money = {
  amount: "10.00",
  currencyCode: "USD",
};
```

A Discount Function may be able to read the Presentment exchange rate from fields in its Schema. We need to understand the currency basis for the input amount and output discount in the API we’re using, so we don’t convert twice or forget to convert at all.

For real money calculations, use Decimal or minor currency units where appropriate, and account for rounding rules and the number of decimal places in each currency. The rates in this example are made up.

### What is a Sales Channel?

A Sales Channel is a channel where the merchant offers products. Examples include Online Store, Shopify POS, Shop, or other channels connected to Shopify.

Conceptually, a Market determines the Context or group for which the shopping experience is customized. A Sales Channel describes the path the customer uses to shop. In newer versions of Markets, the sales channel itself may also be one of the conditions that forms a Market. The two concepts can be related, but they aren’t equivalent.

### How are Shopify POS and Shop different?

Their names can be confusing.

**Shopify POS (Point of Sale)** is Shopify’s in-person sales system. For example, a customer chooses clothes in a shop, and a cashier uses POS to add the items to a sale, collect payment, and record the Order in Shopify.

**Shop** is a Shopify shopping environment for customers. It can include discovering stores, browsing and buying products, and tracking orders. Direct purchasing and availability depend on the merchant, country, and Shop features. A customer in Shop isn’t necessarily on the merchant’s Theme-based website.

**Online Store** is the merchant’s own online sales channel, where customers usually shop through the store’s website.

| Feature | Online Store | Shopify POS | Shop |
|---|---|---|---|
| Environment | Merchant’s website | In-person sales environment | Shop app or shopping environment |
| Main user | Customer | Cashier or Merchant | Customer |
| Online shopping experience | Usually yes | In person | Yes |
| Depends on the store Theme | Yes, for a Theme-based Online Store | No | No |
| Connected to Shopify Orders | Yes | Yes | For purchases associated with a Shopify store |

Shop Pay and Shop are also different. Shop Pay is a payment and faster Checkout feature. Shop is a discovery and shopping environment for customers.

### Why would a campaign form use a Radio Button in one place and Checkboxes in another?

If we’re simulating one customer purchase, we usually have one channel Context in mind. A Radio Button makes sense for choosing one of Online Store, POS, or Shop.

But when a merchant configures which channels can use a campaign, they may want to choose several. Then Checkboxes or a Multi-select are a better fit, if selecting several channels at once is actually supported.

The more important technical point is that adding a channel selector to a form—even saving it in a Metafield—doesn’t guarantee a Function can enforce that restriction at Checkout. First, we need to check native features and the valid platform data available to the Function.

### Product Publishing

A Product being Active doesn’t mean it can be purchased on every channel and in every market.

For example, a Product may be Active but not published to the Online Store, or it may not be offered through a specific Catalog. Shopify also supports managing the availability of some individual Variants in Sales Channels and Catalogs.

So purchase availability depends on several things: product status, publishing, market Context, Catalog, inventory policy, and channel restrictions.

### How is a Catalog different from a Collection?

A Collection is used to group and organize products. A Catalog can define which products are available and their pricing rules for specific Contexts.

| Collection | Catalog |
|---|---|
| Summer Collection | Europe Catalog |
| Groups summer products | Defines available products and prices in Europe |
| Can be used as a discount Target | Related to availability and contextual pricing |

Catalogs also matter in B2B because a company or wholesale market may have different products and prices from regular customers.

### Market, Country, Location, and Shipping Zone

We should keep these four terms separate too.

| Concept | Question |
|---|---|
| Market | Which business Context and shopping experience apply? |
| Sales Channel | Through which channel does the purchase happen? |
| Localization Country | Which country is associated with the local shopping Context? |
| Shipping Address Country | To which country should the item be delivered? |
| Location | Where is inventory or a sales and fulfillment operation located? |
| Shipping Zone | In the Profile-based model, which shipping rate group includes the destination? |
| Currency | Which currency is the amount expressed in? |

For example, a customer may see a price in EUR but have a different shipping destination. A price in EUR also doesn’t prove the customer belongs to a specific Market. For restrictions based on Market, Country, POS Location, or Shipping Address, we need to check valid data for that exact concept.

### Using Markets and Sales Channels in a discount app

Say we have a campaign that should apply only to VIP customers, in the European market, on the Online Store, and after they buy at least three summer products.

From a product perspective, defining this feature sounds simple. But for every condition, we need to answer three questions:

- Configuration: what does the merchant choose?
- Persistence: where and how do we store the settings?
- Enforcement: what valid data is available at runtime to apply the condition?

For Country, we may need Localization or a shipping address. A native feature may restrict the Market or Channel in another way. Or the Function Target may not have access to the required data. In that case, we shouldn’t call the feature supported just because we can draw it in the UI.

Also, a Widget built with a Theme App Extension won’t necessarily appear in Shop or Shopify POS, even if the related discount can be calculated in another channel. Showing a discount and applying it are separate responsibilities.

**Sources:** [Markets features and concepts](https://help.shopify.com/en/manual/markets/getting-started/overview), [Sales channels and Markets](https://help.shopify.com/en/manual/online-sales-channels/channel-markets), [Shop channel](https://help.shopify.com/en/manual/online-sales-channels/shop), [Shopify POS](https://help.shopify.com/en/manual/sell-in-person), [Catalog API](https://shopify.dev/docs/api/admin-graphql/latest/interfaces/Catalog), and [Product variants](https://help.shopify.com/en/manual/products/variants).

---

## 12. Designing a discount campaign from start to finish

Now we can bring together the ideas from the previous eleven sections in a fairly realistic scenario.

Say the Product Team wants a tiered discount campaign:

> Get 10% off when you buy 3 to 4 T-shirts, 20% off for 5 to 9, and 30% off for 10 or more. The campaign should be automatic, available only to VIP customers, and exclude Variants that are already on sale.

Instead of starting with React and a campaign form, let’s first define the business rules.

### Step 1: Define the campaign contract

| Dimension | Decision for this example |
|---|---|
| Method | Automatic |
| Class | Product |
| Eligible products | Summer Collection |
| Customer eligibility | Has the `vip` Tag and is identified reliably |
| Quantity scope | Total eligible Variants per Product |
| Tier logic | Highest satisfied threshold applies to all eligible units |
| Sale exclusion | Variant has a Compare-at Price greater than Price, not any other Discount |
| Unknown customer | Not eligible |
| Combination with order discounts | Allowed if both discounts are compatible |
| Combination with product discounts | Disabled for this example |
| Scheduling | Shopify’s standard Discount fields |

These are suggested decisions for a learning scenario. In a real project, they should be confirmed by the Product Team or Merchant.

### Step 2: Check Shopify’s capabilities

Can a Native Discount meet all these needs by itself? For a custom tiered discount with combined rules, we’ll probably need an App Discount based on a Function.

Before creating a form, we need to check whether the Input Schema for our chosen version provides Cart Lines, contextual prices and Compare-at Price, product IDs, Collection membership, and Customer Tags.

If supported, we may be able to query Collection membership and Tags through membership fields in the Input Query. If the merchant chooses Collection IDs and Tags, storing their values as JSON isn’t enough. We also need to design how those dynamic values are provided in the Input Query and Function settings.

### Step 3: Model the settings

We can store the execution data in a Metafield owned by the Discount:

```json
{
  "version": 1,
  "type": "quantity_break",
  "collectionIds": ["gid://shopify/Collection/1001"],
  "customerTags": ["vip"],
  "quantityScope": "product",
  "excludeOnSale": true,
  "tiers": [
    { "minQuantity": 3, "percentage": 10 },
    { "minQuantity": 5, "percentage": 20 },
    { "minQuantity": 10, "percentage": 30 }
  ]
}
```

We put the start time, end time, and `combinesWith` in Shopify’s standard Discount fields instead of copying them into Function settings without a reason.

### Step 4: Evaluate the Cart

Say a VIP customer makes this purchase:

| Cart Line | Quantity | Price | Compare-at Price | Target Collection |
|---|---:|---:|---:|---|
| Black T-Shirt / L | 2 | $25 | — | Yes |
| White T-Shirt / M | 3 | $20 | — | Yes |
| Blue T-Shirt / S | 1 | $15 | $20 | Yes |
| Running Shoes | 1 | $100 | — | No |

The black and white T-shirts are Variants of the same Product. The blue T-shirt is excluded from the condition and reward because it’s on sale. We’ve chosen this behavior explicitly.

There are five eligible T-shirts for that Product, so the discount rate is 20%.

| Line | Original line amount | Discount |
|---|---:|---:|
| Black T-Shirt / L | $50 | $10 |
| White T-Shirt / M | $60 | $12 |
| Blue T-Shirt / S | $15 | $0 |
| Running Shoes | $100 | $0 |
| Total | $225 | $22 |

The final amount for products is $203, before shipping, tax, or other discounts.

There’s a subtle point in this example: the fact that three Variants belong to the same Product doesn’t necessarily mean all three count toward the quantity condition. First, we evaluate eligibility. Then we aggregate the quantity using the chosen Scope. Finally, we suggest the reward for the right Targets so Shopify can evaluate and apply it.

### Step 5: Separate the app’s responsibilities

```text
Merchant
  |
App UI (campaign form)
  |
App Backend ── validate and publish
  |
Shopify Admin API
  |
Shopify Discount + Configuration Metafield
  |
  +-----------+ Customer Cart / Checkout
              |
        Shopify Function
              |
     Discount operations / candidates
              |
      Shopify discount evaluation
              |
            Order
```

- The App UI collects settings and reports the campaign’s actual status.
- The App Backend validates settings and communicates with the Admin API.
- The Shopify Discount Resource holds standard discount status and properties.
- The Metafield holds custom settings the Function needs.
- The Function evaluates its discount rules and generates discount suggestions.
- Shopify applies the valid result according to platform rules.
- The Theme App Extension or Widget can show an offer to the customer, but it isn’t the source of truth for the valid discount calculation.
- The Order gives us recorded information for reporting and checking the result.

### Step 6: Test the business rules

Before publishing, we can check at least these cases:

| Scenario | Expected result in this example |
|---|---|
| 2 eligible items | No discount |
| 3 items | 10% |
| 4 items | 10% |
| 5 items | 20% |
| 9 items | 20% |
| 10 items | 30% |
| 3 items across Variants of one Product | Aggregate at Product level |
| 3 items from different Products, with no group meeting the threshold | No discount |
| Separate Cart Lines for one Variant | Aggregate according to the defined Scope |
| One Variant is on sale | Excluded from counting and reward |
| Customer isn’t VIP | No discount |
| Customer is unknown | No discount until eligibility can be confirmed |
| Metafield is invalid or missing | No invalid discount |
| Publishing new settings fails | Previous published version remains active; UI shows an error |
| Another Order Discount exists | Check Shopify’s combination rules |

This is a test contract for the learning example. Before turning it into a production feature, we’d also need Function and API tests, campaign lifecycle cases, multiple currencies, supported channels, a real Checkout in a Dev Store, and synchronization states.

---

## 13. Common mistakes and a summary

Here are the main things I’d check before designing a Shopify feature.

| Common mistake | A better approach |
|---|---|
| Treating Product ID as the same as Variant ID | Keep the Resource and Target types separate |
| Treating Quantity as the number of Cart Lines | Define the counting Scope and meaning clearly |
| Treating Compare-at Price as a Discount | Separate selling price, reference price, and actual discount |
| Thinking Inventory is one number on a Product | Consider Variant, InventoryItem, and Location |
| Assuming a Guest Customer is always a New Customer | Check identity and valid purchase history |
| Assuming a Collection contains independent Variants | Separate Product membership from Variant-level targeting |
| Treating a Free Shipping Rate as a Free Shipping Discount | Separate setting a base rate from reducing the shipping cost |
| Trusting a Widget to calculate the discount | Use a trusted Shopify execution mechanism |
| Assuming non-combinable discounts are added together | Check selection and combination rules |
| Creating a table in our App DB for every Shopify Metafield | Define the Source of Truth and whether copying is actually needed |
| Assuming a Function can access all Admin API data | Check its Input Schema and available Targets |
| Treating a Market as a Country or Channel | Model commercial Contexts separately |
| Treating Shop, Shop Pay, and Shopify POS as the same thing | Separate the shopping environment, payment feature, and in-person sales system |
| Building the form before checking Shopify can apply the feature | First check whether the rule can be enforced reliably |

### A hands-on exercise

We can turn this article into a practical exercise with a Dev Store:

- [ ] Create a Product with two colors and three sizes, and change the prices of a few Variants.
- [ ] Set a Compare-at Price for one Variant and check the result on the Storefront and in Checkout.
- [ ] Create a Manual Collection and a Smart Collection.
- [ ] Check two Locations with different inventory levels for one InventoryItem.
- [ ] Create sample customers with different Tags and define a Customer Segment.
- [ ] Place a test Order and inspect its amounts and statuses.
- [ ] Test a free shipping rate and a free shipping discount separately.
- [ ] Create a native automatic discount, a code discount, and a BXGY discount.
- [ ] If supported, test combining a Product Discount and an Order Discount.
- [ ] Create a Product Metafield Definition and a few Values.
- [ ] Create a Metaobject Definition and Entry, then check its relationship to a Product.
- [ ] Check Markets and Publishing, then explain the difference between Online Store, Shop, and POS.

### What comes after Shopify fundamentals?

Once we understand this business domain, we can move on to the technical parts:

1. Shopify App Architecture and the app installation flow.
2. Shopify CLI and the React Router template.
3. App Bridge, the Shopify Admin interface, and Polaris.
4. Authentication, Scopes, and Session Management.
5. GraphQL Admin API, pagination, and rate limits.
6. Managing Native Discounts through the API.
7. Building Shopify Discount Functions.
8. Theme App Extensions and showing discount offers.
9. Webhooks, multi-tenancy, security, testing, and production architecture.
10. Billing, publishing, monitoring, and the App Store review process.

Along the way, it helps to build each feature end to end: from the merchant’s requirement to a valid discount in Checkout and a result we can inspect in the Order.

Tools such as React, TypeScript, and AI can help us move faster, but our main decisions should come from understanding the business domain, API contracts, and platform limits.

To me, that’s the main difference between just coding a form and engineering a Shopify app: knowing where data lives, which system owns it, which rule runs at each stage, and how to check the result.

---

## Further reading

- [Shopify Help Center](https://help.shopify.com/)
- [Shopify Developer Documentation](https://shopify.dev/docs)
- [GraphQL Admin API](https://shopify.dev/docs/api/admin-graphql)
- [Shopify Functions](https://shopify.dev/docs/apps/build/functions)
- [Discount App Development](https://shopify.dev/docs/apps/build/discounts)
- [Storefront API](https://shopify.dev/docs/api/storefront)
- [Shopify Developer changelog](https://shopify.dev/changelog)

Note: The official documentation for the article’s time-sensitive points was reviewed through December 19, 2026.