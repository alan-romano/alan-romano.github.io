// Newline Escape Tool — vanilla JS
document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('newline-input');
  const output = document.getElementById('newline-output');
  const lineCount = document.getElementById('line-count');

  function processInput() {
    const value = input.value;
    const escaped = value
      .replace(/\r\n/g, '\\r\\n')
      .replace(/\r/g, '\\r')
      .replace(/\n/g, '\\n');
    output.value = escaped;
    lineCount.value = (value.match(/\n/g) || []).length + 1;
  }

  input.addEventListener('input', processInput);
});
