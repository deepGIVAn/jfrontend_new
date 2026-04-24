import httpservice from "../utils/httpservice";

export const useContactService = () => {
	const createContact = async(data) => {
		try {
			const res = await httpservice.post('/contacts/create', data, {
				headers: {
					"Content-Type": "multipart/form-data",
				}
			});
			return res;
		} catch (error) {
			console.log(error);
			return false;
		}
	}
	
	const createMeetingEnquiry = async(data) => {
		try {
			const res = await httpservice.post('/contacts/create-meeting-enquiry', data, {
				headers: {
					"Content-Type": "multipart/form-data",
				}
			});
			return res;
		} catch (error) {
			console.log(error);
			return false;
		}
	}
	
	const createOthers = async(data) => {
		try {
			const res = await httpservice.post('/contacts/create-others', data, {
				headers: {
					"Content-Type": "multipart/form-data",
				}
			});
			return res;
		} catch (error) {
			console.log(error);
			return false;
		}
	}

	const getAllEnquiries = async({ user, page = 1, limit = 10 }) => {
		try {
			const res = await httpservice.get(`/contacts/get-all?page=${page}&limit=${limit}`,{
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

	return { createContact, createMeetingEnquiry, createOthers, getAllEnquiries };
}