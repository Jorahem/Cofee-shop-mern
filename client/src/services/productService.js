import api from './api';

export const productService = {
    getAllProducts: async (params = {}) => {
        const response = await api.get('/products', { params });
        return response.data;
    },

    getProduct: async (id) => {
        const response = await api.get(`/products/${id}`);
        return response.data;
    },

    getFeaturedProducts: async () => {
        const response = await api.get('/products/featured');
        return response.data;
    },

    createProduct: async (productData) => {
        const response = await api.post('/products', productData);
        return response.data;
    },

    updateProduct: async (id, productData) => {
        const response = await api.put(`/products/${id}`, productData);
        return response.data;
    },

    deleteProduct: async (id) => {
        const response = await api.delete(`/products/${id}`);
        return response.data;
    },

    createReview: async (productId, review) => {
        const response = await api.post(`/products/${productId}/reviews`, review);
        return response.data;
    },
};

export const categoryService = {
    getAllCategories: async () => {
        const response = await api.get('/categories');
        return response.data;
    },

    getCategory: async (id) => {
        const response = await api.get(`/categories/${id}`);
        return response.data;
    },
};
