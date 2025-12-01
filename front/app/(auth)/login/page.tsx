'use client';

import login from "@/actions/auth/login";
import { Button, Input, Spinner } from "@nextui-org/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Login() {
    const [submitting, setSubmitting] = useState(false);
    const [errorCode, setErrorCode] = useState(0);
    const router = useRouter();
    const handleLogin = async (e: any) => {
        setSubmitting(true);
        e.preventDefault();
        const formData = new FormData(e.target);
        const authData = {
            email: formData.get("email") as string,
            password: formData.get("password") as string
        };
        const statusCode = await login(authData)
            .finally(() => setSubmitting(false));

        if (statusCode === 500)
            alert("Ocurrió un error");
        else if (statusCode === 201)
            router.push("/");
        setErrorCode(statusCode);
    };
    return (
        <>
            <form className="bg-white px-10 py-2 mb-8 rounded-xl w-80" onSubmit={handleLogin}>
                <p className="text-2xl my-4">Iniciar sesión <span></span></p>
                <div className="flex flex-col gap-2 my-4">
                    <Input isInvalid={errorCode == 404} name="email" label="Email" type="email"
                        isRequired={true} size="sm" />
                    <Input isInvalid={errorCode == 401 || errorCode == 404} name="password"
                        label="Contraseña" type="password" isRequired={true} size="sm" />
                </div>
                <Button color="success" type="submit" className="w-full my-2" disabled={submitting}>
                    {submitting ? (
                        <Spinner size="md" />
                    ) :
                        "Iniciar sesión"
                    }
                </Button>
            </form>
            <p className="text-sm">
                ¿No tienes una cuenta? { }
                <Link href="/signup" className="text-[#D07D39] underline">Regístrate</Link>
            </p>
        </>
    );
}