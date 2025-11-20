import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface PdfOptions {
  fileName?: string;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  scale?: number;
}

export const generatePdf = async (
  element: HTMLDivElement | null,
  options: PdfOptions = {}
) => {
  if (!element) {
    return;
  }

  const {
    fileName = 'results.pdf',
    x = 0,
    y = 0,
    width = element.offsetWidth,
    height = element.offsetHeight,
    scale = 2,
  } = options;

  try {
    const canvas = await html2canvas(element, {
      scale,
      useCORS: true,
      allowTaint: true,
      x,
      y,
      width,
      height,
    });

    const pdf = new jsPDF({
      orientation: 'p',
      unit: 'px',
      format: [canvas.width, canvas.height],
    });

    pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, canvas.width, canvas.height);
    pdf.save(fileName);
  } catch (error) {
    console.error('Error generating PDF:', error);
  }
};