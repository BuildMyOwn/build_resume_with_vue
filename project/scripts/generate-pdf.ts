import puppeteer from 'puppeteer';
import { createServer } from 'vite';
import { resolve } from 'path';

async function generatePDF() {
  console.log('Starting PDF generation...');

  // Start Vite dev server
  const vite = await createServer({
    configFile: resolve('./vite.config.ts'),
  });
  await vite.listen();

  const port = vite.config.server?.port || 5173;
  const url = `http://localhost:${port}`;

  console.log(`Vite server running at ${url}`);

  // Launch Puppeteer
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  try {
    const page = await browser.newPage();

    // 设置 A4 内容区视口 (210mm - 40mm = 170mm, 297mm - 40mm = 257mm)
    // 96 DPI: 170mm ≈ 643px, 257mm ≈ 971px
    await page.setViewport({
      width: 643,
      height: 971,
      deviceScaleFactor: 2 // 提高清晰度，适合打印
    });

    // Navigate to the page
    await page.goto(url, {
      waitUntil: 'networkidle0',
      timeout: 30000
    });

    // Wait for Vue to render
    await page.waitForSelector('#app');
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Generate PDF
    await page.pdf({
      path: 'temp/output.pdf',
      format: 'A4',
      printBackground: true,
      margin: {
        top: '20mm',
        right: '20mm',
        bottom: '20mm',
        left: '20mm'
      }
    });

    console.log('PDF generated successfully: output.pdf');
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw error;
  } finally {
    await browser.close();
    await vite.close();
  }
}

generatePDF().catch(console.error);
