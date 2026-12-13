import { jsPDF } from 'jspdf';
import { PORTFOLIO_DATA, SkillCategory } from '../data/portfolioData';

type SkillCategoryInput = {
  code?: string;
  tag?: string;
  title: string;
  skills: { name: string }[];
};

interface LoadedFonts {
  spaceGroteskBold: string;
  interRegular: string;
  interSemiBold: string;
  interItalic: string | null;
  jetbrainsRegular: string;
  jetbrainsSemiBold: string;
  jetbrainsBold: string;
}

let cachedFonts: LoadedFonts | null = null;

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary);
}

async function fetchFontBase64(path: string): Promise<string> {
  const res = await fetch(path);
  if (!res.ok) {
    throw new Error(`Failed to load font ${path}: ${res.status}`);
  }
  const buf = await res.arrayBuffer();
  return arrayBufferToBase64(buf);
}

async function loadWebsiteFonts(): Promise<LoadedFonts> {
  if (cachedFonts) return cachedFonts;

  const [
    spaceGroteskBold,
    interRegular,
    interSemiBold,
    jetbrainsRegular,
    jetbrainsSemiBold,
    jetbrainsBold,
    interItalic,
  ] = await Promise.all([
    fetchFontBase64('/fonts/SpaceGrotesk-normal-700.ttf'),
    fetchFontBase64('/fonts/Inter-normal-400.ttf'),
    fetchFontBase64('/fonts/Inter-normal-600.ttf'),
    fetchFontBase64('/fonts/JetBrainsMono-normal-400.ttf'),
    fetchFontBase64('/fonts/JetBrainsMono-normal-600.ttf'),
    fetchFontBase64('/fonts/JetBrainsMono-normal-700.ttf'),
    fetchFontBase64('/fonts/Inter-italic-400.ttf').catch(() => null),
  ]);

  cachedFonts = {
    spaceGroteskBold,
    interRegular,
    interSemiBold,
    interItalic,
    jetbrainsRegular,
    jetbrainsSemiBold,
    jetbrainsBold,
  };
  return cachedFonts;
}

function registerFontsOnDoc(doc: jsPDF, fonts: LoadedFonts): void {
  doc.addFileToVFS('SpaceGrotesk-Bold.ttf', fonts.spaceGroteskBold);
  doc.addFont('SpaceGrotesk-Bold.ttf', 'SpaceGrotesk', 'bold');

  doc.addFileToVFS('Inter-Regular.ttf', fonts.interRegular);
  doc.addFont('Inter-Regular.ttf', 'Inter', 'normal');

  doc.addFileToVFS('Inter-SemiBold.ttf', fonts.interSemiBold);
  doc.addFont('Inter-SemiBold.ttf', 'Inter', 'bold');

  if (fonts.interItalic) {
    doc.addFileToVFS('Inter-Italic.ttf', fonts.interItalic);
    doc.addFont('Inter-Italic.ttf', 'Inter', 'italic');
  } else {
    doc.addFont('Inter-Regular.ttf', 'Inter', 'italic');
  }

  doc.addFileToVFS('JetBrainsMono-Regular.ttf', fonts.jetbrainsRegular);
  doc.addFont('JetBrainsMono-Regular.ttf', 'JetBrainsMono', 'normal');

  doc.addFileToVFS('JetBrainsMono-SemiBold.ttf', fonts.jetbrainsSemiBold);
  doc.addFont('JetBrainsMono-SemiBold.ttf', 'JetBrainsMonoSemi', 'normal');

  doc.addFileToVFS('JetBrainsMono-Bold.ttf', fonts.jetbrainsBold);
  doc.addFont('JetBrainsMono-Bold.ttf', 'JetBrainsMono', 'bold');
}

function addWrappedText(
  doc: jsPDF,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const lines = doc.splitTextToSize(text, maxWidth) as string[];
  doc.text(lines, x, y);
  return y + lines.length * lineHeight;
}

