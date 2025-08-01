const express = require('express');

const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');
const { addProducts, getProducts, deleteProduct, updateProduct } = require('../controllers/productController');



const router = express.Router();



router.post('/addProduct',authMiddleware,adminMiddleware,addProducts)
router.get('/getproduct',getProducts)
router.delete('/deleteproduct/:id',authMiddleware,adminMiddleware,deleteProduct)
router.put('/updateproduct/:id',authMiddleware,adminMiddleware,updateProduct)

module.exports = router;



