'use client';
import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { cursos, combosTematicos, superPackEmprendedor } from '../../cursosData';

export default function CheckoutPage() {
  const params = useParams();
  const id = params?.id as string;

  // Buscar el curso, combo o super pack correspondiente
  let item: any = cursos.find((c) => c.id === id) || combosTematicos.find((c) => c.id === id);
  if (id === "super-pack-emprendedor") {
    item = superPackEmprendedor;
  }

  // Estados para el formulario
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  if (!item) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-4">
        <h1 className="text-2xl font-bold text-slate-800 mb-4">Ítem no encontrado</h1>
        <Link href="/" className="btn-primary">Volver al Inicio</Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setCargando(true);

    try {
      // Llamamos al endpoint de Django que crea la preferencia en Mercado Pago
      const response = await fetch('http://localhost:8000/api/crear-preferencia/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombre_cliente: nombre,
          email_cliente: email,
          telefono: telefono,
          curso_id: item.id,
          curso_titulo: item.titulo,
          curso_precio: item.precio,
        }),
      });

      const data = await response.json();

      if (response.ok && data.init_point) {
        // Redirigir al usuario a la pasarela de pago de Mercado Pago
        window.location.href = data.init_point;
      } else {
        setError(data.error || 'Hubo un error al generar el pago. Intentá de nuevo.');
        setCargando(false);
      }
    } catch (err) {
      setError('No se pudo conectar con el servidor de pago. Verificá que Django esté encendido.');
      setCargando(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* HEADER */}
      <header className="header-container">
        <div className="header-content">
          <Link href="/" className="header-logo">Aprende a tu ritmo</Link>
          <Link href="/" className="btn-outline text-sm py-2 px-4">← Volver</Link>
        </div>
      </header>

      {/* CONTENIDO DE CHECKOUT */}
      <main className="max-w-3xl mx-auto px-4 py-12 flex-1 w-full">
        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-slate-200">
          
          <h1 className="text-2xl md:text-3xl font-black text-[#1E3A8A] mb-2">Finalizar Inscripción</h1>
          <p className="text-slate-600 mb-8">Estás a un paso de acceder a tu formación.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* INFORMACIÓN DEL CURSO Y MEDIOS DE PAGO */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-[#1E3A8A] text-lg mb-2">{item.titulo}</h3>
                <p className="text-3xl font-black text-[#1E3A8A] mb-4">${item.precio} <span className="text-sm font-normal text-slate-500">ARS</span></p>
                
                <div className="border-t border-slate-200 pt-4 mt-4">
                  <p className="text-xs font-bold text-slate-600 uppercase mb-2">Medios de pago aceptados:</p>
                  <ul className="text-xs text-slate-600 space-y-1.5 list-disc list-inside">
                    <li>Tarjetas de crédito y débito</li>
                    <li>Dinero en cuenta de Mercado Pago</li>
                    <li>Mercado Crédito (en cuotas)</li>
                    <li>Efectivo (RapiPago / Pago Fácil)</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 text-xs text-slate-500 bg-blue-50 p-3 rounded-xl border border-blue-100">
                🔒 Pago 100% seguro procesado a través de Mercado Pago.
              </div>
            </div>

            {/* FORMULARIO DE REGISTRO */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="font-bold text-[#1E293B] text-lg mb-2">Tus Datos</h3>
              
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Nombre y Apellido</label>
                <input 
                  type="text" 
                  required
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Ej: Juan Pérez"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#1E3A8A]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Correo Electrónico</label>
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="correo@ejemplo.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#1E3A8A]"
                />
                <span className="text-[11px] text-slate-400 mt-1 block">A este correo te enviaremos el acceso.</span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">WhatsApp / Teléfono</label>
                <input 
                  type="text" 
                  required
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                  placeholder="Ej: 3584123456"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#1E3A8A]"
                />
              </div>

              {error && <p className="text-red-500 text-sm">{error}</p>}

              <button 
                type="submit" 
                disabled={cargando}
                className="w-full btn-primary py-3 mt-4 flex items-center justify-center gap-2 bg-[#009EE3] hover:bg-[#0082BD] text-white font-bold rounded-xl transition shadow-md disabled:opacity-50"
              >
                {cargando ? 'Generando pasarela...' : 'Pagar con Mercado Pago'}
              </button>
            </form>

          </div>

        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-white py-6 text-center text-sm text-slate-400">
        <p>© 2026 Aprende a tu ritmo. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}