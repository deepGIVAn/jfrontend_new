import httpservice from "../utils/httpservice";

export function useGbaTemplateService() {
	const createPage = async ({ data, user, pageId }) => {
		try {
			const url = pageId
				? `/blogs/edit-gba-page/${pageId}`
				: `/blogs/create-gba-page`;
			const res = await httpservice.post(url, data, {
				headers: {
					"Content-Type": "multipart/form-data",
					Authorization: user?.token ? `Bearer ${user.token}` : "",
				},
			});
			return res;
		} catch (error) {
			console.log(error);
			return error;
		}
	};

	return { createPage };
}
