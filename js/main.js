let productList = [];
let cart = [];

document.addEventListener('DOMContentLoaded', () => {
    fetchProducts();
    
    document.getElementById('checkout-btn').addEventListener('click', checkoutOrder);
    setupCategoryFilters(); 
    setupNavbarFilters(); 
    setupSearch();
});

function fetchProducts() {
    fetch(API_PRODUCTS)
        .then(response => {
            if (!response.ok) {
                throw new Error('Đường link API không chính xác hoặc máy chủ lỗi');
            }
            return response.json();
        })
        .then(data => {
            if (!data || !Array.isArray(data)) {
                document.getElementById('product-list').innerHTML = '<p class="text-danger">Dữ liệu lấy về không hợp lệ.</p>';
                return; 
            }
            
            productList = data;
            renderProducts(productList);
        })
        .catch(error => {
            console.error('Lỗi Fetch:', error);
            document.getElementById('product-list').innerHTML = '<p class="text-danger">Không thể tải dữ liệu từ MockAPI.</p>';
        });
}

function renderProducts(products) {
    const container = document.getElementById('product-list');
    container.innerHTML = ''; 

    if (products.length === 0) {
        container.innerHTML = '<p class="text-center w-100">Chưa có sản phẩm nào được đăng bán.</p>';
        return;
    }

    for (let i = 0; i < products.length; i++) {
        const item = products[i];
        
        // CHÚ Ý DÒNG DƯỚI ĐÂY: Áp dụng các class Responsive mới
        const cardHTML = `
            <div class="col-12 col-sm-6 col-md-4 col-lg-3 mb-5">
                <div class="card product-card h-100 shadow-sm">
                    <div class="position-relative overflow-hidden">
                        <img src="${item.image}" class="card-img-top" alt="${item.name}">
                    </div>
                    <div class="card-body d-flex flex-column">
                        <h5 class="product-title">${item.name}</h5>
                        <p class="product-price text-dark fw-bold mb-3">${formatCurrency(item.price)}</p>
                        
                        <button class="btn btn-dark-custom w-100 mt-auto" onclick="addToCart('${item.id}')">
                            THÊM VÀO GIỎ
                        </button>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += cardHTML;
    }
}

function addToCart(productId) {
    let foundProduct = null;

    for (let i = 0; i < productList.length; i++) {
        if (productList[i].id === productId) {
            foundProduct = productList[i];
            break;
        }
    }

    if (!foundProduct) return;

    let isAlreadyInCart = false;
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id === productId) {
            cart[i].quantity += 1;
            isAlreadyInCart = true;
            break;
        }
    }
    if (!isAlreadyInCart) {
        cart.push({
            id: foundProduct.id,
            name: foundProduct.name,
            price: foundProduct.price,
            quantity: 1
        });
    }

    updateCartUI();
}

function updateCartUI() {
    const tbody = document.getElementById('cart-items');
    const countSpan = document.getElementById('cart-count');
    const totalSpan = document.getElementById('cart-total');

    tbody.innerHTML = '';
    let totalMoney = 0;
    let totalItems = 0;

    if (cart.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-muted">Giỏ hàng đang trống</td></tr>';
        countSpan.innerText = '0';
        totalSpan.innerText = '0 VNĐ';
        return;
    }

    for (let i = 0; i < cart.length; i++) {
        const item = cart[i];
        const itemTotal = item.price * item.quantity;
        
        totalMoney += itemTotal;
        totalItems += item.quantity;

        const row = `
            <tr>
                <td class="align-middle">${item.name}</td>
                <td class="align-middle">
                    <input type="number" class="form-control form-control-sm text-center mx-auto" style="width: 60px;" 
                           value="${item.quantity}" min="1" 
                           onchange="updateQuantity('${item.id}', this.value)">
                </td>
                <td class="align-middle">${formatCurrency(item.price)}</td>
                <td class="align-middle fw-bold text-danger">${formatCurrency(itemTotal)}</td>
                <td class="align-middle">
                    <button class="btn btn-sm btn-danger" onclick="removeItem('${item.id}')">Xóa</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    }

    countSpan.innerText = totalItems;
    totalSpan.innerText = formatCurrency(totalMoney);
}

function updateQuantity(productId, newQuantity) {
    let qty = parseInt(newQuantity);
    if (qty <= 0) return;

    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id === productId) {
            cart[i].quantity = qty;
            break;
        }
    }
    updateCartUI();
}

function removeItem(productId) {
    let newCart = [];
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id !== productId) {
            newCart.push(cart[i]);
        }
    }
    cart = newCart;
    updateCartUI();
}

function checkoutOrder() {
    if (cart.length === 0) {
        alert('Vui lòng chọn sản phẩm trước khi thanh toán!');
        return;
    }

    let finalTotal = 0;
    for (let i = 0; i < cart.length; i++) {
        finalTotal += (cart[i].price * cart[i].quantity);
    }

    const orderPayload = {
        totalPrice: finalTotal,
        status: "Đang chờ xử lý",
        items: cart,
        createdAt: new Date().toISOString()
    };
    fetch(API_ORDERS, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderPayload)
    })
    .then(response => {
        if (!response.ok) {
            alert('Có lỗi xảy ra khi tạo đơn hàng!');
            return;
        }
        return response.json();
    })
    .then(data => {
        alert('Đặt hàng thành công! Mã đơn của bạn là: ' + data.id);
        
        cart = [];
        updateCartUI();
        
        const cartModalElement = document.getElementById('cartModal');
        const modalInstance = bootstrap.Modal.getInstance(cartModalElement);
        modalInstance.hide();
    })
    .catch(error => console.error('Lỗi hệ thống:', error));
}

function setupCategoryFilters() {

    const filterButtons = document.querySelectorAll('#category-filter .btn');

    for (let i = 0; i < filterButtons.length; i++) {
        filterButtons[i].addEventListener('click', function() {

            for (let j = 0; j < filterButtons.length; j++) {
                filterButtons[j].classList.remove('active');
            }

            this.classList.add('active');

            const selectedCategory = this.innerText.trim();

            filterProductsByCategory(selectedCategory);
        });
    }
}

function filterProductsByCategory(category) {
    if (category === 'Tất cả' || category === 'Tất cả sản phẩm') {
        renderProducts(productList);
        return; 
    }

    const filteredList = [];

    for (let i = 0; i < productList.length; i++) {
        if (productList[i].category === category) {
            filteredList.push(productList[i]);
        }
    }

    renderProducts(filteredList);
}

function setupNavbarFilters() {
    const navLinks = document.querySelectorAll('.nav-filter-link');
    
    const productSection = document.getElementById('product-list');
    for (let i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener('click', function(event) {
            event.preventDefault(); 

            const targetCategory = this.getAttribute('data-category');
            filterProductsByCategory(targetCategory);

            if (productSection) {
                const yOffset = -100; 
                const y = productSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
                
                window.scrollTo({ top: y, behavior: 'smooth' });
            }
        });
    }
}

function setupSearch() {
    const searchInput = document.getElementById('search-input');
    
    searchInput.addEventListener('input', function() {
        const keyword = this.value.trim().toLowerCase();
        executeSearch(keyword);
    });
}

function executeSearch(keyword) {
    if (keyword === '') {
        renderProducts(productList);
        return; 
    }

    const searchResult = [];

    for (let i = 0; i < productList.length; i++) {
        const productName = productList[i].name.toLowerCase();
        
        if (productName.includes(keyword)) {
            searchResult.push(productList[i]); 
        }
    }

    renderProducts(searchResult);
}