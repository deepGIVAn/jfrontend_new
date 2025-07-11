import httpservice from "../utils/httpservice";

export const useUserService = () => {
	const getAllUsers = async({ user }) => {
		try {
			const res = await httpservice.get('/auth/get-all', {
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

	const updateUserStatus = async({ userId, status, user }) => {
		try {
			const res = await httpservice.post('/auth/update-status', { userId, status }, {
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

	return { getAllUsers, updateUserStatus };
}
