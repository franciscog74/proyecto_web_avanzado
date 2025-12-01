'use server';

import { API_URL } from "@/constants";
import { authHeaders } from "@/helpers/authHeaders";
import { revalidateTag } from "next/cache";

export default async function comprar() {
    try {
        const response = await fetch(`${API_URL}/tickets/comprar`, {
            headers: authHeaders(),
            method: "POST"
        });
        if (response.status === 201) {
            revalidateTag("carrito");
            return true;
        }
        return false;
    } catch (e) {
        console.log(e);
        return false;
    }
}