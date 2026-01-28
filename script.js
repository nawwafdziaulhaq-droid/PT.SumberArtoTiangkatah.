function goToSlide(slideNumber) {
    const slides = [1, 2, 3, 4];
    
    // Sembunyikan semua slide
    slides.forEach(num => {
        const element = document.getElementById('slide-' + num);
        if (element) {
            element.classList.add('hidden');
            element.classList.remove('slide-active');
        }
    });

    // Tampilkan slide yang dituju
    const target = document.getElementById('slide-' + slideNumber);
    if (target) {
        target.classList.remove('hidden');
        target.classList.add('slide-active');
    }

    // Kembali ke posisi scroll paling atas
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

console.log("Website PT. Sumber Arto Tiangkatah siap digunakan!");