export default function loadMenu() {
    const content = document.getElementById('content');

    const menuDiv = document.createElement('div');
    menuDiv.className = 'menu-container';

    // Menu header
    const header = document.createElement('div');
    header.className = 'menu-header';
    header.innerHTML = `
        <h1>Menu</h1>
        <p>Sarap ng Pinoy, Lasa ng Puso</p>
    `;

    menuDiv.appendChild(header);

    // Menu data
    const menuCategories = [
        {
            title: "Signature Rice Meals (Silog Series)",
            subtitle: "All-day comfort meals served with garlic rice and egg.",
            items: [
                { name: "Tapa Roots", desc: "Marinated beef tapa with house vinegar dip", price: "₱185" },
                { name: "Tocilog Revival", desc: "Sweet tocino with atchara", price: "₱165" },
                { name: "Longganisa Heritage", desc: "Native longganisa (Lucban or Cebu style)", price: "₱155" },
                { name: "Bangsilog Baybay", desc: "Fried boneless bangus with spicy vinegar", price: "₱195" },
                { name: "Chixilog Fusion", desc: "Garlic fried chicken with gravy twist", price: "₱175" },
                { name: "Sisig Silog", desc: "Sizzling pork sisig + fried egg combo", price: "₱185" },
                { name: "VeggieSilog", desc: "Plant-based tocino for health-conscious diners", price: "₱165" }
            ]
        },
        {
            title: "Roots Classics (Lutong Bahay Favorites)",
            subtitle: "Timeless Filipino dishes cooked the way Lola did.",
            items: [
                { name: "Kare-Kare ni Lola", desc: "Peanut stew with bagoong on the side", price: "₱285" },
                { name: "Adobo sa Lasa", desc: "Your choice: chicken/pork, traditional or creamy", price: "₱245" },
                { name: "Sinigang Roots", desc: "Tamarind soup (pork, shrimp, or bangus belly)", price: "₱265" },
                { name: "Bicol Express Reimagined", desc: "Creamy-spicy twist served on banana leaf", price: "₱255" },
                { name: "Laing Rice Bowl", desc: "Taro leaves and coconut milk with rice topping", price: "₱195" },
                { name: "Tinola Traditions", desc: "Comforting chicken tinola with green papaya", price: "₱235" },
                { name: "Kaldereta Roots", desc: "Slow-cooked beef with tomato and liver sauce", price: "₱295" }
            ]
        },
        {
            title: "Street & Share Platters",
            subtitle: "Perfect for barkada, families, and boodle fights.",
            items: [
                { name: "Barkada Bilao", desc: "Mixed grilled pork, chicken, and squid with rice", price: "₱685" },
                { name: "Isla Grill Platter", desc: "Liempo, chicken inasal, and bangus", price: "₱745" },
                { name: "Kanto Street Sampler", desc: "Kwek-kwek, tokneneng, lumpia, fishball", price: "₱385" },
                { name: "Sizzling Trio", desc: "Sisig, pusit, and liempo on sizzling plates", price: "₱565" },
                { name: "Boodle Roots", desc: "Full boodle fight set-up with banana leaves", price: "₱1,285" }
            ]
        },
        {
            title: "Rice Creations",
            subtitle: "Because rice is life — but make it special.",
            items: [
                { name: "Garlic Rice Supreme", desc: "Topped with crispy shallots", price: "₱65" },
                { name: "Adobo Fried Rice", desc: "Stir-fried with adobo flakes and egg", price: "₱85" },
                { name: "Bagoong Rice Bowl", desc: "Shrimp paste rice with green mango", price: "₱95" },
                { name: "Tinapa Rice", desc: "Smoked fish fried rice", price: "₱95" },
                { name: "Coconut Rice", desc: "Infused with gata and pandan aroma", price: "₱75" }
            ]
        },
        {
            title: "Desserts & Coolers",
            subtitle: "Filipino sweetness to end the meal.",
            items: [
                { name: "Halo-Halo Roots", desc: "Classic with ube ice cream and leche flan", price: "₱135" },
                { name: "Leche Flan Royale", desc: "Creamy caramel custard", price: "₱95" },
                { name: "Bibingka Cheesecake", desc: "Modern twist on the Christmas favorite", price: "₱115" },
                { name: "Turon Crunch", desc: "Banana rolls with caramel drizzle", price: "₱85" },
                { name: "Buko Pandan Delight", desc: "Cold, refreshing and nostalgic", price: "₱105" }
            ]
        },
        {
            title: "Drinks",
            subtitle: "Homegrown refreshers and local favorites.",
            items: [
                { name: "Sago't Gulaman", desc: "Authentic Filipino cooler", price: "₱65" },
                { name: "Iced Kapeng Barako", desc: "Local coffee cold brew style", price: "₱95" },
                { name: "Calamansi Mint Cooler", desc: "Tangy and fresh", price: "₱75" },
                { name: "Ube Latte", desc: "Creamy and Instagrammable", price: "₱125" },
                { name: "Buko Juice Classic", desc: "Served fresh in-shell (optional upgrade)", price: "₱85" }
            ]
        }
    ];

    // Create menu categories
   menuCategories.forEach(category => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'menu-category';

        const categoryHeader = document.createElement('div');
        categoryHeader.className = 'category-header';
        categoryHeader.innerHTML = `
            <h2>${category.title}</h2>
            <p>${category.subtitle}</p>
        `;

        const itemsDiv = document.createElement('div');
        itemsDiv.className = 'menu-items';

        category.items.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'menu-item';
            itemDiv.innerHTML = `
                <div class="item-header">
                    <div class="item-name">${item.name}</div>
                    <div class="item-price">${item.price}</div>
                </div>
                <div class="item-tooltip">${item.desc}</div>
            `;
            itemsDiv.appendChild(itemDiv);
        });

        categoryDiv.appendChild(categoryHeader);
        categoryDiv.appendChild(itemsDiv);
        menuDiv.appendChild(categoryDiv);
    });
    // Menu note
    const note = document.createElement('div');
    note.className = 'menu-note';
    note.innerHTML = `
        <p><strong>Note:</strong> All prices are subject to change. 
        Special dietary requirements? Just ask our staff—we're happy to accommodate!</p>
    `;
    menuDiv.appendChild(note);

    content.appendChild(menuDiv);
}