/**
 * Central site constants. Email + socials are real; the CV file is still an
 * ASSET (add public/cv.pdf). See ASSETS-TODO.md.
 */
export const CONTACT = {
  email: "stevengalocr@gmail.com",
  linkedin: "https://www.linkedin.com/in/steven-tercero-galo-94a6621bb",
  instagram: "https://instagram.com/galodevcr",
  instagramHandle: "@galodevcr",
  /** Approx audience size — update as it grows. */
  instagramFollowers: "+6k",
  tiktok: "https://www.tiktok.com/@galodev",
  tiktokHandle: "@galodev",
  tiktokFollowers: "+35k",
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

/** wa.me link with a friendly first message already written. */
export function whatsappLink(locale: "es" | "en"): string {
  const text =
    locale === "es"
      ? "Hola Steven, vi tu portafolio y me gustaría hablar de un proyecto."
      : "Hi Steven, I saw your portfolio and would like to talk about a project.";
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
}
