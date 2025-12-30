/**
 * Input validation utilities
 */
import { VALIDATION } from '../../config/constants.js';

/**
 * Validate request body cho /mcp/next-prompt
 */
export function validateNextPromptRequest(body) {
  const errors = [];

  if (body.project && typeof body.project !== 'string') {
    errors.push('project phải là string');
  }

  if (body.kiroSummary && typeof body.kiroSummary !== 'string') {
    errors.push('kiroSummary phải là string');
  }

  if (body.lastPrompt && typeof body.lastPrompt !== 'string') {
    errors.push('lastPrompt phải là string');
  }

  if (body.lastResult && typeof body.lastResult !== 'string') {
    errors.push('lastResult phải là string');
  }

  // Check length limits
  if (body.lastPrompt && body.lastPrompt.length > VALIDATION.MAX_PROMPT_LENGTH) {
    errors.push(`lastPrompt quá dài (max ${VALIDATION.MAX_PROMPT_LENGTH} ký tự)`);
  }

  if (body.lastResult && body.lastResult.length > VALIDATION.MAX_RESULT_LENGTH) {
    errors.push(`lastResult quá dài (max ${VALIDATION.MAX_RESULT_LENGTH} ký tự)`);
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Validate request body cho /mcp/report-result
 */
export function validateReportResultRequest(body) {
  const errors = [];

  if (!body.stepId) {
    errors.push('stepId là bắt buộc');
  } else if (typeof body.stepId !== 'string' || body.stepId.length < VALIDATION.MIN_STEP_ID_LENGTH) {
    errors.push('stepId không hợp lệ');
  }

  if (body.resultSummary && typeof body.resultSummary !== 'string') {
    errors.push('resultSummary phải là string');
  }

  if (body.status && !['done', 'failed', 'pending', 'skipped'].includes(body.status)) {
    errors.push('status phải là: done, failed, pending, hoặc skipped');
  }

  if (body.kiroSummary && typeof body.kiroSummary !== 'string') {
    errors.push('kiroSummary phải là string');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Validate memory init request
 */
export function validateMemoryInitRequest(body) {
  const errors = [];

  if (body.project && typeof body.project !== 'string') {
    errors.push('project phải là string');
  }

  if (body.goals && !Array.isArray(body.goals)) {
    errors.push('goals phải là array');
  }

  if (body.rules && !Array.isArray(body.rules)) {
    errors.push('rules phải là array');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}
