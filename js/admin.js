let adminProductList = [];
let isEditMode = false; 
document.addEventListener('DOMContentLoaded', () => {
    loadAdminProducts();

    document.getElementById('btn-add-new').addEventListener('click', resetForm);

    document.getElementById('btn-save-product').addEventListener('click', saveProduct);
});


function loadAdminProducts() {
    fetch(API_PRODUCTS)
        .then(response => {
            if (!response.ok) {
                alert('Lỗi kết nối khi tải danh sách!');
                return;
            }
            return response.json();
        })
        .then(data => {
            adminProductList = data;
            renderAdminTable(adminProductList);
        })
        .catch(error => console.error('Lỗi:', error));
}

function renderAdminTable(products) {
    const tbody = document.getElementById('admin-product-list');
    tbody.innerHTML = '';

    if (products.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center">Chưa có sản phẩm nào trong kho.</td></tr>';
        return;
    }

    for (let i = 0; i < products.length; i++) {
        const item = products[i];
        
        const tr = `
            <tr>
                <td class="fw-bold">${item.id}</td>
                <td>
                    <img src="${item.image}" alt="ảnh" class="rounded" style="width: 50px; height: 50px; object-fit: cover;">
                </td>
                <td>${item.name}</td>
                <td class="text-danger fw-bold">${formatCurrency(item.price)}</td>
                <td><span class="badge bg-secondary">${item.category}</span></td>
                <td class="text-center">
                    <button class="btn btn-sm btn-warning me-1" onclick="openEditModal('${item.id}')">Sửa</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteProduct('${item.id}')">Xóa</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += tr;
    }
}


function saveProduct() {
    const id = document.getElementById('product-id').value;
    const name = document.getElementById('product-name').value.trim();
    const price = document.getElementById('product-price').value;
    const category = document.getElementById('product-category').value;
    const image = document.getElementById('product-image').value.trim();

    document.getElementById('error-name').classList.add('d-none');
    document.getElementById('error-price').classList.add('d-none');
    document.getElementById('error-category').classList.add('d-none');
    let hasError = false;
    
    if (name === '') {
        document.getElementById('error-name').classList.remove('d-none');
        hasError = true;
    }
    if (price <= 0 || price === '') {
        document.getElementById('error-price').classList.remove('d-none');
        hasError = true;
    }
    if (category === '') {
        document.getElementById('error-category').classList.remove('d-none');
        hasError = true;
    }

    if (hasError) return;

    const productData = {
        name: name,
        price: Number(price),
        category: category,
        image: image || 'https://via.placeholder.com/150'
    };

    if (isEditMode) {

        fetch(`${API_PRODUCTS}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(productData)
        })
        .then(res => res.json())
        .then(() => {
            alert('Cập nhật sản phẩm thành công!');
            closeModal();
            loadAdminProducts();
        });
    } else {
        fetch(API_PRODUCTS, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(productData)
        })
        .then(res => res.json())
        .then(() => {
            alert('Thêm sản phẩm mới thành công!');
            closeModal();
            loadAdminProducts(); 
        });
    }
}


function resetForm() {
    isEditMode = false;
    document.getElementById('modal-title').innerText = 'Thêm Sản Phẩm Mới';
    document.getElementById('product-form').reset();
    document.getElementById('product-id').value = '';
}

function openEditModal(productId) {
    isEditMode = true;
    document.getElementById('modal-title').innerText = 'Cập Nhật Sản Phẩm';
    
    let targetProduct = null;
    for (let i = 0; i < adminProductList.length; i++) {
        if (adminProductList[i].id === productId) {
            targetProduct = adminProductList[i];
            break;
        }
    }

    if (!targetProduct) return;

    document.getElementById('product-id').value = targetProduct.id;
    document.getElementById('product-name').value = targetProduct.name;
    document.getElementById('product-price').value = targetProduct.price;
    document.getElementById('product-category').value = targetProduct.category;
    document.getElementById('product-image').value = targetProduct.image;

    const modal = new bootstrap.Modal(document.getElementById('productModal'));
    modal.show();
}

function closeModal() {
    const modalElement = document.getElementById('productModal');
    const modalInstance = bootstrap.Modal.getInstance(modalElement);
    if (modalInstance) {
        modalInstance.hide();
    }
}

function deleteProduct(productId) {
  
    const isConfirm = confirm('Hành động này không thể hoàn tác. Bạn chắc chắn muốn xóa?');
    if (!isConfirm) return;

    fetch(`${API_PRODUCTS}/${productId}`, {
        method: 'DELETE'
    })
    .then(response => {
        if (!response.ok) {
            alert('Có lỗi xảy ra khi xóa!');
            return;
        }
        return response.json();
    })
    .then(() => {
        alert('Đã xóa sản phẩm thành công!');
        loadAdminProducts(); 
    });
}