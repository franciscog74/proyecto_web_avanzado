'use server';

import { API_URL, TOKEN_NAME } from "@/constants";
import { cookies } from "next/headers";

export default async function login(authData: {
    email: string | undefined,
    password: string | undefined
}) {
    try {
        const response = await fetch(`${API_URL}/login`, {
            headers: {
                'Content-Type': 'application/json'
            },
            method: "POST",
            body: JSON.stringify(authData),
            credentials: "include"
        });
        cookies().set(TOKEN_NAME, await response.text(), {
            maxAge: 60 * 60 * 24 * 7
        });
        return response.status;
    } catch (e) {
        console.log(e)
        return 500;
    }
}