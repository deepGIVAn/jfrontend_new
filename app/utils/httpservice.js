import axios from "axios";
import { API_URL } from "../env.js";
import { getAPIStatus } from "../services/apiInitService.js";

axios.defaults.baseURL = API_URL;

const service = {
	get: axios.get,
	post: axios.post,
	put: axios.put,
	delete: axios.delete,
	patch: axios.patch,
};

// Utility function to check API initialization status
export const isAPIReady = () => {
	const status = getAPIStatus();
	return status.initialized;
};

export default service;