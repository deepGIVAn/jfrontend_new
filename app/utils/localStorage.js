export const getReturnPath = () => {
	if (typeof window === "undefined") return null;
	return localStorage.getItem("return_path");
};

export const setReturnPath = (path) => {
	if (typeof window === "undefined") return;
	localStorage.setItem("return_path", path);
};

export const clearReturnPath = () => {
	if (typeof window === "undefined") return;
	localStorage.removeItem("return_path");
};