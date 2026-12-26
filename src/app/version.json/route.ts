// La versión publicada, para que la app guardada en el inicio sepa si hay una nueva (ActualizarApp).
export const dynamic = "force-static";

export function GET() {
  return Response.json({ v: process.env.NEXT_PUBLIC_VERSION });
}
