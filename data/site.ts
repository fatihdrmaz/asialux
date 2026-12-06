/** Site geneli sabitler: menü, iletişim, rakamlar, referans logoları. */

/** messages: nav.<key> */
export const NAV = [
  { href: "/products", key: "products" },
  { href: "/applications", key: "applications" },
  { href: "/about", key: "about" },
  { href: "/blog", key: "blog" },
  { href: "/contact", key: "contact" },
] as const;

export const CONTACT = {
  phone: "+90 212 244 06 05",
  phoneHref: "tel:+902122440605",
  mobile: "+90 533 781 65 05",
  mobileHref: "tel:+905337816505",
  whatsappNumber: "905337816505",
  email: "bilgi@asialux.com.tr",
} as const;

/**
 * Yapısal veri (Organization) için adres: iletişim sayfası ve footer'daki adresle birebir aynı olmalı
 * (messages: contact.addressValue). NAP tutarlılığı: docs/seo/action-plan.md.
 */
export const POSTAL_ADDRESS = {
  streetAddress: "Bereketzade Mahallesi Okçumusa Cd. Yücel İş Merkezi No:13, Karaköy",
  addressLocality: "Beyoğlu",
  addressRegion: "İstanbul",
  postalCode: "34421",
  addressCountry: "TR",
} as const;

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${CONTACT.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const SOCIAL = [
  { href: "https://instagram.com/asialux", label: "Instagram" },
  { href: "https://facebook.com/asialux", label: "Facebook" },
  { href: "https://linkedin.com/company/asialux", label: "LinkedIn" },
] as const;

/**
 * Sahibin onayladığı rakamlar (PRODUCT.md › Evidence). messages: stats.<key>.
 * `context`: rakamın altındaki bağlam satırı — yalnız sitede zaten yazan bilgiye dayanır
 * (messages: home.statContext.<key>). Kaynaklar docs/design/phase-1/README.md'de.
 */
export const STATS = [
  { key: "countries", value: 50, context: false },
  { key: "projects", value: 1000, context: true },
  { key: "years", value: 20, context: true },
  { key: "products", value: 500, context: true },
] as const;

/**
 * Referans logoları: zemin temizlenmiş, kırpılmış; tek renk (mono) + renkli sürüm
 * (public/images/references/norm/<slug>-{mono,color}.webp).
 * w/h: mürekkep yoğunluğu ve en-boy oranına göre optik olarak eşitlenmiş görüntüleme boyutu (px).
 */
export const REFERENCE_LOGOS = [
  { slug: "avec", name: "Avec", w: 101, h: 38 },
  { slug: "bambi", name: "Bambi", w: 100, h: 56 },
  { slug: "bluemint", name: "Bluemint", w: 168, h: 18 },
  { slug: "chamada", name: "Chamada Hotels", w: 159, h: 56 },
  { slug: "giovanni-gentile", name: "Giovanni Gentile", w: 93, h: 56 },
  { slug: "gratis", name: "Gratis", w: 63, h: 35 },
  { slug: "kronotrop", name: "Kronotrop", w: 81, h: 56 },
] as const;
