const input = document.getElementById('text-input');
const chars = document.getElementById('count-chars');
const words = document.getElementById('count-words');
const sentences = document.getElementById('count-sentences');
const paragraphs = document.getElementById('count-paragraphs');
const quickChars = document.getElementById('quick-chars');
const quickWords = document.getElementById('quick-words');
const resetBtn = document.getElementById('reset-btn');
const sampleBtn = document.getElementById('sample-btn');

const sampleText = `今天写了 500 字的说明，结果发现只要把文本贴进来，就能马上知道数量。这个工具适合写提案、写作业、准备发文。`;

function countText(text) {
  const trimmed = text.trim();
  const charCount = trimmed.length;
  const wordCount = trimmed
    ? trimmed.split(/\s+/).filter(Boolean).length
    : 0;
  const sentenceCount = trimmed
    ? (trimmed.match(/[。！？!?](?=\s|$)/g) || []).length || 1
    : 0;
  const paragraphCount = trimmed
    ? trimmed.split(/\n{2,}/).filter(p => p.trim().length > 0).length
    : 0;
  return { charCount, wordCount, sentenceCount, paragraphCount };
}

function renderCounts() {
  const { charCount, wordCount, sentenceCount, paragraphCount } = countText(input.value);
  chars.textContent = charCount;
  words.textContent = wordCount;
  sentences.textContent = sentenceCount;
  paragraphs.textContent = paragraphCount;
  quickChars.textContent = charCount;
  quickWords.textContent = wordCount;
}

input.addEventListener('input', renderCounts);
resetBtn.addEventListener('click', () => {
  input.value = '';
  renderCounts();
  input.focus();
});
sampleBtn.addEventListener('click', () => {
  input.value = sampleText;
  renderCounts();
  input.focus();
});

renderCounts();
