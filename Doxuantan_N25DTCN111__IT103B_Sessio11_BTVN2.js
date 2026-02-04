let products = [];
let choice;

do {
  choice = +prompt(
    "===== QUẢN LÝ SẢN PHẨM =====\n" +
    "1. Thêm sản phẩm\n" +
    "2. Hiển thị tất cả sản phẩm\n" +
    "3. Hiển thị chi tiết sản phẩm theo ID\n" +
    "4. Cập nhật sản phẩm theo ID\n" +
    "5. Xóa sản phẩm theo ID\n" +
    "6. Lọc sản phẩm theo khoảng giá\n" +
    "0. Thoát"
  );

  switch (choice) {
    case 1: {
      let id = +prompt("Nhập ID sản phẩm:");
      let name = prompt("Nhập tên sản phẩm:");
      let price = +prompt("Nhập giá sản phẩm:");
      let category = prompt("Nhập danh mục:");
      let quantity = +prompt("Nhập số lượng:");

      let product = { id, name, price, category, quantity };
      products.push(product);

      alert("✅ Thêm sản phẩm thành công!");
      break;
    }

    case 2: {
      if (products.length === 0) {
        alert("❌ Danh sách sản phẩm trống!");
      } else {
        console.table(products);
      }
      break;
    }

    case 3: {
      let id = +prompt("Nhập ID sản phẩm cần xem:");
      let product = products.find(p => p.id === id);

      if (product) {
        console.table([product]);
      } else {
        alert("❌ Không tìm thấy sản phẩm!");
      }
      break;
    }

    case 4: {
      let id = +prompt("Nhập ID sản phẩm cần cập nhật:");
      let index = products.findIndex(p => p.id === id);

      if (index !== -1) {
        products[index].name = prompt("Tên mới:", products[index].name);
        products[index].price = +prompt("Giá mới:", products[index].price);
        products[index].category = prompt("Danh mục mới:", products[index].category);
        products[index].quantity = +prompt("Số lượng mới:", products[index].quantity);

        alert("✅ Cập nhật thành công!");
      } else {
        alert("❌ Không tìm thấy sản phẩm!");
      }
      break;
    }

    case 5: {
      let id = +prompt("Nhập ID sản phẩm cần xóa:");
      let index = products.findIndex(p => p.id === id);

      if (index !== -1) {
        products.splice(index, 1);
        alert("✅ Xóa sản phẩm thành công!");
      } else {
        alert("❌ Không tìm thấy sản phẩm!");
      }
      break;
    }

    case 6: {
      let minPrice = +prompt("Nhập giá thấp nhất:");
      let maxPrice = +prompt("Nhập giá cao nhất:");

      let result = products.filter(
        p => p.price >= minPrice && p.price <= maxPrice
      );

      if (result.length > 0) {
        console.table(result);
      } else {
        alert("❌ Không có sản phẩm trong khoảng giá!");
      }
      break;
    }

    case 0:
      alert("👋 Thoát chương trình!");
      break;

    default:
      alert("⚠️ Lựa chọn không hợp lệ!");
  }

} while (choice !== 0);
