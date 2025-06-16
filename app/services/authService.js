import httpservice from "../utils/httpservice";

export const useAuthService = () => {
	const getProfile = async({user}) => {
		try {
			const res = await httpservice.get(`/auth/get-profile`, {
				headers: {
					Authorization: user?.token ? `Bearer ${user.token}` : ''
				}
			});
			return res;
		} catch (error) {
			console.log(error);
			return false;
		}
	}

	return {  getProfile };
}