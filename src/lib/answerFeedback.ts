export interface AnswerFeedback {
  isCorrect: boolean;
  correctOptionKey: string;
  correctOptionText: string;
  explanation: string | null;
  shortcut: string | null;
}

export interface FeedbackOption {
  optionKey: string;
  optionText: string;
  isCorrect: boolean;
}

/**
 * Reveals instant right/wrong feedback only when the user explicitly submits an
 * answer inside a Practice test. Timed/mock attempts must never leak keys early.
 */
export function shouldRevealAnswerFeedback(testType: string, submitAnswer: boolean): boolean {
  return testType === 'Practice' && submitAnswer;
}

/**
 * Evaluates a selected option against question options and builds structured feedback.
 */
export function evaluateAnswerFeedback(
  selectedOption: string | null | undefined,
  options: FeedbackOption[],
  explanation?: string | null,
  shortcut?: string | null
): AnswerFeedback | null {
  if (!selectedOption) return null;
  const correctOpt = options.find((o) => o.isCorrect);
  return {
    isCorrect: correctOpt ? correctOpt.optionKey === selectedOption : false,
    correctOptionKey: correctOpt?.optionKey || '',
    correctOptionText: correctOpt?.optionText || '',
    explanation: explanation || null,
    shortcut: shortcut || null,
  };
}
