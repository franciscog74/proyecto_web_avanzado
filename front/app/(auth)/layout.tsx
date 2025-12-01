import Image from "next/image";
import { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
    return (
        <div className="bg-[#F7E9DE] w-screen h-screen overflow-hidden grid">
            <div className="place-self-center place-items-center text-center">
                <div className="flex flex-col items-center bottom-10 relative">
                    <Image
                        src="/Chihuahuenios_logo.png"
                        alt="Logo de la empresa"
                        width={150}
                        height={0}
                        draggable={false}
                        priority
                    />
                </div>
                {children}
            </div>
        </div>
    );
}