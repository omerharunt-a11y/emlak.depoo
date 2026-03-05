// Örnek İlan Verileri (Gerçek projede bunlar veritabanından gelir)
const listings = [
    {
        title: "Modern Havuzlu Villa",
        price: "12.500.000 TL",
        location: "Bodrum, Muğla",
        beds: 4,
        baths: 2,
        sqm: 250,
        image: "https://images.unsplash.com/photo-1580587771525-78b9eda3b61b?auto=format&fit=crop&w=600&q=80"
    },
    {
        title: "Deniz Manzaralı Rezidans",
        price: "8.750.000 TL",
        location: "Beşiktaş, İstanbul",
        beds: 3,
        baths: 1,
        sqm: 160,
        image: "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=600&q=80"
    },
    {
        title: "Doğa İçinde Müstakil Ev",
        price: "5.250.000 TL",
        location: "Sapanca, Sakarya",
        beds: 2,
        baths: 1,
        sqm: 120,
        image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=600&q=80"
    }
];

// İlanları HTML'e basan fonksiyon
const listingContainer = document.getElementById('listing-container');

listings.forEach(item => {
    const card = `
        <div class="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 group">
            <div class="relative overflow-hidden">
                <img src="${item.image}" class="w-full h-64 object-cover group-hover:scale-110 transition duration-500" alt="${item.title}">
                <div class="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-bold">Öne Çıkan</div>
            </div>
            <div class="p-6">
                <div class="text-2xl font-bold text-blue-600 mb-2">${item.price}</div>
                <h3 class="text-xl font-semibold text-gray-800 mb-2">${item.title}</h3>
                <p class="text-gray-500 mb-4"><i class="fas fa-map-marker-alt"></i> ${item.location}</p>
                <div class="flex justify-between border-t pt-4 text-gray-600 text-sm">
                    <span><i class="fas fa-bed"></i> ${item.beds} Oda</span>
                    <span><i class="fas fa-bath"></i> ${item.baths} Banyo</span>
                    <span><i class="fas fa-expand"></i> ${item.sqm} m²</span>
                </div>
            </div>
        </div>
    `;
    listingContainer.innerHTML += card;
});

// Scroll Efekti (Yumuşak Geçiş)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});