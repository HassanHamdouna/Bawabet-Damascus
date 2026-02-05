document.addEventListener('DOMContentLoaded', () => {
    renderCheckout();
});

let baseTotal = 0;

function renderCheckout() {
    const cart = JSON.parse(localStorage.getItem('temp_cart')) || [];
    const container = document.getElementById('checkout-items');
    const totalEl = document.getElementById('total-amount');
    baseTotal = 0;

    if (cart.length === 0) {
        container.innerHTML = "<p style='text-align:center; padding:20px;'>السلة فارغة</p>";
        totalEl.textContent = "0.00 د.ت";
        return;
    }

    container.innerHTML = cart.map((item, index) => {
        const itemTotal = item.price * item.quantity;
        baseTotal += itemTotal;
        return `
            <div class="checkout-item">
                <div class="item-info">
                    <strong>${item.name}</strong>
                </div>
                <div class="quantity-controls">
                    <button class="qty-btn" onclick="updateQty(${index}, -1)">-</button>
                    <span class="qty-number">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQty(${index}, 1)">+</button>
                </div>

                <div class="item-total-price">
                    ${itemTotal.toFixed(2)} د.ت
                </div>

                <button class="delete-item" onclick="removeItem(${index})">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `;
    }).join('');

    updateTotalWithDelivery(); // لتحديث الإجمالي مع خيار التوصيل الحالي
}

// زيادة أو نقصان الكمية
window.updateQty = function(index, change) {
    let cart = JSON.parse(localStorage.getItem('temp_cart')) || [];
    if (cart[index]) {
        cart[index].quantity += change;
        if (cart[index].quantity <= 0) {
            return removeItem(index);
        }
        localStorage.setItem('temp_cart', JSON.stringify(cart));
        renderCheckout();
    }
};

// حذف عنصر تماماً
window.removeItem = function(index) {
    let cart = JSON.parse(localStorage.getItem('temp_cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('temp_cart', JSON.stringify(cart));
    renderCheckout();
};

function toggleDelivery() {
    const orderType = document.getElementById('order-type').value;
    const deliverySection = document.getElementById('delivery-section');
    deliverySection.style.display = (orderType === 'delivery') ? 'block' : 'none';
    updateTotalWithDelivery();
}

function updateTotalWithDelivery() {
    const orderType = document.getElementById('order-type').value;
    const deliverySelect = document.getElementById('delivery-location');
    const deliveryPrice = (orderType === 'delivery') ? parseFloat(deliverySelect.options[deliverySelect.selectedIndex].getAttribute('data-price') || 0) : 0;
    
    const finalTotal = baseTotal + deliveryPrice;
    document.getElementById('total-amount').textContent = finalTotal.toFixed(2) + " د.ت";
}

function sendOrder() {
    const cart = JSON.parse(localStorage.getItem('temp_cart')) || [];
    const name = document.getElementById('cust-name').value.trim();
    const phone = document.getElementById('cust-phone').value.trim();
    const orderType = document.getElementById('order-type').value;
    const deliveryLocation = document.getElementById('delivery-location').value;
    const notes = document.getElementById('cust-notes').value.trim();

    // التحقق من البيانات الأساسية
    if (!name || !phone || cart.length === 0) { 
        alert("الرجاء إدخال الاسم ورقم الهاتف واختيار الأصناف."); 
        return; 
    }
    
    if (phone.length < 8) { 
        alert("الرجاء إدخال رقم هاتف صحيح"); 
        return; 
    }

    // --- بناء الرسالة بدون أسعار (الكمية والاسم فقط) ---
    let message = `*📦 طـلـب جـديـد مـن الـمـوقـع* %0A`;
    message += `*مطعم مشاوي بوابة دمشق* %0A`;
    message += `==========================%0A%0A`;
    
    message += `*👤 الزبون:* ${name}%0A`;
    message += `*📞 الهاتف:* ${phone}%0A`;
    message += `*📍 الاستلام:* ${orderType === 'pickup' ? '🏃 من المطعم' : '🚚 توصيل إلى ' + deliveryLocation}%0A`;
    
    message += `%0A*📝 قائمة الطلبات:*%0A`;
    message += `--------------------------%0A`;
    
    // هنا قمنا بتعديل الحلقة لعرض الكمية والاسم فقط
    cart.forEach(item => {
        message += `• ${item.quantity} × ${item.name}%0A`;
    });

    message += `--------------------------%0A`;

    if (notes) {
        message += `%0A*💡 ملاحظات الزبون:*%0A${notes}%0A`;
    }


    // توجيه للواتساب
    const whatsappNumber = "21625943190";
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
}
