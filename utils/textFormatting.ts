/**
 * Converts markdown-style bold text (**text**) to HTML
 * Also handles cases where HTML tags might already be present
 * @param text - The text containing **bold** markers
 * @returns HTML string with <strong><em> tags
 */
export function formatBoldText(text: string): string {
  if (!text) return "";

  // First, clean any existing HTML tags that might cause conflicts
  let cleanText = text
    .replace(/<i><b>(.*?)<\/b><\/i>/g, "**$1**") // Convert <i><b> back to **
    .replace(/<b><i>(.*?)<\/i><\/b>/g, "**$1**") // Convert <b><i> back to **
    .replace(/<strong><em>(.*?)<\/em><\/strong>/g, "**$1**") // Convert existing <strong><em> back to **
    .replace(/<em><strong>(.*?)<\/strong><\/em>/g, "**$1**"); // Convert existing <em><strong> back to **

  // Then convert ** markers to proper HTML
  return cleanText.replace(/\*\*(.*?)\*\*/g, "<strong><em>$1</em></strong>");
}
