'use server';

import { API_URL } from "@/constants";
import { Ticket } from "@/entities";
import { authHeaders } from "@/helpers/authHeaders";

export default async function createTicket(ticket: Ticket): Promise<boolean> {
    try {
        const response = await fetch(`${API_URL}/tickets`, {
            headers: authHeaders(),
            method: "POST",
            
            body: JSON.stringify(ticket),
            next: {
                tags: ["tickets", `tickets:${ticket.id}`]
            }
        });
        if (response.status === 201)
            return true;
        else
            return false;
    } catch (e) {
        console.log(e)
        return false;
    }
}