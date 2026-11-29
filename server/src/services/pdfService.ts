import { extractText } from 'unpdf';

export interface ExtractedPdfResult {
  text: string;
  pageCount: number;
}

export const extractTextFromPdf = async (
  pdfBuffer: Buffer
): Promise<ExtractedPdfResult> => {
  try {
    const uint8Array = new Uint8Array(pdfBuffer);
    const result = await extractText(uint8Array);

    const rawText = Array.isArray(result.text)
      ? result.text.join('\n\n')
      : String(result.text || '');

    // Normalize whitespace and control characters
    const cleanedText = rawText
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .replace(/[\t ]+/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .trim();

    // Check if meaningful text was found
    if (!cleanedText || cleanedText.length < 30) {
      throw new Error(
        'The uploaded PDF appears to be empty, scanned as an image, or password-protected. Please upload a standard text-based PDF resume.'
      );
    }

    return {
      text: cleanedText,
      pageCount: result.totalPages || 1,
    };
  } catch (err: any) {
    if (err.message && err.message.includes('password')) {
      throw new Error('Password-protected PDFs cannot be analyzed. Please upload an unprotected PDF.');
    }
    if (err.message && err.message.includes('scanned')) {
      throw err;
    }
    throw new Error(
      `Failed to parse PDF document: ${err.message || 'Corrupted or unsupported PDF format.'}`
    );
  }
};
