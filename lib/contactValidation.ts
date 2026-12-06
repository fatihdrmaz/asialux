/**
 * İletişim formu doğrulaması — istemci (alan içi mesajlar) ve /api/contact aynı kuralı kullanır.
 * Dönen değerler messages/*.json › contact.errors anahtarlarıdır.
 */
export type ContactField = "name" | "email" | "phone" | "message";
export type ContactData = Record<ContactField, string>;
export type ContactErrorKey = "nameRequired" | "emailRequired" | "emailInvalid" | "phoneInvalid" | "messageRequired" | "messageShort" | "tooLong";

export const CONTACT_LIMITS: Record<ContactField, number> = { name: 120, email: 200, phone: 40, message: 5000 };
export const MESSAGE_MIN = 10;

const EMAIL_RE = /^[^\s@<>()[\],;:"]+@[^\s@<>()[\],;:"]+\.[^\s@<>()[\],;:".]{2,}$/;
const PHONE_RE = /^\+?[\d\s().-]{7,}$/;

export function validateContactField(field: ContactField, raw: string | undefined): ContactErrorKey | undefined {
  const v = (raw ?? "").trim();
  if (v.length > CONTACT_LIMITS[field]) return "tooLong";
  switch (field) {
    case "name":
      return v ? undefined : "nameRequired";
    case "email":
      if (!v) return "emailRequired";
      return EMAIL_RE.test(v) ? undefined : "emailInvalid";
    case "phone":
      return !v || PHONE_RE.test(v) ? undefined : "phoneInvalid";
    case "message":
      if (!v) return "messageRequired";
      return v.length < MESSAGE_MIN ? "messageShort" : undefined;
  }
}

export function validateContact(data: Partial<ContactData>): Partial<Record<ContactField, ContactErrorKey>> {
  const out: Partial<Record<ContactField, ContactErrorKey>> = {};
  for (const f of ["name", "email", "phone", "message"] as ContactField[]) {
    const e = validateContactField(f, data[f]);
    if (e) out[f] = e;
  }
  return out;
}
