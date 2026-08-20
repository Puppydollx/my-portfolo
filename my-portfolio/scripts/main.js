// Dark/Light Mode Toggle
const toggleButton = document.createElement('button');
toggleButton.textContent = 'Toggle Dark Mode';
toggleButton.style.position = 'fixed';
toggleButton.style.bottom = '20px';
toggleButton.style.right = '20px';
toggleButton.style.padding = '0.5rem 1rem';
toggleButton.style.borderRadius = '5px';
toggleButton.style.border = 'none';
toggleButton.style.backgroundColor = '#35424a';
toggleButton.style.color = '#ffffff';
toggleButton.style.cursor = 'pointer';

document.body.appendChild(toggleButton);

toggleButton.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        document.body.style.backgroundColor = '#222';
        document.body.style.color = '#f4f4f4';
    } else {
        document.body.style.backgroundColor = '#f4f4f4';
        document.body.style.color = '#333';
    }
});
