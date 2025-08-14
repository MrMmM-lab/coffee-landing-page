// คำนวณราคารวม
function calculateTotal() {
    let total = 0;
    const orderItems = document.querySelectorAll('.order-item');
    orderItems.forEach(item => {
        const quantity = parseInt(item.querySelector('.quantity-input').value);
        const price = parseInt(item.querySelector('.item-price').dataset.price);
        total += quantity * price;
    });
    document.getElementById('subtotal').textContent = total;
    
    // คำนวณค่าส่ง
    const deliveryOption = document.querySelector('input[name="delivery"]:checked');
    const deliveryFee = deliveryOption ? parseInt(deliveryOption.dataset.fee) : 0;
    document.getElementById('delivery-fee').textContent = deliveryFee;
    
    // คำนวณราคารวมทั้งหมด
    const grandTotal = total + deliveryFee;
    document.getElementById('total').textContent = grandTotal;
}

// เพิ่มสินค้าลงตะกร้า
function addToCart(name, price) {
    const cart = document.getElementById('cart-items');
    const orderItem = document.createElement('div');
    orderItem.className = 'order-item';
    orderItem.innerHTML = `
        <div class="item-name">${name}</div>
        <div class="item-price" data-price="${price}">฿${price}</div>
        <div class="item-quantity">
            <button onclick="updateQuantity(this, -1)">-</button>
            <input type="number" value="1" min="1" class="quantity-input" onchange="calculateTotal()">
            <button onclick="updateQuantity(this, 1)">+</button>
        </div>
        <button onclick="removeItem(this)" class="remove-btn">ลบ</button>
    `;
    cart.appendChild(orderItem);
    calculateTotal();
}

// อัพเดทจำนวนสินค้า
function updateQuantity(btn, change) {
    const input = btn.parentElement.querySelector('input');
    let value = parseInt(input.value) + change;
    value = Math.max(1, value); // ไม่ให้น้อยกว่า 1
    input.value = value;
    calculateTotal();
}

// ลบสินค้าออกจากตะกร้า
function removeItem(btn) {
    btn.parentElement.remove();
    calculateTotal();
}

// เช็คระยะทางและคำนวณค่าส่ง
function checkDeliveryDistance() {
    const distance = document.getElementById('delivery-distance').value;
    const deliveryOptions = document.querySelectorAll('input[name="delivery"]');
    
    deliveryOptions.forEach(option => {
        if (distance > 5 && option.id === 'delivery-normal') {
            option.disabled = true;
            option.checked = false;
        } else {
            option.disabled = false;
        }
    });
    
    calculateTotal();
}

// ส่งคำสั่งซื้อ
function submitOrder() {
    const items = document.querySelectorAll('.order-item');
    if (items.length === 0) {
        alert('กรุณาเลือกสินค้าก่อนสั่งซื้อ');
        return;
    }
    
    const deliveryOption = document.querySelector('input[name="delivery"]:checked');
    if (!deliveryOption) {
        alert('กรุณาเลือกวิธีการจัดส่ง');
        return;
    }
    
    const address = document.getElementById('delivery-address').value;
    if (deliveryOption.id !== 'pickup' && !address.trim()) {
        alert('กรุณาระบุที่อยู่จัดส่ง');
        return;
    }
    
    // สร้างข้อความสรุปคำสั่งซื้อ
    let orderSummary = 'ขอบคุณสำหรับคำสั่งซื้อ\n\nรายการสินค้า:\n';
    items.forEach(item => {
        const name = item.querySelector('.item-name').textContent;
        const quantity = item.querySelector('.quantity-input').value;
        const price = item.querySelector('.item-price').dataset.price;
        orderSummary += `${name} x${quantity} = ฿${quantity * price}\n`;
    });
    
    orderSummary += `\nค่าจัดส่ง: ฿${document.getElementById('delivery-fee').textContent}`;
    orderSummary += `\nยอดรวมทั้งสิ้น: ฿${document.getElementById('total').textContent}`;
    
    if (deliveryOption.id !== 'pickup') {
        orderSummary += `\n\nที่อยู่จัดส่ง: ${address}`;
    }
    
    alert(orderSummary);
    // รีเซ็ตฟอร์ม
    document.getElementById('cart-items').innerHTML = '';
    document.getElementById('delivery-address').value = '';
    document.getElementById('delivery-distance').value = '';
    calculateTotal();
}
