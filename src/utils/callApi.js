import axios from "axios";

const baseURL= process.env.NEXT_PUBLIC_API_BASE_URL;
const baseAppURL = process.env.NEXT_PUBLIC_API_BASE_APP_URL;

export const callApi = async ({ method, api, data, is_app_url=false }) => {
  let token = "";
  if (typeof window !== "undefined") {
    token = localStorage.getItem("authToken") || "";
  }
  const cleanToken = token ? token.replace(/^"|"$/g, ""): '';

  const headers = token
    ? { Authorization: `Bearer ${cleanToken}` }
    : {};

  try {
    let response;
    const url = `${is_app_url ? baseAppURL : baseURL}${api}`;

    const config = {
      headers,
    };



    if (method === "GET") {
      response = await axios.get(url, {
        ...config,
        params: data
      });
    } else if (method === "POST") {
      const formData = new FormData();
      for (const key in data) {
        formData.append(key, data[key]);
      }
      response = await axios.post(url, formData, config);
    } else if (method === "NORMAL_POST") {
      response = await axios.post(url, data, config);
    } else if (method === "DELETE") {
      response = await axios.delete(url, config);
    } else {
      throw new Error("Unsupported HTTP method");
    }

    return response.data;
  } catch (error) {
    console.error("API call failed:", error.response || error);
    throw error.response?.data || new Error("API call failed");
  }
};