import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { FaDownload } from 'react-icons/fa';

const DownloadPdfButton = ({ element }) => {
  const downloadPdf = () => {
    const input = element.current;
    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const ratio = canvasWidth / canvasHeight;
      const width = pdfWidth;
      const height = width / ratio;
      
      let position = 0;
      let heightLeft = height;

      pdf.addImage(imgData, 'PNG', 0, position, width, height);
      heightLeft -= pdfHeight;

      while (heightLeft > 0) {
        position = heightLeft - height;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, width, height);
        heightLeft -= pdfHeight;
      }
      
      pdf.save('Karthick-Raj-Kumar-Resume.pdf');
    });
  };

  return (
    <button
      onClick={downloadPdf}
      className="fixed bottom-8 right-8 bg-pastel-blue text-white p-4 rounded-full shadow-lg hover:bg-blue-500 transition-transform transform hover:scale-110 z-50"
      aria-label="Download Resume as PDF"
    >
      <FaDownload />
    </button>
  );
};

export default DownloadPdfButton;
