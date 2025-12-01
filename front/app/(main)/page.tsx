import SelectRuta from "./_components/SelectRuta";
import getRutas from "@/actions/rutas/get";
import getCiudades from "@/actions/ciudades/get";

export default async function Inicio() {
    const rutas = await getRutas();
    const ciudades = await getCiudades();

    return (
        <div className="flex flex-col justify-center items-center w-full h-full gap-10">
            <h1 className="font-bold">Selecciona una ruta</h1>
            <SelectRuta rutas={rutas} ciudades={ciudades} />
        </div>
    );
}