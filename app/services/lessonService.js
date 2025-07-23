import httpservice from "../utils/httpservice";

export const useLessonService = () => {
	const getLessons = async ({ user, data }) => {
		try {
			const res = await httpservice.get(`/lessons/get-lessons/${data.productID}`, {
				headers: {
					"Content-Type": "application/json",
					"Authorization": user?.token ? `Bearer ${user.token}` : ''
				}
			});
			return res;
		} catch (error) {
			console.log(error);
			return error;
		}
	}

	const getLessonContent = async ({ user, data }) => {
		try {
			const res = await httpservice.get(`/lessons/get-lesson-content/${data.lessonId}/${data.videoId}`, {
				headers: {
					"Content-Type": "application/json",
					"Authorization": user?.token ? `Bearer ${user.token}` : ''
				}
			});
			return res;
		} catch (error) {
			console.log(error);
			return error;
		}
	}

	const completeVideo = async ({user, data}) => {
		try {
			const res = await httpservice.post(`/lessons/complete-video`, data, {
				headers: {
					"Content-Type": "application/json",
					"Authorization": user?.token ? `Bearer ${user.token}` : ''
				}
			});
			return res;
		} catch (error) {
			console.log(error);
			return error;
		}
	}
	
	const getBookPdf = async ({ user, data }) => {
		try {
			const res = await httpservice.get(`/lessons/book/${data.productId}`, {
				responseType: 'blob', // Ensure the response is treated as a Blob
				headers: {
					"Content-Type": "application/json",
					"Authorization": user?.token ? `Bearer ${user.token}` : '',
					// Add cache control for security
					"Cache-Control": "no-cache, no-store, must-revalidate",
					"Pragma": "no-cache"
				}
			});
			
			// Additional validation on the client side
			if (res.data && res.data.size === 0) {
				throw new Error('Empty PDF file received');
			}
			
			return res;
		} catch (error) {
			console.log('PDF fetch error:', error);
			throw error; // Re-throw to handle in component
		}
	}
	
	const completeBook = async ({ user, data }) => {
		try {
			const res = await httpservice.post(`/lessons/complete-book`, data, {
				headers: {
					"Content-Type": "application/json",
					"Authorization": user?.token ? `Bearer ${user.token}` : ''
				}
			});
			return res;
		} catch (error) {
			console.log(error);
			return error;
		}
	}

	return {
		getLessons,
		getLessonContent,
		completeVideo,
		getBookPdf,
		completeBook,
	}
}