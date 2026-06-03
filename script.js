// ==========================================
// トップページ：映画ポスターのズーム ＆ 情報表示機能
// ==========================================
const messageArea = document.getElementById('message'); // 💡 文字を表示する場所（Movie Message）

document.querySelectorAll('.movie-image').forEach((img) => {
    
    // 💡 カーソルを乗せたとき（大きくして、仕込んだ文字を表示する）
    img.addEventListener('mouseover', function() { 
        this.style.transform = 'scale(1.1)'; 
        messageArea.innerText = this.getAttribute('data-text'); // 💡 HTMLに書いたdata-textの文字を読み込んで表示！
    });
    
    // 💡 カーソルを離したとき（元に戻して、案内メッセージに戻す）
    img.addEventListener('mouseout', function() { 
        this.style.transform = 'scale(1.0)'; 
        messageArea.innerText = 'Hover over a movie poster!'; // 💡 元の案内に戻す
    });
    
});

// ==========================================
// 🎨 ジャンル選択画面（2ページ目）のボタン拡大処理
// ==========================================

// 💡 画面の中央（.container）にある、4つのボタン（リンクタグ <a>）をすべて捕まえる
const genreButtons = document.querySelectorAll('.genre-buttons a');

// 💡 4つのボタン1つ1つに、マウスが乗ったときと離れたときの仕事を覚えさせる
genreButtons.forEach(function(button) {

    // ① マウスカーソルが乗ったとき（mouseover）
    button.addEventListener('mouseover', function() {
        button.style.transform = 'scale(1.05)';       // 少しだけ大きくする（1.05倍）
        button.style.transition = 'transform 0.2s';   // 0.2秒かけて滑らかに動かす
    });

    // ② マウスカーソルが離れたとき（mouseout）
    button.addEventListener('mouseout', function() {
        button.style.transform = 'scale(1.0)';        // 元の大きさ（1.0倍）に戻す
    });

});

// ==========================================
// 3. 映画紹介ページ：カード全体の拡大（mouseover/mouseout）
// ==========================================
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

// ==========================================
// 4. ★新機能：画像クリックで説明文を表示/非表示
// ==========================================
// 💡 すべての映画画像（.movie-img）を捕まえる
const movieImages = document.querySelectorAll('.movie-img');

movieImages.forEach(function(img) {
    img.addEventListener('click', function() {
        // クリックされた画像の「親要素（黒いボックスのdiv）」の中にある、説明文（.movie-desc）を探す
        const desc = img.parentElement.querySelector('.movie-desc');
        
        // もし今、説明文が隠れている（none）なら、表示（block）にする
        if (desc.style.display === 'none') {
            desc.style.display = 'block';
        } 
        // すでに表示されているなら、もう一度クリックで隠す（none）
        else {
            desc.style.display = 'none';
        }
    });
});

// ==========================================
// 5. 映画紹介ページ：お気に入りボタンの切り替え
// ==========================================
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