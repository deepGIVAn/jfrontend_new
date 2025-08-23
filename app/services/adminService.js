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

	const createFaq = async({ data, user }) => {
		try {
			const res = await httpservice.post(`/courses/create-faq`, data, {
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
	
	const getAllFaqs = async() => {
		try {
			const res = await httpservice.get(`/courses/get-faqs/null`);
			return res;
		} catch (error) {
			console.log(error);
			return error;
		}
	}
	
	const deleteFaq = async({ data, user }) => {
		try {
			const res = await httpservice.delete(`/courses/delete-faq/${data.faqId}`, {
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
	
	const createTestimonial = async({ data, user }) => {
		try {
			const res = await httpservice.post(`/courses/create-testi`, data, {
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
	
	const getAllTestimonials = async() => {
		try {
			const res = await httpservice.get(`/courses/get-testis/null`);
			return res;
		} catch (error) {
			console.log(error);
			return error;
		}
	}
	
	const deleteTestimonial = async({ testimonialId, user }) => {
		try {
			const res = await httpservice.delete(`/courses/delete-testi/${testimonialId}`, {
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
	
	const getAllVideos = async({type}) => {
		try {
			const res = await httpservice.get(`/courses/get-videos/${type}`);
			return res;
		} catch (error) {
			console.log(error);
			return error;
		}
	}
	
	const createVideo = async({ data, user }) => {
		try {
			const res = await httpservice.post(`/courses/create-video`, 
				data, {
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
	
	const deleteVideo = async({ videoId, user }) => {
		try {
			const res = await httpservice.delete(`/courses/delete-video/${videoId}`, {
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
	
	return { createAsset, getAllAssets, deleteAsset, createFaq, getAllFaqs, deleteFaq, createTestimonial, getAllTestimonials, deleteTestimonial, getAllVideos, createVideo, deleteVideo };
}