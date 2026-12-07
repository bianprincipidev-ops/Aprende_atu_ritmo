'use client'
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { cursos } from "../cursosData";
import { json } from "stream/consumers";

export default function MisCursos() {
    // simulacion de cursos comprados por el usuario.
    const [misCursosComprados, setMisCursosComprados] = useState<any[]>([]);

    useEffect(() => {
        const guardados = localStorage.getItem('cursos_comprados');
        if (guardados) {
            setMisCursosComprados(JSON.parse(guardados));
        }
    }, []); // Se ejecuta solo una vez al montar el componente

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">

            {/* HEADER */}
            <header className="header-container">
                <div className="header-content">
                    <Link href="/" className="header-logo">
                        Aprende A Tu Ritmo
                    </Link>
                    <Link href="/" className="btn-outline text-sm py-2 px-4">
                        ← Volver al Catálogo
                    </Link>
                </div>
            </header>

            {/* CONTENIDO PRINCIPAL */}
            <main className="max-w-5xl mx-auto px-4 py-12 flex-1 w-full">
                <div className="mb-8 border-b pb-4">
                    <h1 className="text-3xl font-black text-[#1E3A8A]">Mis Cursos</h1>
                    <p className="text-slate-600 mt-1">Accede al contenido de los cursos que has comprado</p>
                </div>

                {misCursosComprados.length === 0 ? (
                    /* ESTADO VACIO CUANDO NO TIENE NINGUN CURSO COMPRADO */
                    <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w- mx-auto my-12">
                        <div className="text-5xl mb-4">📚</div>
                        <h3 className="text-2xl font-bold text-[#1E293B] mb-2">Aún no has comprado ningún curso</h3>
                        <p className="text-slate-600 mb-8">
                            Explorá nuestro catálogo, elegí tu formación y comenzá a aprender a tu ritmo.
                        </p>
                        <Link href="/" className="btn-primary text-base py-3 px-8 shadow-md">
                            Ir al Catálogo
                        </Link>
                    </div>
                ) : (
                    /* LISTADO DE CURSOS COMPRADOS */
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {misCursosComprados.map((curso) => (
                            <div key={curso.id} className="course-card">
                                <div className="course-card-img-placeholder flex items-center justify-center text-slate-400 font-semibold bg-slate-100 p-4 text-center">
                                    [curso.titulo]
                                </div>
                                <div className="course-card-content">
                                    <span className="course-badge">Adquirido</span>
                                    <h3 className="course-title text-lg">{curso.titulo}</h3>
                                    <div className="course-footer mt-auto pt-4">
                                        <Link href={`/curso/${curso.id}`} className="btn-primary text-sm py-2 px-4 w-full text-center">
                                            Acceder al Curso
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            {/* FOOTER */}
            <footer className="bg-slate-900 text-white py-6 text-center text-sm text-slate-400">
                <p>&copy; 2023 Aprende A Tu Ritmo. Todos los derechos reservados.</p>
            </footer>
        </div>
    )
}