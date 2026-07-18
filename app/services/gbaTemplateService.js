import httpservice from "../utils/httpservice";

export function useGbaTemplateService() {
	const createPage = async ({ data, user, pageId, templateType }) => {
		try {
			const url = pageId
				? (templateType === "TemplateTwo" ? `/blogs/edit-gba-page-two/${pageId}` : `/blogs/edit-gba-page/${pageId}`)
				: (templateType === "TemplateTwo" ? `/blogs/create-gba-page-two` : `/blogs/create-gba-page`);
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
