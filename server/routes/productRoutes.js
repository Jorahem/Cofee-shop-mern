const express = require('express');
const router = express.Router();
const {
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct,
    getFeaturedProducts,
    createReview,
} = require('../controllers/productController');
const { protect, authorize } = require('../middleware/auth');
const { productValidation, validate } = require('../middleware/validation');

router.route('/')
    .get(getProducts)
    .post(protect, authorize('admin'), productValidation, validate, createProduct);

router.get('/featured', getFeaturedProducts);

router.route('/:id')
    .get(getProduct)
    .put(protect, authorize('admin'), updateProduct)
    .delete(protect, authorize('admin'), deleteProduct);

router.post('/:id/reviews', protect, createReview);

module.exports = router;
