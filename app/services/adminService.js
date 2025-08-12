import httpservice from "../utils/httpservice";

export const useAdminService = () => {
	const createAsset = async({ data, user }) => {
		try {
			const res = await httpservice.post(`/courses/create-asset`, data, {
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

	const getAllAssets = async({ user }) => {
		try {
			const res = await httpservice.get(`/courses/get-assets`, {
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

	const deleteAsset = async({ assetId, user }) => {
		try {
			const res = await httpservice.delete(`/courses/delete-asset/${assetId}`, {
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

	return { createAsset, getAllAssets, deleteAsset };
}