function drawSectionRule(doc: jsPDF, title: string, x: number, y: number, width: number): number {
  doc.setFont('JetBrainsMono', 'bold');
  doc.setFontSize(8.7);
  doc.setTextColor(19, 121, 71);
  doc.text(title.toUpperCase(), x, y);

  doc.setDrawColor(213, 224, 218);
  doc.setLineWidth(0.32);
  doc.line(x, y + 1.4, x + width, y + 1.4);
  doc.setTextColor(30, 42, 36);
  return y + 5.1;
}

function drawLinkedInBadge(doc: jsPDF, x: number, y: number, size: number, url: string): void {
  doc.setFillColor(17, 23, 20);
  doc.roundedRect(x, y, size, size, 0.85, 0.85, 'F');
  doc.setFont('Inter', 'bold');
  doc.setFontSize(7.2);
  doc.setTextColor(255, 255, 255);
  doc.text('in', x + size / 2, y + size * 0.72, { align: 'center' });
  doc.link(x, y, size, size, { url });
}

function drawGitHubBadge(doc: jsPDF, x: number, y: number, size: number, url: string): void {
  const cx = x + size / 2;
  const cy = y + size / 2;
  const r = size / 2;

  doc.setFillColor(17, 23, 20);
  doc.circle(cx, cy, r, 'F');

  doc.setFillColor(255, 255, 255);
  doc.ellipse(cx, cy + 0.12, r * 0.54, r * 0.42, 'F');
  doc.triangle(
    cx - r * 0.44,
    cy - r * 0.2,
    cx - r * 0.4,
    cy - r * 0.56,
    cx - r * 0.12,
    cy - r * 0.32,
    'F'
  );
  doc.triangle(
    cx + r * 0.44,
    cy - r * 0.2,
    cx + r * 0.4,
    cy - r * 0.56,
    cx + r * 0.12,
    cy - r * 0.32,
    'F'
  );
  doc.roundedRect(cx - r * 0.28, cy + r * 0.36, r * 0.56, r * 0.48, 0.35, 0.35, 'F');

  doc.link(x, y, size, size, { url });
}

