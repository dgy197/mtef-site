/**
 * Download counter for the Li-ion PDFs (guide and the A2/A3 posters).
 * A click on a link to one of these files sends one Vercel Web Analytics custom
 * event with the file name only: no cookie, no storage, no visitor data.
 */
export const PDF_EVENT = 'pdf_download';

export const TRACKED_PDFS = [
  'mtef-li-ion-akkumulatorok-lakossagi-tajekoztato-2026.pdf',
  'mtef-nje-li-ion-plakat-a2.pdf',
  'mtef-nje-li-ion-plakat-a3.pdf',
];

const DIR = '/assets/documents/';

/** File name of a tracked PDF, or undefined for every other path. */
export function trackedPdf(pathname: string): string | undefined {
  return TRACKED_PDFS.find((name) => pathname === DIR + name);
}
