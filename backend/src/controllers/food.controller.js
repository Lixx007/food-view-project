const createFood = (req, res) => {
    res.json({ message: "createFood working" });
};

const getFoodItems = (req, res) => {
    res.json({ message: "getFoodItems working" });
};

const likeFood = (req, res) => {
    res.json({ message: "likeFood working" });
};

const saveFood = (req, res) => {
    res.json({ message: "saveFood working" });
};

const getSaveFood = (req, res) => {
    res.json({ message: "getSaveFood working" });
};

module.exports = {
    createFood,
    getFoodItems,
    likeFood,
    saveFood,
    getSaveFood
};