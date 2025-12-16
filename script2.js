// Products data
var allProducts = [
    {
        "name": "Isuzu Headlamp Left",
        "oem": "8-98283427-0",
        "price": 280,
        "image": "images/headlamp-left.jpg",
        "category": "Headlights"
    },
    {
        "name": "Isuzu Headlamp Right",
        "oem": "8-98283426-0",
        "price": 280,
        "image": "images/headlamp-right.jpg",
        "category": "Headlights"
    },
    {
        "name": "Isuzu Front Signal Light",
        "oem": "8-98232071-1",
        "price": 80,
        "image": "https://via.placeholder.com/250x180?text=Signal+Light",
        "category": "Lights"
    },
    {
        "name": "200W LED Flood Light",
        "oem": "",
        "price": 150,
        "image": "https://via.placeholder.com/250x180?text=200W+LED+Flood+Light",
        "category": "Accessories"
    },
    {
        "name": "3M Reflective Sticker",
        "oem": "",
        "price": 20,
        "image": "https://via.placeholder.com/250x180?text=3M+Reflective+Sticker",
        "category": "Accessories"
    },
    {
        "name": "4 Inch Amber Lamp",
        "oem": "",
        "price": 25,
        "image": "https://via.placeholder.com/250x180?text=4+Inch+Amber+Lamp",
        "category": "Lights"
    },
    {
        "name": "4 Inch Red Lamp",
        "oem": "",
        "price": 25,
        "image": "https://via.placeholder.com/250x180?text=4+Inch+Red+Lamp",
        "category": "Lights"
    },
    {
        "name": "50W LED Flood Light",
        "oem": "",
        "price": 80,
        "image": "https://via.placeholder.com/250x180?text=50W+LED+Flood+Light",
        "category": "Accessories"
    },
    {
        "name": "Anti-Theft Oil Tank Cap",
        "oem": "",
        "price": 50,
        "image": "https://via.placeholder.com/250x180?text=Anti-Theft+Oil+Cap",
        "category": "Accessories"
    },
    {
        "name": "Battery Cut Off",
        "oem": "",
        "price": 30,
        "image": "https://via.placeholder.com/250x180?text=Battery+Cut+Off",
        "category": "Accessories"
    },
    {
        "name": "Beacon Lamp 12-24V",
        "oem": "",
        "price": 100,
        "image": "https://via.placeholder.com/250x180?text=Beacon+Lamp+12-24V",
        "category": "Lights"
    },
    {
        "name": "Brass Ball Valve",
        "oem": "",
        "price": 15,
        "image": "https://via.placeholder.com/250x180?text=Brass+Ball+Valve",
        "category": "Accessories"
    }
];

var filteredProducts = [];
var currentPage = 1;
var productsPerPage = 6;

function loadProducts() {
    filteredProducts = allProducts;
    displayProducts();

    // Search functionality
    document.getElementById("searchInput").addEventListener("input", function () {
        var keyword = this.value.toLowerCase();
        filteredProducts = allProducts.filter(function(p) {
            return p.name.toLowerCase().includes(keyword) ||
                   p.oem.toLowerCase().includes(keyword);
        });
        currentPage = 1;
        displayProducts();
    });
}

// Filter by category
function filterCategory(category) {
    if (category === 'all') {
        filteredProducts = allProducts;
    } else {
        filteredProducts = allProducts.filter(function(p) {
            return p.category === category;
        });
    }
    currentPage = 1;
    displayProducts();
}

// Change page
function changePage(direction) {
    var totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    currentPage += direction;
    if (currentPage < 1) currentPage = 1;
    if (currentPage > totalPages) currentPage = totalPages;
    displayProducts();
}

// Display products with pagination
function displayProducts() {
    var list = document.getElementById("productList");
    var start = (currentPage - 1) * productsPerPage;
    var end = start + productsPerPage;
    var productsToShow = filteredProducts.slice(start, end);

    list.innerHTML = "";

    productsToShow.forEach(function(p) {
        var whatsappUrl = "https://wa.me/+60101234567?text=Hello, I am interested in " + encodeURIComponent(p.name);
        list.innerHTML += "<div class=\"product-card\"><img src=\"" + p.image + "\" alt=\"" + p.name + "\"><h3>" + p.name + "</h3><p class=\"oem\">OEM: " + (p.oem || 'N/A') + "</p><p><b>RM " + p.price + "</b></p><a href=\"" + whatsappUrl + "\" target=\"_blank\" class=\"whatsapp-btn\">WhatsApp Us</a></div>";
    });

    // Update pagination
    var totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    document.getElementById("pageInfo").textContent = "Page " + currentPage + " of " + totalPages;
    document.getElementById("prevBtn").disabled = currentPage === 1;
    document.getElementById("nextBtn").disabled = currentPage === totalPages;
}

loadProducts();