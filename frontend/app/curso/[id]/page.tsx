import { cursos, combosTematicos, superPackEmprendedor } from '../../cursosData';
import Link from 'next/link';

interface Props {
  params: {
    id: string;
  };
}

export default async function DetalleCurso({ params }: Props) {
  const { id } = await params;

  // Buscar si es un curso individual, un combo temático o el super pack
  let item: any = cursos.find((c) => c.id === id) || combosTematicos.find((c) => c.id === id);
  
  if (id === "super-pack-emprendedor") {
    item = superPackEmprendedor;
  }

  if (!item) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-4">
        <h1 className="text-2xl font-bold text-slate-800 mb-4">Curso o pack no encontrado</h1>
        <Link href="/" className="btn-primary">Volver al Inicio</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* HEADER */}
      <header className="header-container">
        <div className="header-content">
          <Link href="/" className="header-logo">
            Aprende a tu ritmo
          </Link>
          <Link href="/" className="btn-outline text-sm py-2 px-4">
            ← Volver al catálogo
          </Link>
        </div>
      </header>

      {/* CONTENIDO DEL DETALLE */}
      <main className="max-w-4xl mx-auto px-4 py-12 flex-1 w-full">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200">
          
          <span className="bg-blue-50 text-[#1E3A8A] text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider mb-4 inline-block">
            {item.badge || "Formación Digital"}
          </span>

          <h1 className="text-3xl md:text-4xl font-black text-[#1E293B] mb-4">
            {item.titulo}
          </h1>

          <p className="text-slate-600 text-lg mb-8 leading-relaxed">
            {item.descripcion || "Accede a este programa completo diseñado para potenciar tus habilidades al máximo nivel y estudiar a tu propio ritmo."}
          </p>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-6 mb-8">
            <div>
              <span className="text-sm text-slate-500 block">Precio final</span>
              <span className="text-3xl font-extrabold text-[#1E3A8A]">
                {item.precio === 0 ? "GRATIS" : `$${item.precio} ARS`}
              </span>
            </div>
            
            <a href={item.linkCheckout} className="btn-primary text-base py-3 px-8 shadow-md">
              Comprar Curso
            </a>
          </div>

          <div className="border-t pt-6 text-sm text-slate-500">
            <p>🔒 Pago 100% seguro mediante transferencia bancaria. Acceso inmediato al confirmar el comprobante.</p>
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