import { redirect } from "next/navigation";
import { jwtDecode } from "jwt-decode"

export function protectRoute(cookieStore) {
    let tokenObject;
    if (cookieStore && typeof cookieStore.get === "function") {
        tokenObject = cookieStore?.get("authToken") || "";
        const token = tokenObject?.value;
        if (!token) {
            redirect('/login');
        } else {
            try {
                const decodedToken = jwtDecode(token);
                const isExpired = decodedToken.exp * 1000 < Date.now();
                if (isExpired) {
                    redirect('/login');
                }
            } catch (error) {
                redirect('/login');
            }
        }
    }
}
