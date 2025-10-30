import jsPDF from 'jspdf';
import { EbookProject } from '../types';

export const exportToPDF = (project: EbookProject): void => {
  const pdf = new jsPDF();
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 20;
  const lineHeight = 7;
  let yPosition = margin;

  const addText = (text: string, fontSize: number, isBold: boolean = false) => {
    pdf.setFontSize(fontSize);
    if (isBold) {
      pdf.setFont('helvetica', 'bold');
    } else {
      pdf.setFont('helvetica', 'normal');
    }

    const lines = pdf.splitTextToSize(text, pageWidth - 2 * margin);
    
    lines.forEach((line: string) => {
      if (yPosition + lineHeight > pageHeight - margin) {
        pdf.addPage();
        yPosition = margin;
      }
      pdf.text(line, margin, yPosition);
      yPosition += lineHeight;
    });
  };

  pdf.setFillColor(project.coverColor);
  pdf.rect(0, 0, pageWidth, pageHeight, 'F');
  
  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(32);
  pdf.setFont('helvetica', 'bold');
  const titleLines = pdf.splitTextToSize(project.title, pageWidth - 40);
  const titleY = pageHeight / 2 - (titleLines.length * 12);
  titleLines.forEach((line: string, index: number) => {
    const textWidth = pdf.getTextWidth(line);
    pdf.text(line, (pageWidth - textWidth) / 2, titleY + (index * 12));
  });

  pdf.setFontSize(16);
  pdf.setFont('helvetica', 'normal');
  const authorText = `Oleh ${project.author}`;
  const authorWidth = pdf.getTextWidth(authorText);
  pdf.text(authorText, (pageWidth - authorWidth) / 2, pageHeight - 40);

  pdf.addPage();
  pdf.setTextColor(0, 0, 0);
  yPosition = margin;

  addText(project.title, 24, true);
  yPosition += 5;
  addText(`Oleh ${project.author}`, 14, false);
  yPosition += 10;

  if (project.description) {
    addText('Deskripsi', 16, true);
    yPosition += 3;
    addText(project.description, 12, false);
    yPosition += 10;
  }

  project.chapters.sort((a, b) => a.order - b.order).forEach((chapter) => {
    if (yPosition + 30 > pageHeight - margin) {
      pdf.addPage();
      yPosition = margin;
    }

    addText(`Bab ${chapter.order}: ${chapter.title}`, 18, true);
    yPosition += 5;
    addText(chapter.content, 12, false);
    yPosition += 15;
  });

  pdf.save(`${project.title}.pdf`);
};

export const exportToHTML = (project: EbookProject): void => {
  const sortedChapters = [...project.chapters].sort((a, b) => a.order - b.order);
  
  const html = `
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${project.title}</title>
    <style>
        body {
            font-family: Georgia, serif;
            line-height: 1.8;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            color: #333;
        }
        .cover {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            background: ${project.coverColor};
            color: white;
            margin: -20px;
            padding: 20px;
            text-align: center;
        }
        h1 {
            font-size: 3em;
            margin: 0;
        }
        .author {
            font-size: 1.5em;
            margin-top: 20px;
        }
        .description {
            margin: 40px 0;
            padding: 20px;
            background: #f5f5f5;
            border-left: 4px solid ${project.coverColor};
        }
        .chapter {
            margin: 60px 0;
            page-break-before: always;
        }
        .chapter-title {
            font-size: 2em;
            color: ${project.coverColor};
            margin-bottom: 20px;
        }
        .chapter-content {
            text-align: justify;
            white-space: pre-wrap;
        }
    </style>
</head>
<body>
    <div class="cover">
        <h1>${project.title}</h1>
        <p class="author">Oleh ${project.author}</p>
    </div>
    
    ${project.description ? `<div class="description">
        <h2>Deskripsi</h2>
        <p>${project.description}</p>
    </div>` : ''}
    
    ${sortedChapters.map(chapter => `
    <div class="chapter">
        <h2 class="chapter-title">Bab ${chapter.order}: ${chapter.title}</h2>
        <div class="chapter-content">${chapter.content}</div>
    </div>
    `).join('')}
</body>
</html>
  `.trim();

  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${project.title}.html`;
  a.click();
  URL.revokeObjectURL(url);
};

export const exportToMarkdown = (project: EbookProject): void => {
  const sortedChapters = [...project.chapters].sort((a, b) => a.order - b.order);
  
  let markdown = `# ${project.title}\n\n`;
  markdown += `**Oleh ${project.author}**\n\n`;
  
  if (project.description) {
    markdown += `## Deskripsi\n\n${project.description}\n\n`;
  }
  
  markdown += `---\n\n`;
  
  sortedChapters.forEach(chapter => {
    markdown += `## Bab ${chapter.order}: ${chapter.title}\n\n`;
    markdown += `${chapter.content}\n\n`;
    markdown += `---\n\n`;
  });

  const blob = new Blob([markdown], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${project.title}.md`;
  a.click();
  URL.revokeObjectURL(url);
};
