const inventoryModel = require("../models/inventoryModel");
// const inventoryModel = require("../");
const handleGreeting = (req, res) => {
    res.send("Hello, Lao-Top ");
};
const handleGetinventory = (req, res ) => {

    const inventoryData = inventoryModel.getAllinventory();
    res.json(inventoryData);

}
const inventoryController = {
handleGreeting,
handleGetinventory,
};

module.exports = inventoryController;