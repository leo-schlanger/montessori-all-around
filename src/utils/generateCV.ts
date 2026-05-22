import type { TFunction } from "i18next";

type RGB = [number, number, number];

const CORAL: RGB = [224, 122, 95];
const DARK: RGB = [55, 55, 55];
const GRAY: RGB = [120, 120, 120];
const PW = 210;
const PH = 297;
const MARGIN = 18;
const W = PW - 2 * MARGIN;
const BOTTOM = PH - MARGIN;

function strip(html: string): string {
  return html.replace(/<[^>]*>/g, "");
}

function formatDate(lang: string): string {
  const now = new Date();
  const localeMap: Record<string, string> = {
    pt: "pt-PT",
    en: "en-GB",
    es: "es-ES",
    fr: "fr-FR",
    it: "it-IT",
    zh: "en-GB",
  };
  return now.toLocaleDateString(localeMap[lang] || "pt-PT", {
    month: "long",
    year: "numeric",
  });
}

async function loadCroppedPhoto(
  url: string,
  targetRatio = 4 / 5,
): Promise<string | null> {
  try {
    const img = new Image();
    img.crossOrigin = "anonymous";
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = reject;
      img.src = url;
    });

    const { naturalWidth: sw, naturalHeight: sh } = img;
    let cropW = sw;
    let cropH = sw / targetRatio;
    if (cropH > sh) {
      cropH = sh;
      cropW = sh * targetRatio;
    }
    const cropX = (sw - cropW) / 2;

    const canvas = document.createElement("canvas");
    canvas.width = 400;
    canvas.height = 500;
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(img, cropX, 0, cropW, cropH, 0, 0, 400, 500);
    return canvas.toDataURL("image/jpeg", 0.85);
  } catch {
    return null;
  }
}

interface Position {
  role: string;
  company: string;
  location: string;
  period: string;
  tasks: string[];
}

