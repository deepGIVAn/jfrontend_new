import httpservice from "../utils/httpservice";

export function usePurchaseService() {
	const getAllPurchases = async ({user}) => {
		try {
			const res = await httpservice.get(`/purchases/get-all`, {
				headers: {
					"Authorization" : user?.token ? `Bearer ${user.token}` : ''
				}
			});
			return res;
		} catch (error) {
			console.log(error);
			return error;
		}
	}

	const getUserPurchases = async ({user}) => {
		try {
			const res = await httpservice.get(`/purchases/get-user-purchases`, {
				headers: {
					"Authorization" : user?.token ? `Bearer ${user.token}` : ''
				}
			});
			return res;
		} catch (error) {
			console.log(error);
			return error;
		}
	}

	return { getAllPurchases, getUserPurchases };
}