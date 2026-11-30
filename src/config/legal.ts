/**
 * CASA ROCÍO — DATOS LEGALES PARA REVISAR CON EL TITULAR.
 * No cambies `status` a approved sin verificar TODOS los datos y textos.
 * Estos datos son información pública en las páginas legales una vez aprobadas.
 */
export type LegalStatus = "draft" | "approved";

export const legalConfig: {
  status: LegalStatus;
  ownerName: string;
  identificationNumber: string;
  businessAddress: string;
  contactEmail: string;
  privacyEmail: string;
  businessRegistration: string;
  touristRegistration: string;
  processingVendorsReviewed: boolean;
  retentionReviewed: boolean;
  cookieAuditCompleted: boolean;
  finalLegalReviewCompleted: boolean;
} = {
  status: "draft",
  ownerName: "",
  identificationNumber: "",
  businessAddress: "",
  contactEmail: "",
  privacyEmail: "",
  businessRegistration: "", // Si el titular no está inscrito en registro mercantil, dejar vacío.
  touristRegistration: "", // Incorporar si resulta exigible en la web.
  processingVendorsReviewed: false,
  retentionReviewed: false,
  cookieAuditCompleted: false,
  finalLegalReviewCompleted: false,
};

/**
 * Protección contra publicación accidental: faltando cualquier verificación,
 * las páginas legales se muestran solo en desarrollo local.
 */
export const legalPagesReady = Boolean(
  legalConfig.status === "approved" &&
    legalConfig.ownerName.trim() &&
    legalConfig.identificationNumber.trim() &&
    legalConfig.businessAddress.trim() &&
    legalConfig.contactEmail.trim() &&
    legalConfig.privacyEmail.trim() &&
    legalConfig.processingVendorsReviewed &&
    legalConfig.retentionReviewed &&
    legalConfig.cookieAuditCompleted &&
    legalConfig.finalLegalReviewCompleted,
);
