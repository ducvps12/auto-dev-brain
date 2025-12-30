/**
 * Prompt Builder - Xây dựng prompt tối ưu cho LLM
 * Tạo context đầy đủ từ memory và trạng thái hiện tại
 */
import { truncate } from "./utils/helpers.js";

/**
 * Build prompt cho LLM để sinh nhiệm vụ tiếp theo
 * @param {Object} memory - Memory object chứa project info và history
 * @param {Object} context - Context hiện tại từ Kiro
 * @returns {string} Prompt đầy đủ cho LLM
 */
export function buildNextPrompt(memory, { kiroSummary, lastPrompt, lastResult }) {
  // Format goals
  const goalsText = (memory.goals || []).length > 0
    ? (memory.goals || [])
        .map((g, i) => `${i + 1}. ${g}`)
        .join("\n")
    : "- (chưa có mục tiêu cụ thể)";

  // Format rules
  const rulesText = (memory.rules || []).length > 0
    ? (memory.rules || [])
        .map(r => `- ${r}`)
        .join("\n")
    : "- (chưa có quy tắc cụ thể)";

  // Format recent history (5 bước gần nhất)
  const history = memory.history || [];
  const recent = history.slice(-5);
  
  const historyText = recent.length > 0
    ? recent
        .map(h => {
          const status = h.status || "pending";
          const step = h.step || "?";
          const title = truncate(h.promptForKiro || "N/A", 80);
          const result = h.resultSummary ? ` → ${truncate(h.resultSummary, 60)}` : "";
          return `- [${status}] Bước ${step}: ${title}${result}`;
        })
        .join("\n")
    : "- (chưa có lịch sử thực hiện)";

  // Count completed vs total
  const totalSteps = history.length;
  const completedSteps = history.filter(h => h.status === 'done').length;
  const progressText = totalSteps > 0 
    ? `Tiến độ: ${completedSteps}/${totalSteps} bước hoàn thành`
    : "Chưa có bước nào được thực hiện";

  // Build final prompt
  return `
Bạn là Tech Lead AI đang quản lý dự án phát triển phần mềm.

=== THÔNG TIN DỰ ÁN ===
Tên dự án: ${memory.project || "Chưa đặt tên"}

Mục tiêu chính:
${goalsText}

Quy tắc coding:
${rulesText}

${progressText}

=== LỊCH SỬ GẦN NHẤT ===
${historyText}

=== TRẠNG THÁI HIỆN TẠI ===
Tóm tắt từ IDE (Kiro):
${kiroSummary || "(không có thông tin)"}

Nhiệm vụ trước đó:
${lastPrompt || "(không có)"}

Kết quả nhiệm vụ trước:
${lastResult || "(không có)"}

=== YÊU CẦU ===
Dựa trên thông tin trên, hãy đề xuất ĐÚNG MỘT nhiệm vụ cụ thể tiếp theo để phát triển dự án.

Nguyên tắc:
1. Nhiệm vụ phải CỤ THỂ, RÀNH MẠCH, có thể thực hiện ngay
2. Ưu tiên logic: setup → models → controllers → services → tests → docs
3. KHÔNG lặp lại nhiệm vụ đã hoàn thành trong lịch sử
4. Nếu bước trước failed, hãy đề xuất cách fix hoặc bước thay thế
5. Viết bằng tiếng Việt, rõ ràng, đủ chi tiết để IDE có thể thực hiện

CHỈ TRẢ VỀ PROMPT CHO KIRO, KHÔNG GIẢI THÍCH THÊM.
`.trim();
}

/**
 * Build system prompt cho LLM
 */
export function buildSystemPrompt() {
  return `Bạn là Tech Lead AI chuyên nghiệp, nhiệm vụ là phân tích trạng thái dự án và đề xuất bước phát triển tiếp theo.

Đặc điểm của bạn:
- Tư duy logic, có hệ thống
- Ưu tiên chất lượng code và best practices
- Biết cân bằng giữa tốc độ và chất lượng
- Đưa ra hướng dẫn cụ thể, dễ thực hiện

Output của bạn phải:
- Ngắn gọn, súc tích (1-3 đoạn văn)
- Cụ thể, có thể thực hiện ngay
- Bằng tiếng Việt
- Không có markdown formatting
- Không có giải thích dài dòng`;
}
