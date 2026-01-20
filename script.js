document.addEventListener('DOMContentLoaded', () => {
    console.log('GracePointe demo site loaded successfully!');

    const header = document.querySelector('header h1');
    if (header) {
        header.addEventListener('click', () => {
            alert('Welcome to the GracePointe demo site!');
        });
        header.style.cursor = 'pointer';
        header.title = 'Click me!';
    }
});
