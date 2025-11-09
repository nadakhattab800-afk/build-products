// ملف الصور - جميع روابط الصور المستخدمة في الموقع

const images = {
    // صورة Hero الرئيسية
    hero: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=800&fit=crop",
    
    // صور المنتجات
    products: {
        cement: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=500&h=500&fit=crop",
        bricks: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=500&h=500&fit=crop",
        tiles: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=500&h=500&fit=crop",
        paint: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=500&h=500&fit=crop",
        steel: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=500&h=500&fit=crop",
        marble: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=500&h=500&fit=crop"
    }
};

// دالة لتحميل الصور في HTML
function loadImages() {
    // تحميل صورة Hero
    const heroImage = document.querySelector('.hero-main-image');
    if (heroImage) {
        heroImage.src = images.hero;
        heroImage.alt = "مواد البناء";
    }
    
    // تحميل صور المنتجات
    const productImages = document.querySelectorAll('.product-image img');
    if (productImages.length >= 6) {
        productImages[0].src = images.products.cement;
        productImages[0].alt = "أسمنت";
        
        productImages[1].src = images.products.bricks;
        productImages[1].alt = "طوب";
        
        productImages[2].src = images.products.tiles;
        productImages[2].alt = "بلاط";
        
        productImages[3].src = images.products.paint;
        productImages[3].alt = "دهان";
        
        productImages[4].src = images.products.steel;
        productImages[4].alt = "حديد تسليح";
        
        productImages[5].src = images.products.marble;
        productImages[5].alt = "رخام";
    }
}

// تحميل الصور عند تحميل الصفحة
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadImages);
} else {
    loadImages();
}

