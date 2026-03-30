const express = require("express");
const router = express.Router();
const carController = require("../controllers/carController");

// Rotas de consulta (GET)
router.get("/cars", carController.listCars);
router.get("/cars/:id", carController.getCar);

// Novas rotas de manipulação (POST, PUT, DELETE)
router.post("/cars", carController.createCar);
router.put("/cars/:id", carController.updateCar);
router.delete("/cars/:id", carController.deleteCar);

module.exports = router;