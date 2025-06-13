import { useSelector } from "react-redux";
import httpservice from "../utils/httpservice";
// import { API_URL } from "../env.js";

export const useBotService = () => {
	const user = useSelector((state) => state.user) || null;

	const addUser = async(data) => {
		try {
			const res = await httpservice.post('/user/add-user', data);
			return res;
		} catch (error) {
			console.log(error);
		}
	}
	
	const getUser = async() => {
		try {
			let userId = user?.userId;
			const res = await httpservice.get(`/user/get-user?userId=${userId}`);
			return res;
		} catch (error) {
			console.log(error);
		}
	}
	
	const initializeChat = async(data) => {
		try {
			const res = await httpservice.post('/bot/initialize-session', data);
			return res;
		} catch (error) {
			console.log(error);
		}
	}

	const getChats = async() => {
		try {
			let userId = user?.userId;
			let sessionId = user?.sessionId;
			const res = await httpservice.get(`/bot/get-chats-by-session?userId=${userId}&sessionId=${sessionId}`);
			return res;
		} catch (error) {
			console.log(error);
		}
	}

	/*
	request body {
		'userId: userId || null,
		'email':email,
		'name':name,
	}

	response body
	{
		'userId': userId,
		'history': [
			{role: 'user', content: 'hello'},
			{role: 'assistant', content: 'hello hi there'},
		]
		or
		'history' : []
	}
	*/
	// const intialiseChat = async(data) => {
	// 	try {
	// 		data["userId"] = user?.userId || null;
	// 		const res = await httpservice.post("/bot/intialise", data);
	// 		return res;
	// 	} catch (error) {
	// 		console.log(error);
	// 	}
	// }
	
	/*
	request body
	{
		'role': 'user',
		'content': 'hello',
		'language': 'en',
		'userId': userId,   // create new userId in initialize chat already
	}
	response body
	{
		'content': 'hello hi there',
		'role': 'assistant',
		'userId': userId,
		'messageId': '1234567890',   // response against a particular message
	}
	*/
	
	// const chat = async (data) => {
	// 	data["userId"] = user?.userId || null;
	// 	data["sessionId"] = user?.sessionId || null;
	// 	const res = await fetch(`${API_URL}/bot/ask-bot`, {
	// 		method: 'POST',
	// 		headers: {
	// 			'Content-Type': 'application/json'
	// 		},
	// 		body: JSON.stringify(data)
	// 	});
	// }
	
	// const chat = async (data) => {
	// 	try {
	// 		data["userId"] = user?.userId || null;
	// 		data["sessionId"] = user?.sessionId || null;
	// 		const res = await httpservice.post("/bot/ask-bot", data);
	// 		return res;
	// 	} catch (error) {
	// 		console.log(error);
	// 	}
	// }
	
	const voiceChat = async(data) => {
		try {
			data["userId"] = user?.userId || null;
			data["sessionId"] = user?.sessionId || null;
			const res = await httpservice.post("/bot/ask-speech-bot", data);
			return res;
		} catch (error) {
			console.log(error);
		}
	}

	return { addUser, initializeChat, getChats, voiceChat, getUser };
}