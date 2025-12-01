'use server';

import { redirect } from "next/navigation";
import createTicket from "../tickets/create";
import { Ticket } from "@/entities";
import { revalidateTag } from "next/cache";

export default async function llenarCarrito(asientos: number[], formData: FormData) {
    const datos = {
        ruta: +(formData.get("ruta") ?? 0),
        fecha: formData.get("fecha")?.toString(),
        hora: formData.get("hora")?.toString()
    };
    if (!datos.fecha || !datos.hora)
        return;
    for (const asiento of asientos) {
        await createTicket({
            ...datos,
            asiento
        } as Ticket);
    }
    revalidateTag("carrito");
    redirect("/carrito");
}