type Category = {
  id: string;
  name: string;
};

type Product = {
  id: string;
  name: string;
  price: number;
  category: Category;
  discount?: number;
};
const listProduct: Product[] = [
  {
    id: "P001",
    name: "Áo sơ mi",
    price: 300000,
    discount: 0.2,
    category: {
      id: "C01",
      name: "Thời trang nam"
    }
  },
  {
    id: "P002",
    name: "Quần jeans",
    price: 500000,
    category: {
      id: "C01",
      name: "Thời trang nam"
    }
  },
  {
    id: "P003",
    name: "Giày thể thao",
    price: 800000,
    discount: 0.1,
    category: {
      id: "C02",
      name: "Giày dép"
    }
  }
];
function getFinalPrice(product: Product): number {
  if (product.discount !== undefined) {
    return product.price * (1 - product.discount);
  }
  return product.price;
}
function printProductInfo(product: Product): void {
  console.log(`Tên: ${product.name}`);
  console.log(`Giá gốc: ${product.price.toLocaleString("vi-VN")} VND`);
  
  if (product.discount !== undefined) {
    const finalPrice = getFinalPrice(product);
    console.log(`Giá sau giảm: ${finalPrice.toLocaleString("vi-VN")} VND`);
  }

  console.log(`Danh mục: ${product.category.name}`);
}
for (const p of listProduct) {
  printProductInfo(p);
}
