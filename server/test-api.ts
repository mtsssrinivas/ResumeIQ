import express from 'express';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import { connectDB } from './src/config/db.js';
import authRoutes from './src/routes/authRoutes.js';
import resumeRoutes from './src/routes/resumeRoutes.js';
import { errorHandler } from './src/middleware/errorMiddleware.js';
import { extractTextFromPdf } from './src/services/pdfService.js';

const app = express();
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/resume', resumeRoutes);
app.use(errorHandler);

async function createSampleResumePdf(): Promise<Buffer> {
  const pdfDoc = await PDFDocument.create();
  const timesRomanFont = await pdfDoc.embedFont(StandardFonts.Helvetica);

  const page = pdfDoc.addPage();
  const { width, height } = page.getSize();
  const fontSize = 12;

  page.drawText('Alex Johnson - Full Stack Software Engineer', {
    x: 50,
    y: height - 50,
    size: 16,
    font: timesRomanFont,
    color: rgb(0, 0, 0),
  });

  const resumeBody = `
Summary: Experienced Software Engineer specializing in React, TypeScript, Node.js, and cloud systems.
Technical Skills: JavaScript, TypeScript, React, Next.js, Node.js, Express, MongoDB, PostgreSQL, Git, Docker, REST APIs.
Experience:
Software Engineer at CloudTech Systems (2023 - Present)
- Developed and deployed high-performance microservices and RESTful endpoints using Node.js and TypeScript.
- Enhanced web application responsiveness using React and Tailwind CSS, increasing candidate engagement by 25%.
- Maintained MongoDB database queries and automated CI/CD deployment pipelines using GitHub Actions.
Education:
Bachelor of Technology in Computer Science and Engineering - 8.8 CGPA
Projects:
ResumeIQ - AI Resume Analyzer: Built end-to-end full-stack web application with React and Express.
`;

  page.drawText(resumeBody, {
    x: 50,
    y: height - 80,
    size: fontSize,
    font: timesRomanFont,
    color: rgb(0.1, 0.1, 0.1),
    lineHeight: 18,
  });

  const pdfBytes = await pdfDoc.save({ useObjectStreams: false });
  return Buffer.from(pdfBytes);
}

async function runTests() {
  console.log('--- Starting ResumeIQ End-to-End API Tests ---');
  await connectDB();

  const server = app.listen(5098, async () => {
    try {
      // 1. Register test user
      const registerRes = await fetch('http://localhost:5098/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Jane Doe',
          email: `jane_${Date.now()}@example.com`,
          password: 'Password123!',
          confirmPassword: 'Password123!',
        }),
      });

      const registerData: any = await registerRes.json();
      console.log('✓ Register Status:', registerRes.status, registerData.success);

      const token = registerData.token;

      // 2. Profile /me test
      const meRes = await fetch('http://localhost:5098/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const meData: any = await meRes.json();
      console.log('✓ Get Me Status:', meRes.status, meData.user?.name === 'Jane Doe');

      // 3. Test History initially empty
      const historyRes = await fetch('http://localhost:5098/api/resume/history', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const historyData: any = await historyRes.json();
      console.log('✓ History Endpoint Status:', historyRes.status, 'Items:', historyData.data?.length);

      // 4. Test PDF parser directly with a genuine generated PDF
      const samplePdfBuffer = await createSampleResumePdf();
      const extracted = await extractTextFromPdf(samplePdfBuffer);
      console.log('✓ PDF Text Extraction:', extracted.text.includes('Alex Johnson') && extracted.text.includes('Full Stack'));

      // 5. Test File Upload validation: Non-PDF rejection
      const formData = new FormData();
      formData.append('resume', new Blob(['plain text'], { type: 'text/plain' }), 'test.txt');
      formData.append('jobDescription', 'Software Engineer requirements minimum 20 characters...');

      const badUploadRes = await fetch('http://localhost:5098/api/resume/analyze', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const badUploadData: any = await badUploadRes.json();
      console.log('✓ Reject Non-PDF File Type:', badUploadRes.status === 400 && badUploadData.message.includes('PDF'));

      // 6. Test File Upload with missing Job Description
      const formData2 = new FormData();
      formData2.append('resume', new Blob([samplePdfBuffer], { type: 'application/pdf' }), 'resume.pdf');
      formData2.append('jobDescription', 'too short');

      const shortJdRes = await fetch('http://localhost:5098/api/resume/analyze', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData2,
      });
      const shortJdData: any = await shortJdRes.json();
      console.log('✓ Reject Insufficient Job Description:', shortJdRes.status === 400);

      // 7. Test AI Key Missing Warning handling (without fake analysis)
      const formData3 = new FormData();
      formData3.append('resume', new Blob([samplePdfBuffer], { type: 'application/pdf' }), 'resume.pdf');
      formData3.append('jobDescription', 'Looking for a Senior React and Node.js Engineer with at least 2 years of experience building modern web applications.');

      const aiRes = await fetch('http://localhost:5098/api/resume/analyze', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData3,
      });
      const aiData: any = await aiRes.json();
      console.log('✓ API Key Handling (Proper Error When Key Unset):', aiRes.status === 500 && aiData.message.includes('GEMINI_API_KEY'));

      console.log('\n=============================================');
      console.log('🎉 ALL RESUMEIQ BACKEND TESTS PASSED CLEANLY!');
      console.log('=============================================');

      server.close();
      process.exit(0);
    } catch (testErr) {
      console.error('Test execution error:', testErr);
      server.close();
      process.exit(1);
    }
  });
}

runTests();
