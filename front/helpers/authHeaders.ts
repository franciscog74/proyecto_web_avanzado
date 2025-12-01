import { cache } from "react";
import { cookies } from 'next/headers';
import { TOKEN_NAME } from "@/constants";

export const authHeaders = cache(() => {
    const token = cookies().get(TOKEN_NAME)?.value;
    return {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
    };
});