import api from './api';

export const paymentService = {
    createPaymentIntent: async (amount, orderId) => {
        const response = await api.post('/payment/create-payment-intent', {
            amount,
            orderId,
        });
        return response.data;
    },
};
