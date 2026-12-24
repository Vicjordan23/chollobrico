import { urlAmazonBusiness } from "@/lib/amazon";
import { atributosSalida } from "@/lib/salida";

/** Cuenta de Amazon para autónomos y empresas. Sin importes ni regalos: Amazon Afiliados no deja incentivar el registro. */
export function AvisoEmpresa() {
  return (
    <aside
      aria-label="Publicidad: Amazon Business"
      className="flex w-full ancho-texto flex-wrap items-center justify-between gap-x-5 gap-y-3 rounded-2xl border-2 border-borde bg-superficie p-4 sm:p-5"
    >
      <div className="min-w-0 flex-1 basis-72">
        <p className="text-xs font-semibold text-texto-suave">Publicidad</p>
        <h2 className="text-lg font-bold">¿Eres autónomo o empresa?</h2>
        <p className="mt-1">Amazon Business es la cuenta gratuita de Amazon para las compras de tu negocio.</p>
        <p className="mt-1 text-sm text-texto-suave">Enlace de afiliado: si creas la cuenta, podemos recibir una comisión.</p>
      </div>
      <a
        href={urlAmazonBusiness}
        rel="sponsored nofollow noopener"
        target="_blank"
        {...atributosSalida("amazon-business", "Amazon Business", "amazon")}
        className="rounded-full border-2 border-borde bg-tarjeta px-5 py-2.5 text-center font-bold hover:border-verde-boton max-sm:w-full"
      >
        Ver Amazon Business
      </a>
    </aside>
  );
}
