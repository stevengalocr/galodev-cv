/**
 * Central site constants. Email + socials are real; the CV file is still an
 * ASSET (add public/cv.pdf). See ASSETS-TODO.md.
 */
export const CONTACT = {
  email: "stevengalocr@gmail.com",
  linkedin: "https://www.linkedin.com/in/steven-tercero-galo-94a6621bb",
  instagram: "https://instagram.com/galodevcr",
  instagramHandle: "@galodevcr",
  tiktok: "https://www.tiktok.com/@galodev",
  tiktokHandle: "@galodev",
  cv: "/cv.pdf", // ASSET: add public/cv.pdf
  /** GaloDev's WhatsApp Business (the same line every project uses). */
  whatsapp: "50672874779",
  whatsappDisplay: "+506 7287 4779",
};

export const PERSON = {
  firstName: "Steven",
  brand: "GaloDev",
  /** Portrait file under /public (4:5, face in the upper square). */
  portrait: "/steven.jpg",
  hasPortrait: true,
};

/** wa.me link with a first message already written: a friendly default, or the one given. */
export function whatsappLink(locale: "es" | "en", message?: string): string {
  const text =
    message ??
    (locale === "es"
      ? "Hola Steven, vi tu portafolio y me gustaría hablar de un proyecto."
      : "Hi Steven, I saw your portfolio and would like to talk about a project.");
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
}
