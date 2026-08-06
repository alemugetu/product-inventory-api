# Product Inventory REST API

A modular, RESTful backend API built using **Node.js** and **Express.js** to manage a store inventory system without an external database (using an in-memory dataset).

---

## 🚀 Features

- **Full CRUD Operations**: View, create, update (full and partial), and delete inventory products.
- **In-Memory Store**: Data managed seamlessly via JavaScript array structures.
- **Search & Filtering**: Search by name, filter by category, or find items below a specified price threshold.
- **Inventory Analytics**: Get low-stock items (< 5 units) and calculate overall inventory financial value.
- **Input Validation & Clean Error Responses**: Robust error handling with descriptive HTTP status codes.

---

## 📁 Project Structure

```text
product-inventory-api/
├── data/
│   └── products.js          # In-memory product dataset
├── controllers/
│   └── productController.js # Request handlers & validation logic
├── routes/
│   └── productRoutes.js     # API routing rules
├── app.js                   # Application entry point & middleware setup
├── package.json             # NPM dependencies & scripts
└── README.md                # Project documentation

```
