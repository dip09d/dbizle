import axios from "axios";

export const postData = async ({ url, params = {}, cookieStore, is_app_url = false }) => {
  let tokenObject;

  console.log("url", url);
  console.log("params ", params);

  // ✅ Get token if cookieStore is available
  if (cookieStore && typeof cookieStore.get === "function") {
    tokenObject = cookieStore?.get("authToken") || "";
  }

  // ✅ Prepare headers
  const headers = tokenObject
    ? { Authorization: `Bearer ${tokenObject?.value}` }
    : {};

  // ✅ Build full API URL
  const apiUrl = is_app_url
    ? `${process.env.NEXT_PUBLIC_API_BASE_APP_URL}${url}`
    : `${process.env.NEXT_PUBLIC_API_BASE_URL}${url}`;

  // ✅ Convert params object to FormData
  const formData = new FormData();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      formData.append(key, value);
    }
  });

  console.log("api url", apiUrl);

  try {
    // ✅ Make POST request
    const res = await axios.post(apiUrl, formData, { headers });
    console.log("res", res);
    if (res?.data?.status == 1) {
      return { data: res.data?.data, error: null };
    } else {
      return { data: null, error: res?.data };
    }
  } catch (error) {
    return { data: null, error };
  }
};
