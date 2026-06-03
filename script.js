const messageArea = document.getElementById('message');

document.querySelectorAll('.movie-image').forEach((img) => {
    
    img.addEventListener('mouseover', function() { 
        this.style.transform = 'scale(1.1)'; 
        messageArea.innerText = this.getAttribute('data-text');
    });
    
    img.addEventListener('mouseout', function() { 
        this.style.transform = 'scale(1.0)'; 
        messageArea.innerText = 'Hover over a movie poster!';
    });
    
});

const genreButtons = document.querySelectorAll('.genre-buttons a');

genreButtons.forEach(function(button) {

    button.addEventListener('mouseover', function() {
        button.style.transform = 'scale(1.05)';
        button.style.transition = 'transform 0.2s';
    });

    button.addEventListener('mouseout', function() {
        button.style.transform = 'scale(1.0)';
    });

});

const movieCards = document.querySelectorAll('main.container > div:not(:last-child)');
movieCards.forEach(function(card) {
    card.addEventListener('mouseover', function() {
        card.style.transform = 'scale(1.02)';
        card.style.transition = 'transform 0.2s';
        card.style.boxShadow = '0 8px 20px rgba(255,255,255,0.1)';
    });
    card.addEventListener('mouseout', function() {
        card.style.transform = 'scale(1.0)';
        card.style.boxShadow = 'none';
    });
});

const movieImages = document.querySelectorAll('.movie-img');

movieImages.forEach(function(img) {
    img.addEventListener('click', function() {
        const desc = img.parentElement.querySelector('.movie-desc');
        
        if (desc.style.display === 'none') {
            desc.style.display = 'block';
        } 
        else {
            desc.style.display = 'none';
        }
    });
});

const favoriteButtons = document.querySelectorAll('.btn-fav');
favoriteButtons.forEach((button) => {
    button.addEventListener('click', function() {
        if (this.textContent === '⭐ Add Favorite') {
            this.textContent = '☆ Favorited!';
            this.style.background = '#e5c241';
        } else {
            this.textContent = '⭐ Add Favorite';
            this.style.background = '#333';
        }
    });
});