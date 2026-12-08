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
  // Estado de aprobación de las páginas legales.
  status: "draft",

  // Razón social facilitada por el titular.
  ownerName: "Casa Rocío Nerja CB",

  // Identificación fiscal facilitada por el titular.
  // Pendiente de validación documental.
  identificationNumber: "ES033384479W",

  // Dirección de contacto del alojamiento.
  businessAddress: "C/ Sorolla, 5, 29780 Nerja (Málaga), España",

  // Correo público de contacto.
  contactEmail: "info@casarociodenerja.com",

  // Correo para ejercer derechos de protección de datos.
  privacyEmail: "info@casarociodenerja.com",

  // Datos registrales adicionales, si corresponden.
  businessRegistration: "",

  // Registro turístico del alojamiento.
  touristRegistration: "VUT/MA/03996",

  // Verificaciones legales pendientes.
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

/**
 * Aprobacion independiente de la politica de privacidad.
 */
export const privacyPolicyApproved: boolean = false;

/**
 * Habilitacion del formulario de consultas.
 * No depende de la auditoria de cookies.
 */
export const privacyPolicyReady = Boolean(
  privacyPolicyApproved &&
  legalConfig.ownerName.trim() &&
  legalConfig.identificationNumber.trim() &&
  legalConfig.businessAddress.trim() &&
  legalConfig.contactEmail.trim() &&
  legalConfig.privacyEmail.trim() &&
  legalConfig.processingVendorsReviewed &&
  legalConfig.retentionReviewed
);
