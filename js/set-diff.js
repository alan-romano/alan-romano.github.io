// Set Difference Calculator — vanilla JS
document.addEventListener('DOMContentLoaded', () => {
  const set1Textarea = document.getElementById('set1-input');
  const set2Textarea = document.getElementById('set2-input');
  const outputTextarea = document.getElementById('set-output');
  const diffBtn = document.getElementById('btn-difference');
  const unionBtn = document.getElementById('btn-union');
  const swapBtn = document.getElementById('btn-swap');

  // Separator state for each set
  const separators = [',', ','];

  function getItems(textarea, separator) {
    return textarea.value.split(separator).map(s => s.trim()).filter(s => s.length > 0);
  }

  function calculateDifference() {
    const set1 = new Set(getItems(set1Textarea, separators[0]));
    const set2 = new Set(getItems(set2Textarea, separators[1]));
    set2.forEach(item => set1.delete(item));
    outputTextarea.value = Array.from(set1).join('\n');
  }

  function calculateUnion() {
    const set1 = new Set(getItems(set1Textarea, separators[0]));
    const set2 = new Set(getItems(set2Textarea, separators[1]));
    set2.forEach(item => set1.add(item));
    outputTextarea.value = Array.from(set1).join('\n');
  }

  function swapSets() {
    const temp = set1Textarea.value;
    set1Textarea.value = set2Textarea.value;
    set2Textarea.value = temp;
    const tempSep = separators[0];
    separators[0] = separators[1];
    separators[1] = tempSep;
    // Update active buttons
    updateSeparatorButtons(0);
    updateSeparatorButtons(1);
  }

  function updateSeparatorButtons(setIndex) {
    const container = document.getElementById(`set${setIndex + 1}-separators`);
    if (!container) return;
    container.querySelectorAll('button').forEach(btn => {
      const sep = btn.dataset.separator;
      if (sep === separators[setIndex]) {
        btn.classList.add('is-active');
      } else {
        btn.classList.remove('is-active');
      }
    });
  }

  // Bind separator buttons
  document.querySelectorAll('[data-separator-set]').forEach(btn => {
    btn.addEventListener('click', () => {
      const setIndex = parseInt(btn.dataset.separatorSet, 10);
      separators[setIndex] = btn.dataset.separator;
      updateSeparatorButtons(setIndex);
    });
  });

  diffBtn.addEventListener('click', calculateDifference);
  unionBtn.addEventListener('click', calculateUnion);
  swapBtn.addEventListener('click', swapSets);
});
