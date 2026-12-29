export const CONSULT_MODAL_EVENT = 'mec-open-consult-modal';

export interface OpenConsultModalOptions {
  source?: string;
  lensKey?: string | null;
  quizNote?: string;
  matchedAnswers?: string[];
  heading?: string;
  subheading?: string;
  submitLabel?: string;
}

export function openConsultModal(options: OpenConsultModalOptions = {}): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent<OpenConsultModalOptions>(CONSULT_MODAL_EVENT, { detail: options })
  );
}
