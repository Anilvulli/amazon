import { Injectable } from '@angular/core';
import { Product } from '../models/product';
@Injectable({
  providedIn: 'root',
})
export class Productservice {
  private products:Product[]=[
     {
      id: 1,
      name: 'Samsung Galaxy Smartphone',
      category: 'Mobiles',
      price: 15999,
      oldPrice: 19999,
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
      description: 'Powerful smartphone with excellent display.'
    },
    {
      id: 2,
      name: 'Wireless Headphones',
      category: 'Electronics',
      price: 1999,
      oldPrice: 2999,
      rating: 4.3,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
      description: 'Premium wireless headphones.'
    },
    {
      id: 3,
      name: 'Smart Watch',
      category: 'Electronics',
      price: 2499,
      oldPrice: 3999,
      rating: 4.2,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
      description: 'Smart watch with fitness tracking.'
    },
    {
      id: 4,
      name: 'Running Shoes',
      category: 'Fashion',
      price: 1499,
      oldPrice: 2499,
      rating: 4.1,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
      description: 'Comfortable running shoes.'
    },
    {
      id: 5,
      name: 'Laptop',
      category: 'Computers',
      price: 45999,
      oldPrice: 52999,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
      description: 'High performance laptop for work.'
    },
    {
      id: 6,
      name: 'Digital Camera',
      category: 'Electronics',
      price: 28999,
      oldPrice: 32999,
      rating: 4.4,
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
      description: 'Capture beautiful photographs.'
    },
    {
  id: 7,
  name: 'iPhone 15',
  category: 'Mobiles',
  price: 54999,
  oldPrice: 59999,
  rating: 4.7,
  image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
  description: 'Apple iPhone with advanced camera and powerful performance.'
},
{
  id: 8,
  name: 'Bluetooth Speaker',
  category: 'Electronics',
  price: 1799,
  oldPrice: 2499,
  rating: 4.3,
  image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
  description: 'Portable Bluetooth speaker with powerful sound.'
},
{
  id: 9,
  name: 'Gaming Laptop',
  category: 'Computers',
  price: 74999,
  oldPrice: 84999,
  rating: 4.8,
  image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500',
  description: 'High-performance gaming laptop.'
},
{
  id: 10,
  name: 'Mechanical Keyboard',
  category: 'Electronics',
  price: 2999,
  oldPrice: 3999,
  rating: 4.4,
  image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
  description: 'RGB mechanical keyboard for gaming and typing.'
},
{
  id: 11,
  name: 'Wireless Mouse',
  category: 'Electronics',
  price: 799,
  oldPrice: 1299,
  rating: 4.2,
  image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500',
  description: 'Ergonomic wireless mouse with precision tracking.'
},
{
  id: 12,
  name: 'Men Casual T-Shirt',
  category: 'Fashion',
  price: 599,
  oldPrice: 999,
  rating: 4.1,
  image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
  description: 'Comfortable cotton casual T-shirt.'
},
{
  id: 13,
  name: 'Men Running Jacket',
  category: 'Fashion',
  price: 1499,
  oldPrice: 2199,
  rating: 4.3,
  image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
  description: 'Stylish lightweight jacket for everyday wear.'
},
{
  id: 14,
  name: 'Ladies Handbag',
  category: 'Fashion',
  price: 1299,
  oldPrice: 1999,
  rating: 4.4,
  image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500',
  description: 'Elegant handbag with spacious storage.'
},
{
  id: 15,
  name: 'Sunglasses',
  category: 'Fashion',
  price: 899,
  oldPrice: 1499,
  rating: 4.2,
  image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500',
  description: 'Trendy sunglasses with UV protection.'
},
{
  id: 16,
  name: 'Travel Backpack',
  category: 'Accessories',
  price: 1199,
  oldPrice: 1799,
  rating: 4.5,
  image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
  description: 'Durable backpack for travel and everyday use.'
},
{
  id: 17,
  name: 'DSLR Camera',
  category: 'Electronics',
  price: 38999,
  oldPrice: 44999,
  rating: 4.6,
  image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
  description: 'Professional camera for high-quality photography.'
},
{
  id: 18,
  name: 'LED Television',
  category: 'Electronics',
  price: 32999,
  oldPrice: 39999,
  rating: 4.5,
  image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500',
  description: 'Smart LED television with stunning picture quality.'
},
{
  id: 19,
  name: 'Coffee Maker',
  category: 'Home & Kitchen',
  price: 2499,
  oldPrice: 3299,
  rating: 4.2,
  image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500',
  description: 'Easy-to-use coffee maker for your home.'
},
{
  id: 20,
  name: 'Office Chair',
  category: 'Home & Kitchen',
  price: 5999,
  oldPrice: 7999,
  rating: 4.4,
  image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=500',
  description: 'Comfortable ergonomic chair for office work.'
},
{
  id: 21,
  name: 'Table Lamp',
  category: 'Home & Kitchen',
  price: 999,
  oldPrice: 1499,
  rating: 4.1,
  image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500',
  description: 'Modern table lamp for bedroom and office.'
},
{
  id: 22,
  name: 'Sports Water Bottle',
  category: 'Accessories',
  price: 499,
  oldPrice: 799,
  rating: 4.3,
  image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500',
  description: 'Reusable water bottle for gym and outdoor activities.'
},
{
  id: 23,
  name: 'Digital Tablet',
  category: 'Computers',
  price: 18999,
  oldPrice: 22999,
  rating: 4.5,
  image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500',
  description: 'Lightweight tablet for entertainment and productivity.'
},
{
  id: 24,
  name: 'Fitness Dumbbells',
  category: 'Sports',
  price: 1499,
  oldPrice: 1999,
  rating: 4.4,
  image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=500',
  description: 'Durable dumbbells for home workouts.'
},
{
  id: 25,
  name: 'Football',
  category: 'Sports',
  price: 699,
  oldPrice: 999,
  rating: 4.2,
  image: 'https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?w=500',
  description: 'Durable football for outdoor sports.'
},
{
  id: 26,
  name: 'Wall Clock',
  category: 'Home & Kitchen',
  price: 799,
  oldPrice: 1199,
  rating: 4.3,
  image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=500',
  description: 'Modern decorative wall clock for your home.'
}
,
{
  id: 27,
  name: 'Samsung Galaxy S24',
  category: 'Mobiles',
  price: 49999,
  oldPrice: 55999,
  rating: 4.7,
  image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500',
  description: 'Premium smartphone with advanced camera technology.'
},
{
  id: 28,
  name: 'OnePlus Smartphone',
  category: 'Mobiles',
  price: 29999,
  oldPrice: 34999,
  rating: 4.5,
  image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500',
  description: 'Fast and powerful smartphone with smooth performance.'
},
{
  id: 29,
  name: 'Google Pixel Phone',
  category: 'Mobiles',
  price: 39999,
  oldPrice: 45999,
  rating: 4.6,
  image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500',
  description: 'Smartphone with excellent photography features.'
},
{
  id: 30,
  name: 'Gaming Headset',
  category: 'Electronics',
  price: 2499,
  oldPrice: 3499,
  rating: 4.4,
  image: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=500',
  description: 'Comfortable gaming headset with clear audio.'
},
{
  id: 31,
  name: 'AirPods Wireless Earbuds',
  category: 'Electronics',
  price: 3999,
  oldPrice: 4999,
  rating: 4.5,
  image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500',
  description: 'Compact wireless earbuds with quality sound.'
},
{
  id: 32,
  name: 'Portable Power Bank',
  category: 'Electronics',
  price: 1299,
  oldPrice: 1799,
  rating: 4.3,
  image: 'https://m.media-amazon.com/images/I/71nMvplG3zL._AC_UF1000,1000_QL80_.jpg',
  description: 'Portable power bank for charging devices.'
},
{
  id: 33,
  name: 'External Hard Drive',
  category: 'Computers',
  price: 4999,
  oldPrice: 5999,
  rating: 4.5,
  image: 'https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=500',
  description: 'External storage for your important files.'
},
{
  id: 34,
  name: 'Wireless Router',
  category: 'Electronics',
  price: 1899,
  oldPrice: 2499,
  rating: 4.2,
  image: 'https://images.unsplash.com/photo-1647427060118-4911c9821b82?w=500',
  description: 'High-speed wireless router for home and office.'
},
{
  id: 35,
  name: 'Computer Monitor',
  category: 'Computers',
  price: 11999,
  oldPrice: 14999,
  rating: 4.6,
  image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500',
  description: 'Full HD monitor for work and entertainment.'
},
{
  id: 36,
  name: 'Webcam',
  category: 'Computers',
  price: 1999,
  oldPrice: 2799,
  rating: 4.3,
  image: 'https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=500',
  description: 'HD webcam for video calls and online meetings.'
},
{
  id: 37,
  name: 'Men Formal Shirt',
  category: 'Fashion',
  price: 899,
  oldPrice: 1399,
  rating: 4.2,
  image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500',
  description: 'Classic formal shirt for office and occasions.'
},
{
  id: 38,
  name: 'Men Denim Jeans',
  category: 'Fashion',
  price: 1199,
  oldPrice: 1799,
  rating: 4.4,
  image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500',
  description: 'Comfortable denim jeans for everyday wear.'
},
{
  id: 39,
  name: 'Women Casual Dress',
  category: 'Fashion',
  price: 1499,
  oldPrice: 2199,
  rating: 4.5,
  image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500',
  description: 'Elegant casual dress with modern styling.'
},
{
  id: 40,
  name: 'Running Sneakers',
  category: 'Fashion',
  price: 1999,
  oldPrice: 2999,
  rating: 4.4,
  image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
  description: 'Lightweight sneakers for running and walking.'
},
{
  id: 41,
  name: 'Leather Wallet',
  category: 'Accessories',
  price: 699,
  oldPrice: 999,
  rating: 4.2,
  image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=500',
  description: 'Stylish wallet with multiple card slots.'
},
{
  id: 42,
  name: 'Leather Wrist Watch',
  category: 'Accessories',
  price: 1799,
  oldPrice: 2499,
  rating: 4.3,
  image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500',
  description: 'Classic wristwatch with a premium leather strap.'
},
{
  id: 43,
  name: 'Travel Suitcase',
  category: 'Accessories',
  price: 3499,
  oldPrice: 4499,
  rating: 4.5,
  image: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=500',
  description: 'Spacious suitcase for comfortable travel.'
},
{
  id: 44,
  name: 'Kitchen Mixer Grinder',
  category: 'Home & Kitchen',
  price: 2999,
  oldPrice: 3999,
  rating: 4.4,
  image: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=500',
  description: 'Powerful mixer grinder for everyday cooking.'
},
{
  id: 45,
  name: 'Electric Kettle',
  category: 'Home & Kitchen',
  price: 999,
  oldPrice: 1499,
  rating: 4.3,
  image: 'https://m.media-amazon.com/images/I/71etNQVvrcL._AC_UF894,1000_QL80_.jpg',
  description: 'Fast electric kettle for hot water and beverages.'
},
{
  id: 46,
  name: 'Air Fryer',
  category: 'Home & Kitchen',
  price: 4999,
  oldPrice: 6499,
  rating: 4.5,
  image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500',
  description: 'Modern air fryer for convenient cooking.'
},
{
  id: 47,
  name: 'Bedside Table',
  category: 'Home & Kitchen',
  price: 2499,
  oldPrice: 3299,
  rating: 4.2,
  image: 'https://images.unsplash.com/photo-1499933374294-4584851497cc?w=500',
  description: 'Modern bedside furniture for your bedroom.'
},
{
  id: 48,
  name: 'Yoga Mat',
  category: 'Sports',
  price: 799,
  oldPrice: 1199,
  rating: 4.4,
  image: 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=500',
  description: 'Non-slip yoga mat for exercise and meditation.'
},
{
  id: 49,
  name: 'Cricket Bat',
  category: 'Sports',
  price: 1799,
  oldPrice: 2499,
  rating: 4.5,
  image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=500',
  description: 'Quality cricket bat for practice and matches.'
},
{
  id: 50,
  name: 'Badminton Racket',
  category: 'Sports',
  price: 999,
  oldPrice: 1499,
  rating: 4.3,
  image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=500',
  description: 'Lightweight badminton racket for beginners.'
},
{
  id: 51,
  name: 'Football Shoes',
  category: 'Sports',
  price: 2199,
  oldPrice: 2999,
  rating: 4.4,
  image: 'https://images.unsplash.com/photo-1511886929837-354d827aae26?w=500',
  description: 'Comfortable shoes designed for football.'
},
{
  id: 52,
  name: 'Smart Home Speaker',
  category: 'Electronics',
  price: 3499,
  oldPrice: 4499,
  rating: 4.5,
  image: 'https://images.unsplash.com/photo-1543512214-318c7553f230?w=500',
  description: 'Smart speaker for music and voice assistance.'
},
{
  id: 53,
  name: 'Electric Hair Dryer',
  category: 'Beauty',
  price: 1299,
  oldPrice: 1799,
  rating: 4.2,
  image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=500',
  description: 'Hair dryer with adjustable heat settings.'
},
{
  id: 54,
  name: 'Skincare Set',
  category: 'Beauty',
  price: 999,
  oldPrice: 1499,
  rating: 4.3,
  image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500',
  description: 'Daily skincare essentials for your routine.'
},
{
  id: 55,
  name: 'Perfume',
  category: 'Beauty',
  price: 1499,
  oldPrice: 1999,
  rating: 4.4,
  image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500',
  description: 'Elegant fragrance for everyday occasions.'
},
{
  id: 56,
  name: 'Decorative Flower Vase',
  category: 'Home & Kitchen',
  price: 699,
  oldPrice: 999,
  rating: 4.2,
  image: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=500',
  description: 'Beautiful decorative vase for home interiors.'
}
,
{
  id: 57,
  name: 'Apple MacBook Air',
  category: 'Computers',
  price: 89999,
  oldPrice: 99999,
  rating: 4.8,
  image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
  description: 'Lightweight laptop with powerful performance.'
},
{
  id: 58,
  name: 'Gaming Mouse',
  category: 'Electronics',
  price: 1499,
  oldPrice: 2199,
  rating: 4.5,
  image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500',
  description: 'Precision gaming mouse with ergonomic design.'
},
{
  id: 59,
  name: 'USB-C Hub',
  category: 'Computers',
  price: 1299,
  oldPrice: 1799,
  rating: 4.3,
  image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=500',
  description: 'Multi-port USB-C hub for laptops.'
},
{
  id: 60,
  name: 'Smart LED Bulb',
  category: 'Electronics',
  price: 499,
  oldPrice: 799,
  rating: 4.2,
  image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500',
  description: 'Energy-efficient smart lighting for your home.'
},
{
  id: 61,
  name: 'Wireless Charging Pad',
  category: 'Electronics',
  price: 999,
  oldPrice: 1499,
  rating: 4.4,
  image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPizWrh8oihrflju_eQFwGeAlwbPz9FClIVt75Kjk-fA&s',
  description: 'Convenient wireless charging pad.'
},
{
  id: 62,
  name: '4K Action Camera',
  category: 'Electronics',
  price: 8999,
  oldPrice: 10999,
  rating: 4.6,
  image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500',
  description: 'Compact action camera for outdoor adventures.'
},
{
  id: 63,
  name: 'Men Sports Hoodie',
  category: 'Fashion',
  price: 1299,
  oldPrice: 1899,
  rating: 4.3,
  image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500',
  description: 'Warm and comfortable sports hoodie.'
},
{
  id: 64,
  name: 'Women Sneakers',
  category: 'Fashion',
  price: 1799,
  oldPrice: 2499,
  rating: 4.5,
  image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500',
  description: 'Stylish sneakers for everyday activities.'
},
{
  id: 65,
  name: 'Leather Belt',
  category: 'Accessories',
  price: 599,
  oldPrice: 899,
  rating: 4.2,
  image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTutr-iT-nDynM8u_exO-yv-LBDlHsN4pH4lC971fGw3w&s=10',
  description: 'Classic leather belt for formal and casual outfits.'
},
{
  id: 66,
  name: 'Premium Backpack',
  category: 'Accessories',
  price: 1599,
  oldPrice: 2299,
  rating: 4.5,
  image: 'https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=500',
  description: 'Spacious backpack with multiple compartments.'
},
{
  id: 67,
  name: 'Digital Alarm Clock',
  category: 'Home & Kitchen',
  price: 799,
  oldPrice: 1199,
  rating: 4.2,
  image: 'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=500',
  description: 'Modern digital alarm clock for bedrooms.'
},
{
  id: 68,
  name: 'Electric Rice Cooker',
  category: 'Home & Kitchen',
  price: 1999,
  oldPrice: 2799,
  rating: 4.4,
  image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=500',
  description: 'Convenient electric rice cooker for daily cooking.'
},
{
  id: 69,
  name: 'Non Stick Cookware Set',
  category: 'Home & Kitchen',
  price: 2499,
  oldPrice: 3499,
  rating: 4.5,
  image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=500',
  description: 'Durable cookware set for modern kitchens.'
},
{
  id: 70,
  name: 'Vacuum Cleaner',
  category: 'Home & Kitchen',
  price: 4999,
  oldPrice: 6499,
  rating: 4.6,
  image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=500',
  description: 'Powerful vacuum cleaner for home cleaning.'
},
{
  id: 71,
  name: 'Tennis Racket',
  category: 'Sports',
  price: 1899,
  oldPrice: 2599,
  rating: 4.4,
  image: 'https://m.media-amazon.com/images/I/51WddSzL3ML._AC_UF894,1000_QL80_.jpg',
  description: 'Lightweight tennis racket for recreational play.'
},
{
  id: 72,
  name: 'Gym Training Gloves',
  category: 'Sports',
  price: 499,
  oldPrice: 799,
  rating: 4.3,
  image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThKGLX2MWe1fSJZ4rtJi6upTZNAUC0Fl_b8b9V3hda4Q&s',
  description: 'Comfortable training gloves for gym workouts.'
},
{
  id: 73,
  name: 'Adjustable Dumbbell Set',
  category: 'Sports',
  price: 2999,
  oldPrice: 3999,
  rating: 4.6,
  image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500',
  description: 'Adjustable dumbbells for home strength training.'
},
{
  id: 74,
  name: 'Cycling Helmet',
  category: 'Sports',
  price: 1199,
  oldPrice: 1699,
  rating: 4.5,
  image: 'https://omobikes.com/cdn/shop/products/1655449384604.jpg?v=1751275251',
  description: 'Protective helmet for cycling activities.'
},
{
  id: 75,
  name: 'Football Jersey',
  category: 'Fashion',
  price: 899,
  oldPrice: 1299,
  rating: 4.3,
  image: 'https://m.media-amazon.com/images/I/61VyWxwblKL._AC_UY1100_.jpg',
  description: 'Comfortable sports jersey for football fans.'
},
{
  id: 76,
  name: 'Face Wash',
  category: 'Beauty',
  price: 299,
  oldPrice: 399,
  rating: 4.2,
  image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=500',
  description: 'Gentle facial cleanser for everyday skincare.'
},
{
  id: 77,
  name: 'Makeup Brush Set',
  category: 'Beauty',
  price: 599,
  oldPrice: 899,
  rating: 4.4,
  image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500',
  description: 'Professional makeup brushes for beauty routines.'
},
{
  id: 78,
  name: 'Hair Straightener',
  category: 'Beauty',
  price: 1499,
  oldPrice: 2199,
  rating: 4.3,
  image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrdwMedqXPYNgYpunrEJiM5CctlmWOMy6KDK41RgofjQ&s=10',
  description: 'Hair styling tool with adjustable temperature.'
},
{
  id: 79,
  name: 'Men Perfume Gift Set',
  category: 'Beauty',
  price: 1999,
  oldPrice: 2799,
  rating: 4.5,
  image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=500',
  description: 'Fragrance gift set for special occasions.'
},
{
  id: 80,
  name: 'Decorative Wall Art',
  category: 'Home & Kitchen',
  price: 999,
  oldPrice: 1499,
  rating: 4.3,
  image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=500',
  description: 'Beautiful wall art for home decoration.'
},
{
  id: 81,
  name: 'Ceramic Dinner Set',
  category: 'Home & Kitchen',
  price: 1799,
  oldPrice: 2499,
  rating: 4.4,
  image: 'https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=500',
  description: 'Elegant ceramic dinnerware for family meals.'
},
{
  id: 82,
  name: 'Sofa Cushion Set',
  category: 'Home & Kitchen',
  price: 899,
  oldPrice: 1299,
  rating: 4.2,
  image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500',
  description: 'Soft decorative cushions for your living room.'
},
{
  id: 83,
  name: 'Bluetooth Fitness Band',
  category: 'Electronics',
  price: 1799,
  oldPrice: 2499,
  rating: 4.3,
  image: 'https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=500',
  description: 'Fitness band with activity and sleep tracking.'
},
{
  id: 84,
  name: 'Portable Projector',
  category: 'Electronics',
  price: 6999,
  oldPrice: 8999,
  rating: 4.5,
  image: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?w=500',
  description: 'Portable projector for home entertainment.'
},
{
  id: 85,
  name: 'Electric Shaver',
  category: 'Beauty',
  price: 1299,
  oldPrice: 1799,
  rating: 4.3,
  image: 'https://images.unsplash.com/photo-1621607512214-68297480165e?w=500',
  description: 'Rechargeable electric shaver for grooming.'
},
{
  id: 86,
  name: 'Mini Refrigerator',
  category: 'Home & Kitchen',
  price: 8999,
  oldPrice: 10999,
  rating: 4.6,
  image: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=500',
  description: 'Compact refrigerator for small spaces.'
},
{
  id: 87,
  name: 'Apple iPhone 15',
  category: 'Mobiles',
  price: 54999,
  oldPrice: 69999,
  rating: 4.7,
  image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab',
  description: 'Apple iPhone with advanced camera and powerful performance.'
},
{
  id: 88,
  name: 'OnePlus Nord CE 4',
  category: 'Mobiles',
  price: 24999,
  oldPrice: 27999,
  rating: 4.5,
  image: 'https://image01-in.oneplus.net/media/202407/04/a659a16b8b15ffa1eb5c512dfad55cbf.png',
  description: 'OnePlus smartphone with smooth performance and long battery life.'
},
{
  id: 89,
  name: 'Sony Wireless Headphones',
  category: 'Electronics',
  price: 3999,
  oldPrice: 5999,
  rating: 4.4,
  image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
  description: 'Wireless headphones with comfortable ear cushions.'
},
{
  id: 90,
  name: 'Bluetooth Portable Speaker',
  category: 'Electronics',
  price: 1999,
  oldPrice: 2999,
  rating: 4.3,
  image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1',
  description: 'Portable Bluetooth speaker with powerful sound.'
},
{
  id: 91,
  name: 'Men Casual T-Shirt',
  category: 'Fashion',
  price: 499,
  oldPrice: 999,
  rating: 4.2,
  image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab',
  description: 'Comfortable casual cotton T-shirt for everyday wear.'
},
{
  id: 92,
  name: 'Women Summer Dress',
  category: 'Fashion',
  price: 1299,
  oldPrice: 1999,
  rating: 4.5,
  image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956',
  description: 'Stylish summer dress for casual occasions.'
},
{
  id: 93,
  name: 'Running Sports Shoes',
  category: 'Footwear',
  price: 1799,
  oldPrice: 2499,
  rating: 4.4,
  image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
  description: 'Lightweight sports shoes for running and walking.'
},
{
  id: 94,
  name: 'Leather Casual Shoes',
  category: 'Footwear',
  price: 2299,
  oldPrice: 3499,
  rating: 4.3,
  image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772',
  description: 'Classic casual shoes with a comfortable design.'
},
{
  id: 95,
  name: 'Modern Office Chair',
  category: 'Furniture',
  price: 4999,
  oldPrice: 6999,
  rating: 4.5,
  image: 'https://ii1.pepperfry.com/media/catalog/product/p/r/1100x1210/pravah-office-chair-with-flexi-back-and-seat-slider-in-white-pravah-office-chair-with-flexi-back-and-ysxswa.jpg',
  description: 'Comfortable office chair for work and study.'
},
{
  id: 96,
  name: 'Wooden Study Table',
  category: 'Furniture',
  price: 5999,
  oldPrice: 7999,
  rating: 4.4,
  image: 'https://images.unsplash.com/photo-1499933374294-4584851497cc',
  description: 'Spacious wooden study table for home and office.'
},
{
  id: 97,
  name: 'Digital Wrist Watch',
  category: 'Accessories',
  price: 1499,
  oldPrice: 2499,
  rating: 4.2,
  image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30',
  description: 'Stylish digital watch for everyday use.'
},
{
  id: 98,
  name: 'Classic Sunglasses',
  category: 'Accessories',
  price: 799,
  oldPrice: 1299,
  rating: 4.1,
  image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083',
  description: 'Fashionable sunglasses with a modern frame.'
},
{
  id: 99,
  name: 'Kitchen Mixer Grinder',
  category: 'Home Appliances',
  price: 2499,
  oldPrice: 3499,
  rating: 4.3,
  image: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b',
  description: 'Useful kitchen appliance for daily food preparation.'
},
{
  id: 100,
  name: 'Electric Coffee Maker',
  category: 'Home Appliances',
  price: 2999,
  oldPrice: 3999,
  rating: 4.4,
  image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085',
  description: 'Coffee maker for preparing fresh coffee at home.'
},
{
  id: 101,
  name: 'Modern Table Lamp',
  category: 'Home Decor',
  price: 999,
  oldPrice: 1499,
  rating: 4.2,
  image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c',
  description: 'Decorative table lamp for bedrooms and study rooms.'
},
{
  id: 102,
  name: 'Indoor Green Plant',
  category: 'Home Decor',
  price: 399,
  oldPrice: 699,
  rating: 4.3,
  image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411',
  description: 'Indoor decorative plant for home and office.'
},
{
  id: 103,
  name: 'Travel Backpack',
  category: 'Bags',
  price: 1299,
  oldPrice: 1999,
  rating: 4.4,
  image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62',
  description: 'Spacious backpack suitable for travel and daily use.'
},
{
  id: 104,
  name: 'Women Handbag',
  category: 'Bags',
  price: 1599,
  oldPrice: 2499,
  rating: 4.5,
  image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3',
  description: 'Elegant handbag for everyday use and outings.'
},
{
  id: 105,
  name: 'Yoga Exercise Mat',
  category: 'Sports',
  price: 699,
  oldPrice: 999,
  rating: 4.3,
  image: 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2',
  description: 'Comfortable exercise mat for yoga and workouts.'
},
{
  id: 106,
  name: 'Adjustable Dumbbells',
  category: 'Sports',
  price: 2999,
  oldPrice: 3999,
  rating: 4.6,
  image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61',
  description: 'Adjustable dumbbells for home strength training.'
},
{
  id: 107,
  name: 'HP Pavilion Laptop',
  category: 'Laptops',
  price: 52999,
  oldPrice: 64999,
  rating: 4.5,
  image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853',
  description: 'HP laptop suitable for office work, coding and entertainment.'
},
{
  id: 108,
  name: 'Dell Inspiron Laptop',
  category: 'Laptops',
  price: 57999,
  oldPrice: 69999,
  rating: 4.4,
  image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed',
  description: 'Dell laptop designed for productivity and everyday computing.'
},
{
  id: 109,
  name: 'Mechanical Gaming Keyboard',
  category: 'Computer Accessories',
  price: 2499,
  oldPrice: 3499,
  rating: 4.6,
  image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3',
  description: 'Mechanical keyboard with responsive keys for gaming and typing.'
},
{
  id: 110,
  name: 'Wireless Gaming Mouse',
  category: 'Computer Accessories',
  price: 1299,
  oldPrice: 1999,
  rating: 4.3,
  image: 'https://images.unsplash.com/photo-1527814050087-3793815479db',
  description: 'Wireless mouse with accurate tracking and ergonomic design.'
},
{
  id: 111,
  name: '27 Inch Computer Monitor',
  category: 'Computer Accessories',
  price: 12999,
  oldPrice: 15999,
  rating: 4.5,
  image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf',
  description: 'Large display monitor for work, study and entertainment.'
},
{
  id: 112,
  name: 'HD Webcam',
  category: 'Computer Accessories',
  price: 1799,
  oldPrice: 2499,
  rating: 4.2,
  image: 'https://images.unsplash.com/photo-1587826080692-f439cd0b70da',
  description: 'HD webcam for online meetings and video calls.'
},
{
  id: 113,
  name: 'Smart LED Television',
  category: 'Televisions',
  price: 24999,
  oldPrice: 32999,
  rating: 4.5,
  image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1',
  description: 'Smart television for streaming movies and entertainment.'
},
{
  id: 114,
  name: 'Digital Camera',
  category: 'Cameras',
  price: 34999,
  oldPrice: 42999,
  rating: 4.6,
  image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32',
  description: 'Digital camera for photography and video recording.'
},
{
  id: 115,
  name: 'Travel Trolley Suitcase',
  category: 'Travel',
  price: 2999,
  oldPrice: 4499,
  rating: 4.3,
  image: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87',
  description: 'Durable travel suitcase with convenient storage space.'
},
{
  id: 116,
  name: 'Stainless Steel Water Bottle',
  category: 'Kitchen',
  price: 499,
  oldPrice: 799,
  rating: 4.4,
  image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8',
  description: 'Reusable stainless steel water bottle for everyday use.'
},
{
  id: 117,
  name: 'Non Stick Cookware Set',
  category: 'Kitchen',
  price: 1999,
  oldPrice: 2999,
  rating: 4.3,
  image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f',
  description: 'Kitchen cookware set for convenient everyday cooking.'
},
{
  id: 118,
  name: 'Electric Rice Cooker',
  category: 'Home Appliances',
  price: 1899,
  oldPrice: 2499,
  rating: 4.2,
  image: 'https://images.unsplash.com/photo-1585515320310-259814833e62',
  description: 'Electric rice cooker for easy meal preparation.'
},
{
  id: 119,
  name: 'Air Fryer',
  category: 'Home Appliances',
  price: 4999,
  oldPrice: 6499,
  rating: 4.5,
  image: 'https://m.media-amazon.com/images/I/51+iXSXglVL._AC_UF894,1000_QL80_.jpg',
  description: 'Air fryer for convenient cooking with less oil.'
},
{
  id: 120,
  name: 'Premium Bedsheet Set',
  category: 'Home Decor',
  price: 1199,
  oldPrice: 1799,
  rating: 4.4,
  image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304',
  description: 'Soft and comfortable bedsheet set for bedrooms.'
},
{
  id: 121,
  name: 'Wall Clock',
  category: 'Home Decor',
  price: 599,
  oldPrice: 999,
  rating: 4.1,
  image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c',
  description: 'Modern wall clock for home decoration.'
},
{
  id: 122,
  name: 'Fitness Smart Band',
  category: 'Wearables',
  price: 1999,
  oldPrice: 2999,
  rating: 4.3,
  image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6Zm804iP05SqfsYFwukGgd1yzpQnuV2A56KAeNtMdjhI1FfRGlK0E5aU&s=10',
  description: 'Fitness band for tracking daily activity and workouts.'
},
{
  id: 123,
  name: 'Smart Watch',
  category: 'Wearables',
  price: 2499,
  oldPrice: 3999,
  rating: 4.4,
  image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30',
  description: 'Smartwatch with a modern design for everyday use.'
},
{
  id: 124,
  name: 'Cricket Bat',
  category: 'Sports',
  price: 1499,
  oldPrice: 2199,
  rating: 4.5,
  image: 'https://shop.teamsg.in/cdn/shop/files/1_5c7895c0-14bb-461c-bcd3-ea3b77c50c3f.webp?v=1784379731&width=1946',
  description: 'Cricket bat suitable for practice and recreational games.'
},
{
  id: 125,
  name: 'Football',
  category: 'Sports',
  price: 799,
  oldPrice: 1199,
  rating: 4.4,
  image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeiNgm7GJTClnoY-CTY8WNFePfYb1u-xQl5wGEDy1pX_4ka5HhZB272oF5&s=10',
  description: 'Durable football for training and outdoor games.'
},
{
  id: 126,
  name: 'Badminton Racket Set',
  category: 'Sports',
  price: 999,
  oldPrice: 1499,
  rating: 4.3,
  image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfIf9vIs6ZeH1hc2uTmFBZGulMXAQ87hqxp2onDuQeqg&s=10',
  description: 'Badminton racket set for beginners and recreational players.'
}
]
getproducts(): Product[]{
    return this.products;
  }
getProductById(id:number):Product|undefined{
    return this.products.find(product =>product.id ===id);
  }

addProduct(product: Product): void {
  const newId = this.products.length > 0
    ? Math.max(...this.products.map(p => p.id)) + 1
    : 1;

  this.products.push({
    ...product,
    id: newId
  });
}

deleteProduct(id: number): void {
  this.products = this.products.filter(
    product => product.id !== id
  );
}

updateProduct(updatedProduct: Product): void {
  const index = this.products.findIndex(
    product => product.id === updatedProduct.id
  );

  if (index !== -1) {
    this.products[index] = updatedProduct;
  }
}

}
