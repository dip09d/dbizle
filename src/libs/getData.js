import axios from "axios";

export const getData = async ({ url, params = {}, cookieStore, is_app_url = false }) => {
    // console.log("cookie store", cookieStore)

    let tokenObject;
    if(cookieStore && typeof cookieStore.get === "function") {
        tokenObject = cookieStore?.get("authToken") || "";
        // console.log("api", url)
        // console.log(`y ${url} && ${tokenObject?.value}`);
    }
    const headers = tokenObject ? {
        Authorization: `Bearer ${tokenObject?.value}`,
    } : {};
    // console.log("url", url)
    // console.log("header", headers);
    let apiUrl
    if(is_app_url)
    {
        apiUrl = `${process.env.NEXT_PUBLIC_API_BASE_APP_URL}${url}`;
    }else{
        apiUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}${url}`;
    }
    
    try {
        const res = await axios.get(apiUrl, { params, headers });
        // console.log("res", res);
        if (res?.data?.status == 1) {
            return { data: res.data?.data, error: null, fullRes: res };
        } else {
            return { data: null, error: res?.data }
        }
    } catch (error) {
        return { data: null, error }
    }
}