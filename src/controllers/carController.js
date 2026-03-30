const carRepository = require("../repositories/carRepository");

async function listCars(req, res) {
    const cars = await carRepository.getAllCars();
    res.json(cars);
}

async function getCar(req, res) {
    const car = await carRepository.getCarById(req.params.id);

    if (!car) {
        return res.status(404).json({ erro: "Carro não encontrado" });
    }
    res.json(car);
}

// Método POST para criar carro
async function createCar(req, res) {
    const { modelo, marca, ano } = req.body;
    const newCar = await carRepository.createCar(modelo, marca, ano);
    res.status(201).json(newCar);
}

// Método PUT para atualizar carro
async function updateCar(req, res) {
    const { id } = req.params;
    const { modelo, marca, ano } = req.body;

    // Verifica se o carro existe antes de tentar atualizar
    const carExists = await carRepository.getCarById(id);
    if (!carExists) {
        return res.status(404).json({ erro: "Carro não encontrado" });
    }

    const updatedCar = await carRepository.updateCar(id, modelo, marca, ano);
    res.json(updatedCar);
}

// Método DELETE para remover carro
async function deleteCar(req, res) {
    const { id } = req.params;
    await carRepository.deleteCar(id);
    res.status(204).send();
}

module.exports = {
    listCars,
    getCar,
    createCar,
    updateCar,
    deleteCar
};