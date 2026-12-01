export const BRAND_NAME = "Editiv";
export const AGENCY_NAME = "Editiv Agency";

export const WHATSAPP_NUMBER = "917085419358";
export const PHONE_DISPLAY = "+91 70854 19358";
export const EMAIL = "editivagency@gmail.com";
export const ADDRESS = "Ramnagar 08, Agartala (W) Tripura - 799002";

export const SOCIAL_LINKS = {
  whatsapp: "https://wa.me/917085419358",
  instagram: "https://www.instagram.com/editiv_agency?knvt=MXBkcG04am84Zm40bg==",
  facebook: "https://www.facebook.com/share/1AL1v5bPjp/",
  youtube: "https://youtube.com/@editiv?si=SFHUwJ37QLHbf_R6",
  twitter: "https://x.com/Editivagency",
  gmb: "https://share.google/2Ja5PC2FecRGAWH8p",
};

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
