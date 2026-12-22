// ⚠️ ضع رقم الواتساب الخاص بك هنا بالصيغة الدولية (20 ثم رقمك بدون الصفر الأول)
const WHATSAPP_NUMBER = "201004223772"; // مثال: 201234567890
let cart = JSON.parse(localStorage.getItem('al_eman_cart')) || [];

// إنشاء زرار العربة العائم ونافذة الطلب أوتوماتيك في الصفحة
document.addEventListener("DOMContentLoaded", () => {
    const cartUI = `
        <div id="floating-cart" onclick="toggleCart()" style="position:fixed; bottom:20px; left:20px; background:#d97706; color:white; padding:15px 20px; border-radius:50px; cursor:pointer; box-shadow:0 4px 12px rgba(0,0,0,0.3); font-weight:bold; z-index:9999; font-family:Arial;">
            🛒 العربة (<span id="cart-count">0</span>)
        </div>

        <div id="cart-modal" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); z-index:10000; justify-content:center; align-items:center; font-family:Arial; direction:rtl;">
            <div style="background:white; width:90%; max-width:450px; border-radius:12px; padding:20px; max-height:80vh; overflow-y:auto; text-align:right;">
                <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #eee; padding-bottom:10px;">
                    <h3 style="margin:0;">🛒 سلة مشترياتك</h3>
                    <button onclick="toggleCart()" style="background:#dc3545; color:white; border:none; border-radius:5px; padding:5px 10px; cursor:pointer;">إغلاق ✖</button>
                </div>
                <div id="cart-items" style="margin:15px 0;"></div>
                <button onclick="sendWhatsAppOrder()" style="width:100%; background:#25D366; color:white; border:none; padding:12px; border-radius:8px; font-size:16px; font-weight:bold; cursor:pointer;">
                    إرسال الطلب عبر واتساب 💬
                </button>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', cartUI);
    updateCartUI();
});

function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ name: name, price: price || 'غير محدد', qty: 1 });
    }
    localStorage.setItem('al_eman_cart', JSON.stringify(cart));
    updateCartUI();
    alert(`تم إضافة "${name}" إلى عربة التسوق 🛒`);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('al_eman_cart', JSON.stringify(cart));
    updateCartUI();
}

function updateCartUI() {
    const countSpan = document.getElementById('cart-count');
    const itemsDiv = document.getElementById('cart-items');
    if (!countSpan || !itemsDiv) return;

    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    countSpan.innerText = totalQty;

  if (cart.length === 0) {
        itemsDiv.innerHTML = '<p style="text-align:center; color:#777;">العربة فارغة حالياً</p>';
        return;
    }

    itemsDiv.innerHTML = '';
    cart.forEach((item, index) => {
        itemsDiv.innerHTML += `
            <div style="display:flex; justify-content:space-between; align-items:center; background:#f9f9f9; padding:10px; margin-bottom:8px; border-radius:6px; border:1px solid #eee;">
                <div>
                    <strong>${item.name}</strong> (الكمية: ${item.qty})<br>
                    <small style="color:#d97706;">السعر: ${item.price}</small>
                </div>
                <button onclick="removeFromCart(${index})" style="background:#dc3545; color:white; border:none; padding:5px 8px; border-radius:4px; cursor:pointer;">حذف</button>
            </div>
        `;
    });
}

function sendWhatsAppOrder() {
    if (cart.length === 0) {
        alert("عربة التسوق فارغة! أضف منتجات أولاً.");
        return;
    }
    let message = "السلام عليكم، أريد طلب الأصناف التالية من مجموعة الإيمان:%0A%0A";
    cart.forEach((item, i) => {
        message += `${i + 1}- ${item.name} | الكمية: ${item.qty} | السعر: ${item.price}%0A`;
    });
 const baseUrl = ["https:/", "wa.me", WHATSAPP_NUMBER].join("/");
window.open(baseUrl + "?text=" + message, '_blank');
}
function toggleCart() {
    const modal = document.getElementById('cart-modal');
    if (!modal) return;
    const isHidden = window.getComputedStyle(modal).display === 'none';
    modal.style.display = isHidden ? 'flex' : 'none';
}