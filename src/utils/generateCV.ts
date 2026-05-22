import type { TFunction } from "i18next";

type RGB = [number, number, number];

const CORAL: RGB = [224, 122, 95];
const DARK: RGB = [55, 55, 55];
const GRAY: RGB = [120, 120, 120];
const LIGHT_BG: RGB = [250, 245, 240];

const PW = 210;
const MARGIN = 20;
const W = PW - 2 * MARGIN;

function strip(html: string): string {
  return html.replace(/<[^>]*>/g, "");
}

async function loadImageAsBase64(url: string): Promise<string | null> {
  try {
    const res = await fetch(url);
    const blob = await res.blob();
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export async function generateCV(t: TFunction, lang: string) {
  const { default: jsPDF } = await import("jspdf");

  // Helvetica doesn't support CJK — fall back to English for Chinese
  const o = lang === "zh" ? { lng: "en" } : {};

  const doc = new jsPDF("p", "mm", "a4");
  let y = MARGIN;

  const checkPage = (need: number) => {
    if (y + need > 297 - MARGIN) {
      doc.addPage();
      y = MARGIN;
    }
  };

  const addWrapped = (
    text: string,
    x: number,
    maxW: number,
    size: number,
    color: RGB,
    bold = false,
    lineH = 4.2,
  ) => {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, maxW) as string[];
    checkPage(lines.length * lineH + 2);
    for (const line of lines) {
      doc.text(line, x, y);
      y += lineH;
    }
  };

  const sectionTitle = (title: string) => {
    checkPage(14);
    y += 3;
    doc.setDrawColor(...CORAL);
    doc.setLineWidth(0.8);
    doc.line(MARGIN, y, MARGIN + 25, y);
    y += 6;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(...CORAL);
    doc.text(title.toUpperCase(), MARGIN, y);
    y += 7;
  };

  // === PHOTO ===
  const photo = await loadImageAsBase64("/roberta_carreira_perfil.jpg");
  const photoW = 30;
  const photoH = 38;
  const textX = MARGIN + (photo ? photoW + 8 : 0);
  const textW = W - (photo ? photoW + 8 : 0);

  if (photo) {
    // Rounded clip effect: draw photo with slight rounding
    doc.addImage(photo, "JPEG", MARGIN, y, photoW, photoH);
  }

  // === NAME ===
  doc.setFont("helvetica", "bold");
  doc.setFontSize(24);
  doc.setTextColor(...DARK);
  doc.text(t("educator.name", o), textX, y + 9);

  // === TITLE ===
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(...CORAL);
  const titleLines = doc.splitTextToSize(t("educator.title", o), textW) as string[];
  doc.text(titleLines, textX, y + 16);

  // === CONTACT ===
  doc.setFontSize(8.5);
  doc.setTextColor(...GRAY);
  doc.text(
    "carreira.roberta@yahoo.com  \u2022  +351 928 379 802",
    textX,
    y + 24,
  );
  doc.text(t("common.location", o), textX, y + 28.5);

  y += photoH + 6;

  // === HEADER LINE ===
  doc.setDrawColor(...CORAL);
  doc.setLineWidth(0.8);
  doc.line(MARGIN, y, PW - MARGIN, y);
  y += 8;

  // === PROFESSIONAL PROFILE ===
  sectionTitle(t("educator.profile.title", o));
  const bios = [
    strip(t("educator.profile.bio1", o)),
    strip(t("educator.profile.bio2", o)),
    strip(t("educator.profile.bio3", o)),
  ];
  for (const bio of bios) {
    addWrapped(bio, MARGIN, W, 9.5, DARK, false, 4);
    y += 1.5;
  }
  y += 2;

  // === KEY HIGHLIGHTS BAR ===
  checkPage(18);
  const hlH = 14;
  doc.setFillColor(...LIGHT_BG);
  doc.roundedRect(MARGIN, y, W, hlH, 3, 3, "F");

  const hlData = [
    { value: "+20", label: t("educator.highlights.experience", o) },
    { value: "4", label: t("educator.highlights.countries", o) },
    { value: "AMS", label: t("educator.highlights.certification", o) },
    { value: "6", label: t("educator.highlights.languages", o) },
  ];
  const hlW = W / 4;

  for (let i = 0; i < hlData.length; i++) {
    const cx = MARGIN + hlW * i + hlW / 2;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(...CORAL);
    doc.text(hlData[i].value, cx, y + 6, { align: "center" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.5);
    doc.setTextColor(...GRAY);
    doc.text(hlData[i].label, cx, y + 10.5, { align: "center" });
  }
  y += hlH + 6;

  // === CERTIFICATIONS ===
  sectionTitle(t("educator.certifications.title", o));
  const certs = t("educator.certifications.items", {
    ...o,
    returnObjects: true,
  }) as string[];
  for (const cert of certs) {
    checkPage(10);
    doc.setFillColor(...CORAL);
    doc.circle(MARGIN + 2, y - 1, 0.8, "F");
    addWrapped(cert, MARGIN + 6, W - 8, 9, DARK, false, 3.8);
    y += 1;
  }
  y += 2;

  // === EXPERTISE (2 columns) ===
  sectionTitle(t("educator.expertise.title", o));
  const skills = t("educator.expertise.items", {
    ...o,
    returnObjects: true,
  }) as string[];
  const colW = W / 2 - 4;
  const half = Math.ceil(skills.length / 2);
  const startY = y;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);

  for (let i = 0; i < half; i++) {
    const rowY = startY + i * 5.5;
    // Left column
    doc.setFillColor(...CORAL);
    doc.circle(MARGIN + 2, rowY - 1, 0.8, "F");
    doc.setTextColor(...DARK);
    doc.text(
      (doc.splitTextToSize(skills[i], colW - 6) as string[]).join(" "),
      MARGIN + 6,
      rowY,
    );
    // Right column
    if (i + half < skills.length) {
      const rx = MARGIN + W / 2 + 2;
      doc.setFillColor(...CORAL);
      doc.circle(rx, rowY - 1, 0.8, "F");
      doc.text(
        (doc.splitTextToSize(skills[i + half], colW - 6) as string[]).join(" "),
        rx + 4,
        rowY,
      );
    }
  }
  y = startY + half * 5.5 + 4;

  // === INTERNATIONAL EXPERIENCE ===
  sectionTitle(t("educator.international.title", o));
  const countries = t("educator.international.countries", {
    ...o,
    returnObjects: true,
  }) as string[];
  addWrapped(countries.join("  \u2022  "), MARGIN, W, 10, DARK, true, 4.5);
  y += 1;
  addWrapped(t("educator.international.description", o), MARGIN, W, 9, GRAY);

  // === FOOTER ===
  const footerY = 297 - MARGIN + 5;
  doc.setDrawColor(210, 210, 210);
  doc.setLineWidth(0.3);
  doc.line(MARGIN, footerY - 5, PW - MARGIN, footerY - 5);
  doc.setFont("helvetica", "italic");
  doc.setFontSize(7);
  doc.setTextColor(...GRAY);
  doc.text(
    "Montessori All Around  \u2022  projeto-montessori.vercel.app",
    PW / 2,
    footerY,
    { align: "center" },
  );

  doc.save(`CV_Roberta_Carreira_${lang.toUpperCase()}.pdf`);
}
