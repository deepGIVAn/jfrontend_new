import httpservice from "../utils/httpservice";

export const usePaymentServicing = () => {
    const applyCoupon = async ({ data, user }) => {
        try {
            const res = await httpservice.post(`/payments/validate-coupon`, data, {
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": user?.token ? `Bearer ${user.token}` : ''
                }
            });
            return res;
        } catch (error) {
            console.log(error);
            return error;
        }
    }
    
    const createOrder = async ({data, user}) => {
        try {
            const res = await httpservice.post(`/payments/create-order`, data, {
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": user?.token ? `Bearer ${user.token}` : ''
                }
            })
            return res;
        } catch (error) {
            console.log(error);
            return error;
        }
    }
    
    const getItemNow = async ({data, user}) => {
        try {
            const res = await httpservice.post(`/payments/get-item-now`, data, {
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": user?.token ? `Bearer ${user.token}` : ''
                }
            })
            return res;
        } catch (error) {
            console.log(error);
            return error;
        }
    }
    
    const capturePayment = async ({data}) => {
        try {
            const res = await httpservice.get(`/payments/capture-payment/${data.orderID}`, {
                headers: {
                    "Content-Type": "application/json",
                }
            })
            return res;
        } catch (error) {
            console.log(error);
            return error;
        }
    }
    
    const createStripePayment = async ({data, user}) => {
        try {
            const res = await httpservice.post(`/payments/create-stripe-payment`, data, {
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": user?.token ? `Bearer ${user.token}` : ''
                }
            })
            return res;
        } catch (error) {
            console.log(error);
            return error;
        }
    }
    
    const stripePaymentStatus = async ({data, user}) => {
        try {
            const res = await httpservice.post(`/payments/stripe-payment-status`, data, {
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": user?.token ? `Bearer ${user.token}` : ''
                }
            })
            return res;
        } catch (error) {
            console.log(error);
            return error;
        }
    }
    
    return {
        applyCoupon,
        createOrder,
        getItemNow,
        capturePayment,
        createStripePayment,
        stripePaymentStatus,
    }
}