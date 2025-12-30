const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const generateQuotePDF = async (quote, language = 'fr') => {
  return new Promise(async (resolve, reject) => {
    try {
      const uploadsDir = path.join(__dirname, '../uploads/quotes');
      if (!fs.existsSync(uploadsDir)) {
        fs.mkdirSync(uploadsDir, { recursive: true });
      }

      const filename = `${quote.quoteNumber}.pdf`;
      const filepath = path.join(uploadsDir, filename);

      const doc = new PDFDocument({ margin: 50 });
      const stream = fs.createWriteStream(filepath);
      doc.pipe(stream);

      // En-tête
      doc.fontSize(20).text('FFG Robot Café', { align: 'center' });
      doc.moveDown();
      doc.fontSize(16).text(language === 'fr' ? 'DEVIS' : 'QUOTE', { align: 'center' });
      doc.moveDown();

      // Informations du devis
      doc.fontSize(12);
      doc.text(`${language === 'fr' ? 'Numéro de devis' : 'Quote Number'}: ${quote.quoteNumber}`);
      doc.text(`${language === 'fr' ? 'Date' : 'Date'}: ${new Date(quote.createdAt).toLocaleDateString()}`);
      doc.text(`${language === 'fr' ? 'Valide jusqu\'au' : 'Valid until'}: ${new Date(quote.validUntil).toLocaleDateString()}`);
      doc.moveDown();

      // Produits
      doc.fontSize(14).text(language === 'fr' ? 'Détails' : 'Details', { underline: true });
      doc.moveDown(0.5);

      let yPosition = doc.y;
      for (const item of quote.products) {
        await item.populate('product');
        const product = item.product;
        const productName = product.name[language] || product.name.fr;
        
        doc.fontSize(10);
        doc.text(`${productName} x${item.quantity}`, { continued: true });
        doc.text(`€${item.price.toFixed(2)}`, { align: 'right' });
        doc.moveDown(0.3);
      }

      doc.moveDown();
      doc.fontSize(12);
      doc.text(`${language === 'fr' ? 'Total' : 'Total'}: €${quote.totalAmount.toFixed(2)}`, { align: 'right' });

      if (quote.notes) {
        doc.moveDown();
        doc.fontSize(10);
        doc.text(`${language === 'fr' ? 'Notes' : 'Notes'}: ${quote.notes}`);
      }

      doc.end();

      stream.on('finish', () => {
        resolve(`uploads/quotes/${filename}`);
      });

      stream.on('error', reject);
    } catch (error) {
      reject(error);
    }
  });
};

module.exports = { generateQuotePDF };

