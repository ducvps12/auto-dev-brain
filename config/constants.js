/**
 * Centralized constants cho toàn bộ ứng dụng
 */

export const HTTP_STATUS = {
  OK: 200,
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  INTERNAL_ERROR: 500
};

export const LLM_CONFIG = {
  MAX_RETRIES: 3,
  RETRY_DELAY_MS: 1000,
  TIMEOUT_MS: 30000,
  DEFAULT_TEMPERATURE: 0.7
};

export const MEMORY_CONFIG = {
  MAX_HISTORY_LENGTH: 100,
  BACKUP_ENABLED: true
};

export const LOG_CONFIG = {
  MAX_SIZE: '10m',
  MAX_FILES: '7d',
  DATE_PATTERN: 'YYYY-MM-DD'
};

export const VALIDATION = {
  MAX_PROMPT_LENGTH: 10000,
  MAX_RESULT_LENGTH: 50000,
  MIN_STEP_ID_LENGTH: 10
};
