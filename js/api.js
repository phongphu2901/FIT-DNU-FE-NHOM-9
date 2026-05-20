class APIResource {
  constructor(apiBaseURL, resourceName) {
    this.resourceName = resourceName;
    this.baseUrl = `${apiBaseURL}/${resourceName}`;
  }

  async layDanhSach() {
    const response = await fetch(this.baseUrl);

    if (!response.ok) {
      throw new Error(`Không thể lấy danh sách ${this.resourceName}`);
    }

    const data = await response.json();
    console.log(`Danh sách ${this.resourceName}:`, data);
    return data;
  }

  async layMotPhan(id) {
    const response = await fetch(`${this.baseUrl}/${id}`);

    if (!response.ok) {
      throw new Error(`Không thể lấy ${this.resourceName} có id = ${id}`);
    }

    const data = await response.json();
    console.log(`Một ${this.resourceName}:`, data);
    return data;
  }

  async themMoi(dinhNghia) {
    const response = await fetch(this.baseUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dinhNghia),
    });

    if (!response.ok) {
      throw new Error(`Không thể thêm ${this.resourceName}`);
    }

    const data = await response.json();
    console.log(`Đã thêm ${this.resourceName}:`, data);
    return data;
  }

  async capNhat(id, thongTinMoi) {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(thongTinMoi),
    });

    if (!response.ok) {
      throw new Error(`Không thể cập nhật ${this.resourceName} có id = ${id}`);
    }

    const data = await response.json();
    console.log(`Đã cập nhật ${this.resourceName}:`, data);
    return data;
  }

  async xoa(id) {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error(`Không thể xóa ${this.resourceName} có id = ${id}`);
    }

    const data = await response.json();
    console.log(`Đã xóa ${this.resourceName}:`, data);
    return data;
  }
}

const API_URL = "https://69fae83888a7af0ecca7ea41.mockapi.io/api/v1/:endpoint"

const ordersAPI= new APIResource(API_URL, "orders");

async function main() {
    try{
        const.danhSachAo = await ordersAPI.layDanhSach();
        console.log(danhSachAo);

    } catch(error){
        console.error("Lỗi: ",error);
    }
    
}