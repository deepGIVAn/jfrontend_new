import httpservice from "../utils/httpservice";

export const useGsaEnquiryService = () => {
	const getAllGsaEnquiries = async ({ user, page = 1, limit = 10, form_type, search }) => {
		try {
			let query = `page=${page}&limit=${limit}`;
			if (form_type && form_type !== 'all') {
				query += `&form_type=${encodeURIComponent(form_type)}`;
			}
			if (search) {
				query += `&search=${encodeURIComponent(search)}`;
			}
			const res = await httpservice.get(`/gsacontacts/getall?${query}`, {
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
	};

	return { getAllGsaEnquiries };
};
