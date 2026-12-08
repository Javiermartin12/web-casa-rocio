/**
 * CASA ROCÍO — CONFIGURACIÓN LEGAL
 *
 * Datos del titular y del alojamiento.
 * No aprobar las páginas hasta validar la información legal.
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
  // Mantener en borrador hasta completar las verificaciones.
  status: "draft",

  // Manuel ha indicado "Casa Rocío Nerja CB".
  // Pendiente de confirmar si la comunidad de bienes
  // está constituida y es la titular de la actividad.
  ownerName: "",

  // Pendiente de confirmar el NIF correcto del titular.
  identificationNumber: "",

  // Dirección de contacto facilitada por Manuel.
  businessAddress: "C/ Sorolla, 5, 29780 Nerja (Málaga), España",

  // Correo público de contacto.
  contactEmail: "info@casarociodenerja.com",

  // Correo para ejercer derechos de protección de datos.
  privacyEmail: "info@casarociodenerja.com",

  // Datos registrales, si corresponden.
  businessRegistration: "",

  // Registro turístico del alojamiento.
  touristRegistration: "VUT/MA/03996",

  // Verificaciones pendientes.
  processingVendorsReviewed: false,
  retentionReviewed: false,
  cookieAuditCompleted: false,
  finalLegalReviewCompleted: false,
};

/**
 * Solo habilitar las páginas legales cuando todos
 * los datos y textos estén revisados y aprobados.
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
