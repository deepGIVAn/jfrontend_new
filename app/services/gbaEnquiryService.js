import httpservice from "../utils/httpservice";

export const useGbaEnquiryService = () => {
	const getAllGbaEnquiries = async({ user, page = 1, limit = 10 }) => {
		try {
			const res = await httpservice.get(`/gbacontacts/getall?page=${page}&limit=${limit}`,{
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

	return { getAllGbaEnquiries };
}
