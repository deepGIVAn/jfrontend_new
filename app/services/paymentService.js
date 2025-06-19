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
    
    return {
        applyCoupon
    }
}