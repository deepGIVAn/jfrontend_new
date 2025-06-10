import axios from "axios";
import { API_URL } from "../env.js";

axios.defaults.baseURL = API_URL;

const service = {
	get: axios.get,
	post: axios.post,
	put: axios.put,
	delete: axios.delete,
	patch: axios.patch,
};

export default service;