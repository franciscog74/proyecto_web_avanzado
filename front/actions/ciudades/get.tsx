'use server';

import { API_URL } from "@/constants";
import { Ciudad } from "@/entities";
import { authHeaders } from "@/helpers/authHeaders";

export default async function getCiudades() : Promise<Ciudad[]> {
    try {
        const response = await fetch(`${API_URL}/ciudades`, {
            headers: authHeaders(),
            method: "GET",
            next: {
                tags: ["ciudades"]
            }
        });
        return await response.json();
    } catch (e) {
        console.log(e)
        return [];
    }
}