export async function generateCV(t: TFunction, lang: string) {
  const { default: jsPDF } = await import("jspdf");

  const o = lang === "zh" ? { lng: "en" } : {};
  const doc = new jsPDF("p", "mm", "a4");
  let y = MARGIN;

  const checkPage = (need: number) => {
    if (y + need > BOTTOM) {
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
    lineH = 4,
  ) => {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, maxW) as string[];
    checkPage(lines.length * lineH + 1);
    for (const line of lines) {
      doc.text(line, x, y);
      y += lineH;
    }
  };

  const sectionTitle = (title: string) => {
    checkPage(12);
    y += 2;
    doc.setDrawColor(...CORAL);
    doc.setLineWidth(0.7);
    doc.line(MARGIN, y, MARGIN + 22, y);
    y += 5;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(...CORAL);
    doc.text(title.toUpperCase(), MARGIN, y);
    y += 6;
  };

  // ============================================================
  // PAGE 1 — Header, Profile, Strengths, Experience (start)
  // ============================================================

  const photo = await loadCroppedPhoto("/roberta_carreira_perfil.jpg");
  const photoW = 28;
  const photoH = 35;
  const textX = MARGIN + (photo ? photoW + 7 : 0);
  const textW = W - (photo ? photoW + 7 : 0);

  if (photo) {
    doc.addImage(photo, "JPEG", MARGIN, y, photoW, photoH);
  }

  // Name
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(...DARK);
  doc.text(t("educator.name", o), textX, y + 8);

  // Title
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...CORAL);
  const titleLines = doc.splitTextToSize(t("educator.title", o), textW) as string[];
  doc.text(titleLines, textX, y + 14);

  // Contact
  doc.setFontSize(8);
  doc.setTextColor(...GRAY);
  doc.text("carreira.roberta@yahoo.com  |  +351 928 379 802  |  " + t("common.location", o), textX, y + 21);
  doc.text("linkedin.com/in/robertacarreira  |  www.montessoriallaround.com", textX, y + 25);

  y += photoH + 4;

  // Header line
  doc.setDrawColor(...CORAL);
  doc.setLineWidth(0.7);
  doc.line(MARGIN, y, PW - MARGIN, y);
  y += 6;

  // === PROFESSIONAL PROFILE ===
  sectionTitle(t("educator.profile.title", o));
  const bios = [strip(t("educator.profile.bio1", o)), strip(t("educator.profile.bio2", o))];
  for (const bio of bios) {
    addWrapped(bio, MARGIN, W, 9, DARK, false, 3.8);
    y += 1;
  }
  y += 1;

  // === CORE STRENGTHS (2 columns) ===
  sectionTitle(t("educator.expertise.title", o));
  const skills = t("educator.expertise.items", { ...o, returnObjects: true }) as string[];
  const colW = (W - 6) / 2;
  const half = Math.ceil(skills.length / 2);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...DARK);

  const leftItems = skills.slice(0, half);
  const rightItems = skills.slice(half);

  let leftY = y;
  for (const skill of leftItems) {
    doc.setFillColor(...CORAL);
    doc.circle(MARGIN + 1.5, leftY - 0.8, 0.7, "F");
    const lines = doc.splitTextToSize(skill, colW - 6) as string[];
    doc.text(lines, MARGIN + 5, leftY);
    leftY += lines.length * 3.4 + 1.5;
  }

  let rightY = y;
  const rxCol = MARGIN + colW + 6;
  for (const skill of rightItems) {
    doc.setFillColor(...CORAL);
    doc.circle(rxCol, rightY - 0.8, 0.7, "F");
    const lines = doc.splitTextToSize(skill, colW - 6) as string[];
    doc.text(lines, rxCol + 3.5, rightY);
    rightY += lines.length * 3.4 + 1.5;
  }

  y = Math.max(leftY, rightY) + 1;

  // === PROFESSIONAL EXPERIENCE ===
  sectionTitle(t("educator.experience.title", o));
  const positions = t("educator.experience.positions", { ...o, returnObjects: true }) as Position[];

  for (const pos of positions) {
    checkPage(14);

    // Role
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...DARK);
    const roleLines = doc.splitTextToSize(pos.role, W) as string[];
    doc.text(roleLines, MARGIN, y);
    y += roleLines.length * 3.5;

    // Company | Location | Period
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...GRAY);
    const meta = [pos.company, pos.location, pos.period].filter(Boolean).join(" | ");
    doc.text(meta, MARGIN, y);
    y += 3.8;

    // Tasks
    if (pos.tasks.length > 0) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(...DARK);
      for (const task of pos.tasks) {
        checkPage(6);
        const taskLines = doc.splitTextToSize(task, W - 6) as string[];
        doc.setFillColor(...CORAL);
        doc.circle(MARGIN + 1.5, y - 0.8, 0.5, "F");
        doc.text(taskLines, MARGIN + 5, y);
        y += taskLines.length * 3.2 + 0.8;
      }
    }

    y += 2;
  }

  // === EDUCATION & TRAINING ===
  sectionTitle(t("educator.certifications.title", o));
  const certs = t("educator.certifications.items", { ...o, returnObjects: true }) as string[];
  for (const cert of certs) {
    checkPage(8);
    doc.setFillColor(...CORAL);
    doc.circle(MARGIN + 1.5, y - 0.8, 0.7, "F");
    addWrapped(cert, MARGIN + 5, W - 7, 8.5, DARK, false, 3.5);
    y += 0.8;
  }
  y += 1;

  // === LANGUAGES ===
  sectionTitle(t("educator.languages.title", o));
  const languages = t("educator.languages.items", { ...o, returnObjects: true }) as string[];
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(...DARK);
  const langLine = languages.join("   |   ");
  const langLines = doc.splitTextToSize(langLine, W) as string[];
  checkPage(langLines.length * 4 + 2);
  for (const line of langLines) {
    doc.text(line, MARGIN, y);
    y += 4;
  }
  y += 1;

  // === DIGITAL SKILLS ===
  sectionTitle(t("educator.digitalSkills.title", o));
  const dSkills = t("educator.digitalSkills.items", { ...o, returnObjects: true }) as string[];
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(...DARK);
  const dsLine = dSkills.join("   |   ");
  const dsLines = doc.splitTextToSize(dsLine, W) as string[];
  checkPage(dsLines.length * 4 + 2);
  for (const line of dsLines) {
    doc.text(line, MARGIN, y);
    y += 4;
  }

  // === FOOTER on all pages ===
  const totalPages = doc.getNumberOfPages();
  const date = formatDate(lang);
  const footerText = `${date}  |  Montessori All Around  |  www.montessoriallaround.com`;

  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    const fy = PH - MARGIN + 5;
    doc.setDrawColor(210, 210, 210);
    doc.setLineWidth(0.3);
    doc.line(MARGIN, fy - 5, PW - MARGIN, fy - 5);
    doc.setFont("helvetica", "italic");
    doc.setFontSize(7);
    doc.setTextColor(...GRAY);
    doc.text(footerText, PW / 2, fy, { align: "center" });
  }

  doc.save(`CV_Roberta_Carreira_${lang.toUpperCase()}.pdf`);
}
