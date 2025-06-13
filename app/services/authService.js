import httpservice from "../utils/httpservice";

export const useAuthService = () => {
	const getProfile = async(id) => {
		try {
			const res = await httpservice.get(`/auth/get-profile/${id}`);
			return res;
		} catch (error) {
			console.log(error);
			return false;
		}
	}
	
	return {  getProfile };
}