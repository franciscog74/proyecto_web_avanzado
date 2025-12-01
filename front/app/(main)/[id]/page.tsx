import getRuta from "@/actions/rutas/getOne";
import { redirect } from "next/navigation";
import ComprarBoletos from "./_components/ComprarBoletos";


export default async function RedirectPage({ params: { id } }: { params: { id: string } }) {
    const ruta = await getRuta(+id);
    if (!+id || !ruta)
        return redirect("/");
    return (
        <ComprarBoletos ruta={ruta} />
    );
}