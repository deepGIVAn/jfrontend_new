import httpservice from "../utils/httpservice";

export const useOrderService = () => {
    const getOrder = async ({ user, data }) => {
        try {
            const res = await httpservice.get(`/products/order/${data.orderID}`, {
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
        getOrder,
    }
}