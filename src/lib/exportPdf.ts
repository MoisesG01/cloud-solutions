/**
 * Exportação da página atual para PDF usando html2canvas + jspdf
 */

export async function exportPageToPdf(filename: string = "cloud-solutions.pdf") {
  const [html2canvas, jsPDF] = await Promise.all([
    import("html2canvas"),
    import("jspdf"),
  ]);

  const element = document.getElementById("export-area");
  if (!element) {
    console.warn("Element #export-area não encontrado");
    return;
  }

  const canvas = await html2canvas.default(element, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: getComputedStyle(document.documentElement).getPropertyValue("--background") || "#f8fafc",
  });

  const imgData = canvas.toDataURL("image/png", 1.0);
  const pdf = new jsPDF.default("p", "mm", "a4");
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const imgWidth = pageWidth;
  const imgHeight = (canvas.height * pageWidth) / canvas.width;

  let heightLeft = imgHeight;
  let position = 0;
  let page = 1;

  pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
  heightLeft -= pageHeight;

  while (heightLeft > 0) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
    page++;
  }

  pdf.save(filename);
}
