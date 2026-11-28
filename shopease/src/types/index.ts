export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    category: string;
    image: string;
    rating: number;
    stock: number;
}

export interface CartItem {
    product: Product;
    quantity: number;
}

export interface CustomersDetails {
    fullName: string;
    email: string;
    phone: string;
    address: string;
}