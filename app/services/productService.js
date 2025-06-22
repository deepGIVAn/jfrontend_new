import httpservice from "../utils/httpservice";

export const useProductService = () => {
	const getActiveProducts = async ({data, user}) => {
		try {
			const res = await httpservice.get(`/products/active-products/${data.type}`,{
				headers: {
					"Content-Type": "application/json",
					"Authorization": user?.token ? `Bearer ${user.token}` : ''
				}
			});
			return res;
		} catch (error) {
			console.log(error);
			return false;
		}
	}
	
	
	return { getActiveProducts };
}