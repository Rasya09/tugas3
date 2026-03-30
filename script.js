const tombolCTA = document.querySelector('.cta');
const cards = document.querySelectorAll('.pricing-card');
const info = document.getElementById('pilihan-info')
const pertanyaan = document.querySelectorAll('.faq-item h4')
const searchInput = document.getElementById('faq-search');
const faqItems = document.querySelectorAll('.faq-item');

tombolCTA.addEventListener('click', function(e) {
    e.preventDefault();
    alert('Terima kasih! Mengarahkan ke halaman pendaftaran...');
});

console.log('Jumlah paket tersedia: '+ cards.length);

cards.forEach(function(card) {
    card.addEventListener('click', function() {
        cards.forEach(function(c) {
            c.classList.remove('selected');
        });
        card.classList.add('selected');
        const namaPaket = card.querySelector('h3').innerText;
        info.innerText = 'Paket dilipih: ' + namaPaket;
    });
});

pertanyaan.forEach(function(item){
    item.addEventListener('click', function() {

        const semuaJawaban = document.querySelectorAll('.faq-item p');

        semuaJawaban.forEach(function(p) {
            p.classList.remove('visible');
        });

        const jawaban = this.nextElementSibling;
        jawaban.classList.add('visible');
    });
});

searchInput.addEventListener('input', function() {
  const keyword = this.value.toLowerCase();
  faqItems.forEach(function(item) {
    const pertanyaan = item.querySelector('h4').innerText.toLowerCase();

    if (pertanyaan.includes(keyword)) {
      item.style.display = '';
    } else {
      item.style.display = 'none';
    }

  });
});