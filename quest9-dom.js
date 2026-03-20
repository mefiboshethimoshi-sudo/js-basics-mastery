let count = 0;

    const counterDisplay = document.getElementById('counter');
    const incrementBtn = document.getElementById('incrementBtn');
    const resetBtn = document.getElementById('resetBtn');

    // Increase counter
    incrementBtn.addEventListener('click', function() {
      count = count + 1;
      counterDisplay.textContent = count;
    });

    // Reset counter
    resetBtn.addEventListener('click', function() {
      count = 0;
      counterDisplay.textContent = count;
    });