const express = require('express')
const { addToCart, removeFromCart, incrementQuantity, decrementQuantity, checkOut, buyAll, clearCart } = require('../controllers/cartController')
const verifyToken = require('../middlewares/verifyToken')
const cartRouter = express.Router()


cartRouter.post("/add",verifyToken,addToCart)
cartRouter.delete("/remove/:id",verifyToken,removeFromCart)
cartRouter.post("/increment/:id",verifyToken,incrementQuantity)
cartRouter.post("/decrement/:id",verifyToken,decrementQuantity)
cartRouter.post("/checkout",verifyToken,checkOut)
cartRouter.get("/clear",verifyToken,clearCart)
cartRouter.post("/buyAll", verifyToken, buyAll)


module.exports = cartRouter