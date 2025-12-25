import { PDFDocument, StandardFonts } from "pdf-lib";

export async function createPDF({ prompt, imageUrl, timestamp }) {
  console.log("🚀 ~ timestamp:", timestamp)
  console.log("🚀 ~ imageUrl:", imageUrl)
  console.log("🚀 ~ prompt:", prompt)
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([600, 800]);

  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

  page.drawText("AI Image Generation Result", {
    x: 40,
    y: 760,
    size: 18,
    font,
  });

  page.drawText(`Prompt: ${prompt}`, {
    x: 40,
    y: 720,
    size: 12,
    font,
    maxWidth: 520,
  });

  page.drawText(`Generated At: ${timestamp}`, {
    x: 40,
    y: 690,
    size: 10,
    font,
  });

  const imageBytes = await fetch(imageUrl).then((res) => res.arrayBuffer());
  let image;

  if (imageUrl.endsWith(".jpg") || imageUrl.endsWith(".jpeg")) {
    image = await pdfDoc.embedJpg(imageBytes);
  } else {
    image = await pdfDoc.embedPng(imageBytes);
  }

  page.drawImage(image, {
    x: 40,
    y: 350,
    width: 300,
    height: 300,
  });

  return await pdfDoc.save();
}
