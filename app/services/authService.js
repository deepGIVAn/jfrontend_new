import httpservice from "../utils/httpservice";

export const useAuthService = () => {
	const updateProfile = async({data, user}) => {
		try {
			const res = await httpservice.post(`/auth/update-profile`, data, {
				headers: {
					"Content-Type" : "multipart/form-data",
					"Authorization" : user?.token ? `Bearer ${user.token}` : ''
				}
			});
			return res;
		} catch (error) {
			console.log(error);
			return error;
		}
	}

	const getProfile = async({user}) => {
		try {
			const res = await httpservice.get(`/auth/profile`, {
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

	const updatePassword = async({data, user}) => {
		try {
			const res = await httpservice.post(`/auth/update-password`, data, {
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

	const updateNotifications = async({data, user}) => {
		try {
			const res = await httpservice.post(`/auth/update-notifications`, data, {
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
	
	const updateStatus = async({user}) => {
		try {
			const res = await httpservice.post(`/auth/delete-user`, null, {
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

	const unlinkGoogle = async({user}) => {
		try {
			const res = await httpservice.post(`/auth/unlink-google`, null, {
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

	return { updateProfile, getProfile, updatePassword, updateNotifications, updateStatus, unlinkGoogle };
}