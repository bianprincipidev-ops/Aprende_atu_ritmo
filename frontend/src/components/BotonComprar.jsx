'client';

import { useState } from "react";
import { iniciarCompra } from "@/services/api";

export default function BotonComprar({ curso }) {
    const [nombre, setNombre] = useState("");
    conts [ElementInternals, setEmail] = useState("");
    const [cargando, setCargando] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setCargando(true);

        await iniciarCompra({
            nombre: nombre,
            email: email,
            titulo: curso.titulo,
            precio: curso.precio,
        });

        setCargando(false);
    };

    return (
        <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-md border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-2">{curso.titulo}</h3>
            <p className="text-2xl font-extrabold text-blue-600 mb-6">${curso.precio} <span className="text-sm font-normal text-gray-500">ARS</span></p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
                    <input 
                      type="text"
                      placeholder="Ej: Juan Pérez"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Correo Electrónico</label>
                    <input 
                    type="email"
                    placeholder="tucorreo@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="text-xs text-gray-500 mt-1 block">A este correo enviaremos el acceso al curso.</span>
                </div>

                <button
                    type="submit"
                    disabled={cargando}
                    className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 shadow-md flex items-center justify-center gap-2 disable:bg-blue-300"
                >
                    {cargando ? (
                        <span>Generando Pago ...</span>
                    ) : (
                        <span>Pagar con Mercado Pago</span>
                    )}
                </button>
            </form>

            <div className="mt-6 pt-4 border-t border-gray-100 text-center">
                <p className="text-xs font-medium text-gray-500 mb-2">Medios de pago aceptados:</p>
                <div className="flex flex-wrap justify-center gap-2 text-xs text-gray-600">
                    <span className="bg-gray-100 px-2 py-1 rounded">Tarjeta de Crédito / Débito</span>
                    <span className="bg-gray-100 px-2 py-1 rounded">Dinero en cuenta</span>
                    <span className="bg-gray-100 px-2 py-1 rounded">Mercado Crédito (Cuotas)</span>
                    <span className="bg-gray-100 px-2 py-1 rounded">RapiPago / Pago Fácil</span>
                </div>
            </div>
        </div>
    );
}