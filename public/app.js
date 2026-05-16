const images = ['Joseph.jpg', '1.jpg', '2.jpg', '3.jpg', '4.jpg'];
const targetImage = document.querySelector('.profile-image-container img');
let i = 0;

targetImage.addEventListener('click', () => {
    targetImage.style.opacity = '0';

    setTimeout(() => {
        i++;
        
        if (i >= images.length) {
            i = 0;
        }

        targetImage.src = 'images/' + images[i];
        
        targetImage.style.opacity = '1';
    }, 300);
});