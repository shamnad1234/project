const button = document.getElementById('action-btn');
const statusText = document.getElementById('status-text');

let clickCount = 0;

button.addEventListener('click', () => {
    clickCount++;
    statusText.textContent = `You clicked the button ${clickCount} time(s)!`;
});
