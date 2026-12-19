import { fontVariables } from "@/lib/fonts";
import NotFound from "./[locale]/not-found";

/** Unknown addresses outside /es and /en: no language layout wraps them. */
export default function RootNotFound() {
  return (
    <html lang="es" className={fontVariables}>
      <body className="bg-bg font-sans text-text antialiased">
        <NotFound />
      </body>
    </html>
  );
}
