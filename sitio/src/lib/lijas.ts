/**
 * Datos de «¿Qué lija necesito?» (24/12/2026). Las franjas de grano son las de las fuentes de abajo; el orden de pasadas
 * es la aplicación de esas franjas a cada trabajo.
 */
export interface Trabajo {
  id: string;
  nombre: string;
  granos: string[];
  /** Qué se consigue en cada pasada (una por grano). */
  para: string[];
  consejo: string;
}

export const TRABAJOS: Trabajo[] = [
  { id: "madera", nombre: "Madera sin pintar", granos: ["80", "120", "180"], para: ["Quitar marcas", "Alisar", "Dejarla lista para pintar o barnizar"], consejo: "Lija siempre en la dirección de la veta. Si vas atravesado, los arañazos se ven al barnizar." },
  { id: "barniz", nombre: "Quitar pintura o barniz", granos: ["40 a 60", "80", "120"], para: ["Arrancar la capa vieja", "Borrar las rayas del grano grueso", "Dejarla lista para la pintura nueva"], consejo: "Si se embota enseguida, cambia la hoja: gastada solo calienta la pintura. En casas antiguas la pintura puede llevar plomo; en ese caso no la lijes en seco." },
  { id: "masilla", nombre: "Masilla en la pared", granos: ["100 a 120", "150 a 180"], para: ["Rebajar el pegote", "Dejar el borde invisible"], consejo: "Espera a que la masilla esté seca del todo y pasa la mano: lo que notes al tacto se verá con la pintura." },
  { id: "pladur", nombre: "Juntas de pladur", granos: ["100", "150"], para: ["Igualar la junta", "Acabado antes de pintar"], consejo: "Lija solo la pasta. Si llegas al cartón, se levanta pelusa y se nota después." },
  { id: "gotele", nombre: "Bajar gotelé", granos: ["40 a 60", "80", "120 a 150"], para: ["Tirar los picos", "Igualar", "Lijar la capa de alisado"], consejo: "La lija solo quita los picos. Para dejar la pared lisa hay que dar después una capa de masilla. Levanta muchísimo polvo: mascarilla y aspirador." },
  { id: "oxido", nombre: "Metal con óxido", granos: ["80", "120", "180 a 240"], para: ["Arrancar el óxido", "Alisar", "Dejarlo listo para la imprimación"], consejo: "Usa lija para metal, limpia bien el polvo y pinta el mismo día para que no vuelva a oxidarse." },
  { id: "capas", nombre: "Entre capas de barniz", granos: ["320 o más"], para: ["Quitar pelos y motas sin comerse el barniz"], consejo: "Una pasada suave a mano basta. Quita el polvo con un paño que no suelte pelusa antes de la siguiente capa." },
];

export const GRANOS: [string, string, string][] = [
  ["40 a 50", "Muy grueso", "Quitar mucho material"],
  ["60 a 80", "Grueso", "Pintura vieja, barniz y óxido"],
  ["100 a 120", "Medio", "Quitar imperfecciones"],
  ["150 a 180", "Fino", "Preparar antes de pintar o barnizar"],
  ["240 a 400", "Muy fino", "Acabado y entre capas"],
];

export const FUENTES_LIJAS = [
  { nombre: "Eroski Consumer, tipos de grano", url: "https://www.consumer.es/bricolaje/trabajos-con-lija-cuando-son-necesarios.html" },
  { nombre: "Obramat, guía de lijas", url: "https://www.obramat.es/asesoramiento-profesional/obrapedia/guia-de-lijas-tipos-usos-y-como-elegir-mas-adecuada-para-tu-proyecto.html" },
  { nombre: "CROP, tamaños de grano", url: "https://www.nonpaints.com/es/nonpaint/papel-de-lija/grano-del-papel-de-lija" },
];
