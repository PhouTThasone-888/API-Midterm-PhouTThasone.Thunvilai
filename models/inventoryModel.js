const datainventory = [
  { "product_id": "001", "product_name": "Keyboard", "category": "Electronics", "quantity": 25, "price": "15 KIP" },
  { "product_id": "002", "product_name": "Mouse", "category": "Electronics", "quantity": 40, "price": "10 KIP" },
  { "product_id": "003", "product_name": "Monitor", "category": "Electronics", "quantity": 15, "price": "120  KIP" },
  { "product_id": "004", "product_name": "Notebook", "category": "Stationery", "quantity": 60, "price": "10 KIP" },
  { "product_id": "005", "product_name": "Pen", "category": "Stationery", "quantity": 100, "price": "15 KIP" }
]
const inventoryModel = {
    getAllinventory: () => datainventory,
};

module.exports = inventoryModel;