export async function downloadResumePdf(customCategories?: SkillCategory[]): Promise<void> {
  const doc = new jsPDF({ unit: 'mm', format: 'letter' });
  const fonts = await loadWebsiteFonts();
  registerFontsOnDoc(doc, fonts);

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 11.5;
  const contentWidth = pageWidth - margin * 2;
  let y = 14;

  const { identity, about, resume, research, internships, projects } = PORTFOLIO_DATA;
  const categories = (customCategories ?? PORTFOLIO_DATA.skillCategories) as unknown as SkillCategoryInput[];
  const technicalProjects = projects.filter(
    (p) => (p.domain as string) !== 'Event Volunteering'
  );

  // Header (matches .cv-header 1:1 — no photo, monochrome clickable PDF badges)
  doc.setFont('SpaceGrotesk', 'bold');
  doc.setFontSize(21);
  doc.setTextColor(8, 13, 10);
  doc.text(identity.name, margin, y);

  y += 4.8;
  doc.setFont('JetBrainsMonoSemi', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(19, 121, 71);
  y = addWrappedText(
    doc,
    `${identity.roleTitle} — ${identity.disciplines}`,
    margin,
    y,
    contentWidth,
    3.8
  );

  y += 1.4;
  doc.setFont('JetBrainsMono', 'normal');
  doc.setFontSize(8.1);
  doc.setTextColor(54, 69, 61);
  doc.text(`${identity.email} • ${identity.location}`, margin, y);

  y += 4.2;
  const badgeSize = 4.6;
  const badgeGap = 1.8;
  doc.text(identity.availability, margin, y);
  const availWidth = doc.getTextWidth(identity.availability);
  const linkedinX = margin + availWidth + 3.5;
  const githubX = linkedinX + badgeSize + badgeGap;
  const badgeY = y - 3.4;

  drawLinkedInBadge(doc, linkedinX, badgeY, badgeSize, identity.linkedin);
  drawGitHubBadge(doc, githubX, badgeY, badgeSize, identity.github);

  y += 3.6;
  doc.setDrawColor(13, 21, 16);
  doc.setLineWidth(0.55);
  doc.line(margin, y, pageWidth - margin, y);
  y += 5.4;

  // Profile & Objective
  y = drawSectionRule(doc, 'Profile & Objective', margin, y, contentWidth);
  doc.setFont('Inter', 'normal');
  doc.setFontSize(9.3);
  doc.setTextColor(30, 42, 36);
  y = addWrappedText(doc, resume.objective, margin, y, contentWidth, 4.1);
  y += 3.2;

  // Education
  y = drawSectionRule(doc, 'Education', margin, y, contentWidth);

  doc.setFont('Inter', 'bold');
  doc.setFontSize(9.6);
  doc.setTextColor(8, 13, 10);
  doc.text(about.education.college.degree, margin, y);
  doc.setFont('JetBrainsMono', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(70, 89, 79);
  doc.text(about.education.college.period, pageWidth - margin, y, { align: 'right' });
  y += 4;
  doc.setFont('Inter', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(50, 66, 58);
  y = addWrappedText(
    doc,
    `${about.education.college.institution} • Focus: ${about.education.college.focus}`,
    margin,
    y,
    contentWidth,
    3.9
  );
  y += 1.6;

  doc.setFont('Inter', 'bold');
  doc.setFontSize(9.6);
  doc.setTextColor(8, 13, 10);
  doc.text(about.education.school.level, margin, y);
  doc.setFont('JetBrainsMono', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(70, 89, 79);
  doc.text(about.education.school.period, pageWidth - margin, y, { align: 'right' });
  y += 4;
  doc.setFont('Inter', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(50, 66, 58);
  y = addWrappedText(
    doc,
    `${about.education.school.institution} • ${about.education.school.stream}`,
    margin,
    y,
    contentWidth,
    3.9
  );
  y += 1.6;

  doc.setFont('Inter', 'bold');
  doc.setFontSize(9.6);
  doc.setTextColor(8, 13, 10);
  doc.text(`Design & Visualization — ${about.designAndVisualization.source}`, margin, y);
  doc.setFont('JetBrainsMono', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(70, 89, 79);
  doc.text(about.designAndVisualization.period, pageWidth - margin, y, { align: 'right' });
  y += 4;
  doc.setFont('Inter', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(50, 66, 58);
  y = addWrappedText(doc, about.designAndVisualization.description, margin, y, contentWidth, 3.9);
  y += 3.2;

  // Technical & Design Skills (2-column grid matching .cv-two-col)
  y = drawSectionRule(doc, 'Technical & Design Skills', margin, y, contentWidth);
  const colGap = 7;
  const colW = (contentWidth - colGap) / 2;
  const startSkillsY = y;
  let maxSkillsY = y;

  categories.forEach((cat, idx) => {
    const colX = idx % 2 === 0 ? margin : margin + colW + colGap;
    let colY = startSkillsY;

    doc.setFont('Inter', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(8, 13, 10);
    const prefix = cat.code ? `${cat.code}. ` : '';
    doc.text(`${prefix}${cat.title}`, colX, colY);
    colY += 3.9;

    doc.setFont('Inter', 'normal');
    doc.setFontSize(8.9);
    doc.setTextColor(50, 66, 58);
    colY = addWrappedText(doc, cat.skills.map((s) => s.name).join(' · '), colX, colY, colW, 3.8);

    if (colY > maxSkillsY) maxSkillsY = colY;
  });
  y = maxSkillsY + 3.2;

  // Internships
  y = drawSectionRule(doc, 'Internships', margin, y, contentWidth);
  for (const item of internships) {
    doc.setFont('Inter', 'bold');
    doc.setFontSize(9.6);
    doc.setTextColor(8, 13, 10);
    doc.text(item.title, margin, y);
    doc.setFont('JetBrainsMono', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(70, 89, 79);
    doc.text(item.duration, pageWidth - margin, y, { align: 'right' });
    y += 3.9;

    doc.setFont('Inter', 'italic');
    doc.setFontSize(8.9);
    doc.setTextColor(59, 77, 68);
    doc.text(item.organizations.join(' · '), margin, y);
    y += 3.9;

    doc.setFont('Inter', 'normal');
    doc.setFontSize(8.9);
    doc.setTextColor(30, 42, 36);
    y = addWrappedText(doc, item.description, margin, y, contentWidth, 3.8);
    y += 2.2;
  }
  y += 1.6;

  // Research & Publications
  y = drawSectionRule(doc, 'Research & Publications', margin, y, contentWidth);
  doc.setFont('JetBrainsMono', 'normal');
  doc.setFontSize(8.2);
  const dateW = doc.getTextWidth(research.publicationDate) + 6;
  doc.setTextColor(70, 89, 79);
  doc.text(research.publicationDate, pageWidth - margin, y, { align: 'right' });

  doc.setFont('Inter', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(8, 13, 10);
  y = addWrappedText(doc, research.title, margin, y, contentWidth - dateW, 3.9);

  doc.setFont('Inter', 'normal');
  doc.setFontSize(8.9);
  doc.setTextColor(50, 66, 58);
  y = addWrappedText(
    doc,
    `${research.publicationName} • Author: ${research.authors.primary} • DOI: ${research.doi}`,
    margin,
    y + 0.3,
    contentWidth,
    3.8
  );
  y += 3;

  // Selected Projects
  y = drawSectionRule(doc, 'Selected Projects', margin, y, contentWidth);
  for (const project of technicalProjects) {
    doc.setFont('Inter', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(8, 13, 10);
    doc.text(project.title, margin, y);
    doc.setFont('JetBrainsMono', 'normal');
    doc.setFontSize(8.1);
    doc.setTextColor(70, 89, 79);
    doc.text(project.status, pageWidth - margin, y, { align: 'right' });
    y += 3.8;

    doc.setFont('Inter', 'normal');
    doc.setFontSize(8.9);
    doc.setTextColor(50, 66, 58);
    y = addWrappedText(
      doc,
      `${project.summary} (${project.stack.join(', ')})`,
      margin,
      y,
      contentWidth,
      3.8
    );
    y += 2;
  }

  doc.save(`${identity.name.replace(/\s+/g, '_')}_CV.pdf`);
}

export function downloadResearchPaperPdf(): void {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;
  let y = 22;

  const { identity, research } = PORTFOLIO_DATA;

  doc.setFont('courier', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(19, 121, 71);
  doc.text('ACADEMIC RESEARCH RECORD // METADATA SHEET', margin, y);

  y += 8;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(8, 13, 10);
  y = addWrappedText(doc, research.title, margin, y, contentWidth, 6.5);

  y += 4;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(40, 52, 46);
  y = addWrappedText(
    doc,
    `${research.authors.primary} — ${research.authors.affiliation}`,
    margin,
    y,
    contentWidth,
    4.8
  );

  y += 4;
  doc.setDrawColor(19, 121, 71);
  doc.setLineWidth(0.5);
  doc.line(margin, y, pageWidth - margin, y);
  y += 8;

  doc.setFont('courier', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(65, 78, 71);
  y = addWrappedText(doc, `Publication: ${research.publicationName}`, margin, y, contentWidth, 4.5);
  y = addWrappedText(doc, `Date:        ${research.publicationDate}`, margin, y + 1, contentWidth, 4.5);
  y = addWrappedText(doc, `DOI:         ${research.doi}`, margin, y + 1, contentWidth, 4.5);
  y = addWrappedText(doc, `URL:         ${research.publicationUrl}`, margin, y + 1, contentWidth, 4.5);

  y += 8;
  y = drawSectionRule(doc, 'Abstract', margin, y, contentWidth);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(25, 34, 29);
  y = addWrappedText(doc, research.abstract, margin, y, contentWidth, 5.2);

  y += 8;
  y = drawSectionRule(doc, 'Keywords', margin, y, contentWidth);
  doc.setFont('courier', 'normal');
  doc.setFontSize(9);
  y = addWrappedText(doc, research.keywords.join('  •  '), margin, y, contentWidth, 4.8);

  y += 8;
  y = drawSectionRule(doc, 'Methodology & Scope Note', margin, y, contentWidth);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  addWrappedText(doc, research.methodologyNote, margin, y, contentWidth, 4.8);

  doc.save(`${identity.name.replace(/\s+/g, '_')}_Research_Paper.pdf`);
}
