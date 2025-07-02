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

	return {
		getLessons,
		getLessonContent,
		completeVideo
	}
}