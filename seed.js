const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.product.deleteMany(); // Clear old products

  const DUMMY_CLERK_ID = "user_demo_seller_001";

  const products = [
    { name: "iPhone 15 Pro", company: "Apple", description: "Latest Apple smartphone", price: 999, image: "https://picsum.photos/id/1015/800/600", featured: true, clerkId: DUMMY_CLERK_ID },
    { name: "Samsung Galaxy S24", company: "Samsung", description: "Flagship Android phone", price: 899, image: "https://picsum.photos/id/1016/800/600", featured: true, clerkId: DUMMY_CLERK_ID },
    { name: "Nike Air Max 270", company: "Nike", description: "Comfortable running shoes", price: 129, image: "https://picsum.photos/id/201/800/600", featured: false, clerkId: DUMMY_CLERK_ID },
    { name: "Adidas Ultraboost", company: "Adidas", description: "Premium sneakers", price: 179, image: "https://picsum.photos/id/202/800/600", featured: false, clerkId: DUMMY_CLERK_ID },
    { name: "Sony WH-1000XM5", company: "Sony", description: "Noise cancelling headphones", price: 399, image: "https://picsum.photos/id/301/800/600", featured: true, clerkId: DUMMY_CLERK_ID },
    { name: "MacBook Air M3", company: "Apple", description: "Ultra thin laptop", price: 1299, image: "https://picsum.photos/id/401/800/600", featured: true, clerkId: DUMMY_CLERK_ID },
    { name: "Logitech MX Master 3S", company: "Logitech", description: "Wireless mouse", price: 79, image: "https://picsum.photos/id/501/800/600", featured: false, clerkId: DUMMY_CLERK_ID },
    { name: "JBL Flip 6", company: "JBL", description: "Bluetooth speaker", price: 129, image: "https://picsum.photos/id/601/800/600", featured: false, clerkId: DUMMY_CLERK_ID },
    { name: "Levi's Denim Jacket", company: "Levi's", description: "Classic denim jacket", price: 89, image: "https://picsum.photos/id/701/800/600", featured: false, clerkId: DUMMY_CLERK_ID },
    { name: "Nespresso Vertuo", company: "Nespresso", description: "Coffee maker", price: 149, image: "https://picsum.photos/id/801/800/600", featured: false, clerkId: DUMMY_CLERK_ID },
{ name: "Dell XPS 14 Laptop", company: "Dell", description: "High performance ultrabook", price: 1499, image: "https://picsum.photos/id/901/800/600", featured: true, clerkId: DUMMY_CLERK_ID },
    { name: "Canon EOS R50 Camera", company: "Canon", description: "Mirrorless camera for beginners", price: 699, image: "https://picsum.photos/id/1005/800/600", featured: false, clerkId: DUMMY_CLERK_ID },
    { name: "Samsung 55-inch OLED TV", company: "Samsung", description: "4K Smart OLED Television", price: 1299, image: "https://picsum.photos/id/1020/800/600", featured: true, clerkId: DUMMY_CLERK_ID },
    { name: "Dyson V15 Vacuum Cleaner", company: "Dyson", description: "Cordless powerful vacuum", price: 599, image: "https://picsum.photos/id/1030/800/600", featured: false, clerkId: DUMMY_CLERK_ID },
    { name: "Bose QuietComfort Ultra", company: "Bose", description: "Premium noise cancelling headphones", price: 429, image: "https://picsum.photos/id/1040/800/600", featured: true, clerkId: DUMMY_CLERK_ID },
    { name: "HP Spectre x360", company: "HP", description: "Convertible 2-in-1 laptop", price: 1099, image: "https://picsum.photos/id/1050/800/600", featured: false, clerkId: DUMMY_CLERK_ID },
    { name: "Under Armour HOVR Machina", company: "Under Armour", description: "Running shoes with smart sensors", price: 149, image: "https://picsum.photos/id/1060/800/600", featured: false, clerkId: DUMMY_CLERK_ID },
    { name: "KitchenAid Stand Mixer", company: "KitchenAid", description: "Professional 5-quart stand mixer", price: 399, image: "https://picsum.photos/id/1070/800/600", featured: false, clerkId: DUMMY_CLERK_ID },
    { name: "Fitbit Charge 6", company: "Fitbit", description: "Advanced fitness tracker", price: 159, image: "https://picsum.photos/id/1080/800/600", featured: false, clerkId: DUMMY_CLERK_ID },
    { name: "Ray-Ban Meta Smart Glasses", company: "Ray-Ban", description: "Smart glasses with camera", price: 299, image: "https://picsum.photos/id/1090/800/600", featured: false, clerkId: DUMMY_CLERK_ID },
    { name: "Samsung Galaxy Buds 3 Pro", company: "Samsung", description: "Premium wireless earbuds with ANC", price: 249, image: "https://picsum.photos/id/1110/800/600", featured: false, clerkId: "user_demo_seller_001" },
    { name: "Sony PlayStation 5 Slim", company: "Sony", description: "Next-gen gaming console", price: 499, image: "https://picsum.photos/id/1120/800/600", featured: true, clerkId: "user_demo_seller_001" },
    { name: "Puma RS-X Sneakers", company: "Puma", description: "Retro style chunky sneakers", price: 109, image: "https://picsum.photos/id/1130/800/600", featured: false, clerkId: "user_demo_seller_001" },
    { name: "Apple Watch Ultra 2", company: "Apple", description: "Rugged smartwatch for adventure", price: 799, image: "https://picsum.photos/id/1140/800/600", featured: true, clerkId: "user_demo_seller_001" },
    { name: "Dell 27-inch 4K Monitor", company: "Dell", description: "UltraSharp professional monitor", price: 399, image: "https://picsum.photos/id/1150/800/600", featured: false, clerkId: "user_demo_seller_001" },
    { name: "Dyson Airwrap Complete", company: "Dyson", description: "Multi-styler hair tool", price: 599, image: "https://picsum.photos/id/1160/800/600", featured: true, clerkId: "user_demo_seller_001" },
    { name: "GoPro Hero 12 Black", company: "GoPro", description: "Action camera with 5.3K video", price: 399, image: "https://picsum.photos/id/1170/800/600", featured: false, clerkId: "user_demo_seller_001" },
    { name: "KitchenAid Artisan Mixer", company: "KitchenAid", description: "5-quart stand mixer", price: 449, image: "https://picsum.photos/id/1180/800/600", featured: false, clerkId: "user_demo_seller_001" },
    { name: "Ray-Ban Wayfarer Sunglasses", company: "Ray-Ban", description: "Classic iconic sunglasses", price: 159, image: "https://picsum.photos/id/1190/800/600", featured: false, clerkId: "user_demo_seller_001" },
    { name: "Bose SoundLink Flex", company: "Bose", description: "Portable Bluetooth speaker", price: 149, image: "https://picsum.photos/id/1200/800/600", featured: false, clerkId: "user_demo_seller_001" },
    { name: "HP Pavilion Gaming Laptop", company: "HP", description: "15.6-inch gaming laptop", price: 899, image: "https://picsum.photos/id/1210/800/600", featured: false, clerkId: "user_demo_seller_001" },
    { name: "Under Armour HeatGear T-Shirt", company: "Under Armour", description: "Performance athletic shirt", price: 35, image: "https://picsum.photos/id/1220/800/600", featured: false, clerkId: "user_demo_seller_001" },
    { name: "Philips Hue Smart Bulb Starter Kit", company: "Philips", description: "Smart lighting system", price: 129, image: "https://picsum.photos/id/1230/800/600", featured: false, clerkId: "user_demo_seller_001" },
    { name: "Fitbit Versa 4 Smartwatch", company: "Fitbit", description: "Health & fitness smartwatch", price: 199, image: "https://picsum.photos/id/1240/800/600", featured: false, clerkId: "user_demo_seller_001" },
    { name: "LG 65-inch OLED TV", company: "LG", description: "Ultra HD OLED Smart TV", price: 1799, image: "https://picsum.photos/id/1250/800/600", featured: true, clerkId: "user_demo_seller_001" },
    { name: "Yeti Rambler 30oz Tumbler", company: "Yeti", description: "Stainless steel insulated tumbler", price: 45, image: "https://picsum.photos/id/1260/800/600", featured: false, clerkId: "user_demo_seller_001" },
    { name: "Canon PIXMA TS Series Printer", company: "Canon", description: "Wireless all-in-one printer", price: 89, image: "https://picsum.photos/id/1270/800/600", featured: false, clerkId: "user_demo_seller_001" },
    { name: "Oura Ring Gen 3", company: "Oura", description: "Smart sleep and health tracker", price: 299, image: "https://picsum.photos/id/1280/800/600", featured: false, clerkId: "user_demo_seller_001" },
    { name: "North Face Puffer Jacket", company: "The North Face", description: "Warm insulated winter jacket", price: 229, image: "https://picsum.photos/id/1290/800/600", featured: false, clerkId: "user_demo_seller_001" },
    { name: "Anker 737 Power Bank", company: "Anker", description: "Ultra-compact 24,000mAh power bank", price: 89, image: "https://picsum.photos/id/1300/800/600", featured: false, clerkId: "user_demo_seller_001" },
    { name: "Breville Barista Express", company: "Breville", description: "Espresso machine with grinder", price: 699, image: "https://picsum.photos/id/1310/800/600", featured: true, clerkId: "user_demo_seller_001" },
    { name: "Garmin Forerunner 965", company: "Garmin", description: "Advanced running smartwatch", price: 599, image: "https://picsum.photos/id/1320/800/600", featured: false, clerkId: "user_demo_seller_001" },
    { name: "Instant Pot Duo Nova", company: "Instant Pot", description: "7-in-1 electric pressure cooker", price: 119, image: "https://picsum.photos/id/1330/800/600", featured: false, clerkId: "user_demo_seller_001" },
    { name: "Razer DeathAdder V3 Mouse", company: "Razer", description: "Gaming mouse with optical switch", price: 69, image: "https://picsum.photos/id/1340/800/600", featured: false, clerkId: "user_demo_seller_001" },
    { name: "Lululemon Align Leggings", company: "Lululemon", description: "Buttery soft yoga pants", price: 98, image: "https://picsum.photos/id/1350/800/600", featured: false, clerkId: "user_demo_seller_001" },
    { name: "Tile Mate Tracker", company: "Tile", description: "Key finder and item tracker", price: 24, image: "https://picsum.photos/id/1360/800/600", featured: false, clerkId: "user_demo_seller_001" },
    { name: "Hydro Flask 40oz Water Bottle", company: "Hydro Flask", description: "Vacuum insulated water bottle", price: 55, image: "https://picsum.photos/id/1370/800/600", featured: false, clerkId: "user_demo_seller_001" },
    { name: "Beats Studio Pro Headphones", company: "Beats", description: "Premium over-ear headphones", price: 349, image: "https://picsum.photos/id/1380/800/600", featured: false, clerkId: "user_demo_seller_001" },
    { name: "Microsoft Surface Laptop 7", company: "Microsoft", description: "13-inch Copilot+ PC laptop", price: 1299, image: "https://picsum.photos/id/1390/800/600", featured: true, clerkId: "user_demo_seller_001" },
    { name: "Tata Salt Lamp", company: "Himalayan", description: "Natural Himalayan pink salt lamp", price: 29, image: "https://picsum.photos/id/1400/800/600", featured: false, clerkId: "user_demo_seller_001" }
  ];
    

  // 40 more products
  const moreProducts = Array.from({ length: 40 }, (_, i) => ({
    name: `Premium Product ${i + 11}`,
    company: ["Apple", "Samsung", "Nike", "Sony", "Adidas", "Dell", "HP", "Canon", "LG", "Bose"][Math.floor(Math.random() * 10)],
    description: `High quality demo product ${i + 11}`,
    price: Math.floor(Math.random() * 800) + 29,
    image: `https://picsum.photos/id/${800 + i}/800/600`,
    featured: Math.random() > 0.7,
    clerkId: DUMMY_CLERK_ID,
  }));

  const allProducts = [...products, ...moreProducts];

  for (const product of allProducts) {
    await prisma.product.create({ data: product });
  }

  console.log('✅ 50 products added successfully!');
}

main()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect());