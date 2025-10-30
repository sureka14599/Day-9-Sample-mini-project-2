 const textarea = document.getElementById('textInput');
    const wordCountDisplay = document.getElementById('wordCount');

    textarea.addEventListener('input', function() {
      const text = textarea.value.trim();

      if (text === "") {
        wordCountDisplay.textContent = 0;
        return;
      }

      const words = text.split(" ").filter(word => word.length > 0);
      wordCountDisplay.textContent = words.length;
    });