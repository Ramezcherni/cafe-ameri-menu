// Variables globales
let menuData = null;
let currentCategory = 'tout';

// Données du menu Café Resto L'Ameri
const menuDataInline = {
    "categories": [
        {
            "id": "hot-coffee",
            "name": "☕ Hot Coffee",
            "items": [
                {"id": 1, "name": "Express", "price": "3.000", "description": "Café espresso pur et intense"},
                {"id": 2, "name": "Express Spéciale", "price": "5.000", "description": "Express avec sirop spécial maison"},
                {"id": 3, "name": "Cappuccin", "price": "3.500", "description": "Espresso avec lait mousseux"},
                {"id": 4, "name": "Cappuccin Spécial", "price": "5.500", "description": "Cappuccin avec arôme spécial"},
                {"id": 5, "name": "Américain", "price": "3.500", "description": "Café allongé avec eau chaude"},
                {"id": 6, "name": "Café Crème", "price": "4.000", "description": "Café avec crème fraîche"},
                {"id": 7, "name": "Chocolat au lait", "price": "4.000", "description": "Chocolat chaud onctueux"},
                {"id": 8, "name": "Café Crème Spéciale", "price": "6.000", "description": "Café crème avec saveur spéciale"},
                {"id": 9, "name": "Cappuccino", "price": "6.000", "description": "Cappuccino italien traditionnel"},
                {"id": 10, "name": "Café Liégeois", "price": "7.000", "description": "Café glacé avec crème et chocolat"},
                {"id": 11, "name": "Chocolat chaud", "price": "7.000", "description": "Chocolat chaud belge"},
                {"id": 12, "name": "Café Glacé", "price": "5.000", "description": "Café froid avec glaçons"},
                {"id": 13, "name": "Américain Glacé", "price": "4.000", "description": "Americain version glacée"},
                {"id": 14, "name": "Café Arabe", "price": "5.000", "description": "Café traditionnel arabe"}
            ]
        },
        {
            "id": "the",
            "name": "🍵 Thé",
            "items": [
                {"id": 15, "name": "Thé Baklawa", "price": "8.000", "description": "Thé aux saveurs de baklawa"},
                {"id": 16, "name": "Thé Vert", "price": "3.000", "description": "Thé vert nature"},
                {"id": 17, "name": "Thé Amandes", "price": "6.000", "description": "Thé parfumé aux amandes"},
                {"id": 18, "name": "Thé Pignon", "price": "12.000", "description": "Thé aux pignons de pin"},
                {"id": 19, "name": "Thé Pistache", "price": "4.000", "description": "Thé parfumé à la pistache"},
                {"id": 20, "name": "Thé Banane", "price": "4.000", "description": "Thé aux saveurs de banane"},
                {"id": 21, "name": "Thé Menthe", "price": "4.000", "description": "Thé à la menthe fraîche"}
            ]
        },
        {
            "id": "milkshake",
            "name": "🥛 Milk-shake",
            "items": [
                {"id": 22, "name": "Vanille Caramel", "price": "10.000", "description": "Milkshake vanille et caramel"},
                {"id": 23, "name": "Nutella Oréo", "price": "10.000", "description": "Milkshake Nutella et Oréo"},
                {"id": 24, "name": "Oréo", "price": "9.000", "description": "Milkshake Oréo classique"},
                {"id": 25, "name": "Banan", "price": "11.000", "description": "Milkshake à la banane"},
                {"id": 26, "name": "Frais", "price": "8.000", "description": "Milkshake frais et léger"}
            ]
        },
        {
            "id": "jus",
            "name": "🧃 Jus",
            "items": [
                {"id": 27, "name": "Citronnade", "price": "5.000", "description": "Jus de citron frais et sucré"},
                {"id": 28, "name": "Jus d'orange", "price": "5.000", "description": "Jus d'orange 100% pur"},
                {"id": 29, "name": "Fraise", "price": "7.000", "description": "Jus de fraise frais"},
                {"id": 30, "name": "Jus Ananas", "price": "10.000", "description": "Jus d'ananas exotique"},
                {"id": 31, "name": "Jus Banane", "price": "9.000", "description": "Jus de banane crémeux"},
                {"id": 32, "name": "Jus Kiwi", "price": "10.000", "description": "Jus de kiwi vitaminé"},
                {"id": 33, "name": "Cocktail", "price": "12.000", "description": "Cocktail de fruits maison"}
            ]
        },
        {
            "id": "gazeuses",
            "name": "🥤 Boissons Gazeuses",
            "items": [
                {"id": 34, "name": "Canette", "price": "3.500", "description": "Boisson gazeuse en canette"},
                {"id": 35, "name": "Freez", "price": "7.000", "description": "Boisson glacée rafraîchissante"},
                {"id": 36, "name": "Celestia", "price": "4.500", "description": "Boisson Celestia"}
            ]
        },
        {
            "id": "fresh",
            "name": "🍹 Fresh Drinks",
            "items": [
                {"id": 37, "name": "Virgin Mojito", "price": "8.000", "description": "Mojito sans alcool"},
                {"id": 38, "name": "Blue Mojito", "price": "8.000", "description": "Mojito bleu rafraîchissant"},
                {"id": 39, "name": "Strawberry", "price": "9.000", "description": "Boisson à la fraise"},
                {"id": 40, "name": "Jwajem", "price": "14.000", "description": "Boisson traditionnelle Jwajem"}
            ]
        },
        {
            "id": "smoothies",
            "name": "🫐 Smoothies",
            "items": [
                {"id": 41, "name": "Exotique", "price": "11.000", "description": "Smoothie aux fruits exotiques"},
                {"id": 42, "name": "Pina Colada", "price": "10.000", "description": "Smoothie Pina Colada"},
                {"id": 43, "name": "Strawberry", "price": "10.000", "description": "Smoothie à la fraise"},
                {"id": 44, "name": "Lammeri", "price": "14.000", "description": "Smoothie Lammeri spécial"}
            ]
        },
        {
            "id": "crepe-sucree",
            "name": "🥞 Crêpe Sucrée",
            "items": [
                {"id": 45, "name": "Chocolat Banan", "price": "10.000", "description": "Crêpe au chocolat et banane"},
                {"id": 46, "name": "Chocolat Blanc", "price": "8.000", "description": "Crêpe au chocolat blanc"},
                {"id": 47, "name": "Nutella", "price": "9.000", "description": "Crêpe au Nutella"},
                {"id": 48, "name": "Oreo", "price": "10.000", "description": "Crêpe aux Oréo"},
                {"id": 49, "name": "Aux Fruits", "price": "12.000", "description": "Crêpe aux fruits frais"}
            ]
        },
        {
            "id": "crepe-salee",
            "name": "🧀 Crêpe Salée",
            "items": [
                {"id": 50, "name": "Fromage", "price": "7.000", "description": "Crêpe au fromage fondu"},
                {"id": 51, "name": "Thon", "price": "9.000", "description": "Crêpe au thon"},
                {"id": 52, "name": "Œuf", "price": "7.000", "description": "Crêpe à l'œuf"},
                {"id": 53, "name": "Thon Fromage", "price": "10.000", "description": "Crêpe thon et fromage"},
                {"id": 54, "name": "Œuf Fromage", "price": "8.000", "description": "Crêpe œuf et fromage"},
                {"id": 55, "name": "Jambon Fromage", "price": "9.000", "description": "Crêpe jambon et fromage"},
                {"id": 56, "name": "L'Ammeri", "price": "12.000", "description": "Crêpe spéciale L'Ameri"}
            ]
        },
        {
            "id": "pancakes",
            "name": "🥞 Pancakes",
            "items": [
                {"id": 57, "name": "Nutella", "price": "5.000", "description": "Pancakes au Nutella"},
                {"id": 58, "name": "Pistache", "price": "5.000", "description": "Pancakes à la pistache"},
                {"id": 59, "name": "Oréo", "price": "5.500", "description": "Pancakes aux Oréo"}
            ]
        },
        {
            "id": "waffles",
            "name": "🧇 Waffles",
            "items": [
                {"id": 60, "name": "Ice Cream", "price": "10.000", "description": "Gaufres avec glace"},
                {"id": 61, "name": "Nutella", "price": "8.000", "description": "Gaufres au Nutella"},
                {"id": 62, "name": "Pistache", "price": "8.000", "description": "Gaufres à la pistache"},
                {"id": 63, "name": "Spécial Fruit", "price": "10.000", "description": "Gaufres aux fruits spéciaux"}
            ]
        },
        {
            "id": "patisserie",
            "name": "🍰 Pâtisserie",
            "items": [
                {"id": 64, "name": "Tiramisu Italienne", "price": "10.000", "description": "Tiramisu traditionnel italien"},
                {"id": 65, "name": "Tiramisu Café", "price": "8.000", "description": "Tiramisu au café"},
                {"id": 66, "name": "Tiramisu Japonaise", "price": "7.000", "description": "Tiramisu style japonais"},
                {"id": 67, "name": "Cheesecake Oreo", "price": "8.000", "description": "Cheesecake aux Oréo"},
                {"id": 68, "name": "Cheesecake Lotus", "price": "7.000", "description": "Cheesecake au Lotus"},
                {"id": 69, "name": "Cheesecake Fruit", "price": "10.000", "description": "Cheesecake aux fruits"},
                {"id": 70, "name": "Croissant", "price": "3.000", "description": "Croissant frais et croustillant"},
                {"id": 71, "name": "Cake Nature", "price": "3.000", "description": "Cake nature moelleux"}
            ]
        },
        {
            "id": "omelettes",
            "name": "🍳 Omelettes",
            "items": [
                {"id": 72, "name": "Champignons", "price": "6.000", "description": "Omelette aux champignons"},
                {"id": 73, "name": "Fromage", "price": "6.500", "description": "Omelette au fromage"},
                {"id": 74, "name": "Simple", "price": "5.000", "description": "Omelette nature"},
                {"id": 75, "name": "Thon", "price": "8.000", "description": "Omelette au thon"},
                {"id": 76, "name": "Jambon", "price": "6.500", "description": "Omelette au jambon"},
                {"id": 77, "name": "Fromage & Pommes de Terre", "price": "7.500", "description": "Omelette fromage et pommes de terre"},
                {"id": 78, "name": "Végétarienne", "price": "6.000", "description": "Omelette végétarienne"}
            ]
        },
        {
            "id": "fast-food",
            "name": "🥙 Fast Food",
            "items": [
                {"id": 79, "name": "Makloub Escalop", "price": "10.000-12.000", "description": "Makloub avec escalop"},
                {"id": 80, "name": "Malfouf Escalop", "price": "10.000-12.000", "description": "Malfouf avec escalop"},
                {"id": 81, "name": "Libanais Escalop", "price": "10.000-12.000", "description": "Sandwich libanais escalop"},
                {"id": 82, "name": "Baguette Escalop", "price": "10.000-12.000", "description": "Baguette avec escalop"},
                {"id": 83, "name": "Escalop Pané", "price": "11.000-13.000", "description": "Escalop pané croustillant"},
                {"id": 84, "name": "Thon", "price": "10.000-12.000", "description": "Sandwich au thon"},
                {"id": 85, "name": "Jambon", "price": "9.000-11.000", "description": "Sandwich au jambon"},
                {"id": 86, "name": "Shawarma", "price": "10.000-12.000", "description": "Sandwich shawarma"},
                {"id": 87, "name": "Cordon Bleu", "price": "11.000-13.000", "description": "Sandwich cordon bleu"}
            ]
        },
        {
            "id": "tacos",
            "name": "🌮 Tacos",
            "items": [
                {"id": 88, "name": "Escalop", "price": "13.000", "description": "Tacos avec escalop"},
                {"id": 89, "name": "Escalop Pané", "price": "13.000", "description": "Tacos avec escalop pané"},
                {"id": 90, "name": "Thon", "price": "13.000", "description": "Tacos au thon"},
                {"id": 91, "name": "Jambon", "price": "11.000", "description": "Tacos au jambon"},
                {"id": 92, "name": "Shawarma", "price": "13.000", "description": "Tacos shawarma"},
                {"id": 93, "name": "Cordon Bleu", "price": "13.000", "description": "Tacos cordon bleu"}
            ]
        },
        {
            "id": "panini",
            "name": "🥪 Panini Maison",
            "items": [
                {"id": 94, "name": "Escalop", "price": "12.000", "description": "Panini avec escalop"},
                {"id": 95, "name": "Escalop Pané", "price": "13.000", "description": "Panini avec escalop pané"},
                {"id": 96, "name": "Thon", "price": "12.000", "description": "Panini au thon"},
                {"id": 97, "name": "Jambon", "price": "11.000", "description": "Panini au jambon"},
                {"id": 98, "name": "Shawarma", "price": "12.000", "description": "Panini shawarma"},
                {"id": 99, "name": "Cordon Bleu", "price": "13.000", "description": "Panini cordon bleu"}
            ]
        },
        {
            "id": "pizza",
            "name": "🍕 Pizza",
            "items": [
                {"id": 100, "name": "Escalop (Mini/Moyenne/Maxi)", "price": "10.000/17.000/22.000", "description": "Pizza à l'escalop"},
                {"id": 101, "name": "Pepperoni (Mini/Moyenne/Maxi)", "price": "10.000/17.000/22.000", "description": "Pizza pepperoni"},
                {"id": 102, "name": "Neptune (Mini/Moyenne/Maxi)", "price": "10.000/17.000/22.000", "description": "Pizza Neptune fruits de mer"},
                {"id": 103, "name": "Chawarma (Mini/Moyenne/Maxi)", "price": "10.000/17.000/22.000", "description": "Pizza shawarma"},
                {"id": 104, "name": "Végétarienne (Mini/Moyenne/Maxi)", "price": "10.000/17.000/22.000", "description": "Pizza végétarienne"},
                {"id": 105, "name": "Margarita (Mini/Moyenne/Maxi)", "price": "8.000/15.000/22.000", "description": "Pizza margarita classique"},
                {"id": 106, "name": "Turk (Mini/Moyenne/Maxi)", "price": "10.000/17.000/23.000", "description": "Pizza style turc"},
                {"id": 107, "name": "Quatre Saisons (Mini/Moyenne/Maxi)", "price": "12.000/19.000/24.000", "description": "Pizza quatre saisons"},
                {"id": 108, "name": "Portion frites", "price": "5.000", "description": "Portion de frites"}
            ]
        },
        {
            "id": "pasta",
            "name": "🍝 Pasta",
            "items": [
                {"id": 109, "name": "Bolognese Bœuf", "price": "18.000", "description": "Pâtes bolognese au bœuf"},
                {"id": 110, "name": "Bolognese Escalope", "price": "15.000", "description": "Pâtes bolognese à l'escalope"},
                {"id": 111, "name": "Escalope Sauce Blanche", "price": "18.000", "description": "Pâtes escalope sauce blanche"},
                {"id": 112, "name": "Escalope Sauce Rouge", "price": "15.000", "description": "Pâtes escalope sauce rouge"},
                {"id": 113, "name": "Fruit de Mer Rouge", "price": "20.000", "description": "Pâtes fruits de mer sauce rouge"},
                {"id": 114, "name": "Fruit de Mer Blanche", "price": "25.000", "description": "Pâtes fruits de mer sauce blanche"},
                {"id": 115, "name": "Tagliatelles Fruit de Mer", "price": "25.000", "description": "Tagliatelles fruits de mer"},
                {"id": 116, "name": "Lasagnes Viande Hachée", "price": "18.000", "description": "Lasagnes à la viande hachée"},
                {"id": 117, "name": "Lasagnes Escalope", "price": "15.000", "description": "Lasagnes à l'escalope"}
            ]
        },
        {
            "id": "ojja",
            "name": "🍲 Ojja",
            "items": [
                {"id": 118, "name": "Merguez", "price": "15.000", "description": "Ojja aux merguez"},
                {"id": 119, "name": "Escalop", "price": "12.000", "description": "Ojja à l'escalope"},
                {"id": 120, "name": "Fruit de Mer", "price": "18.000", "description": "Ojja aux fruits de mer"},
                {"id": 121, "name": "Royal", "price": "22.000", "description": "Ojja royal spécial"}
            ]
        },
        {
            "id": "petit-dejeuner",
            "name": "🌅 Petit Déjeuner",
            "items": [
                {"id": 122, "name": "🥈 Petit Déj Silver", "price": "15.000", "description": "Croissant • Jus d'orange • Café • Eau 0.5L"},
                {"id": 123, "name": "🥇 Petit Déj Gold", "price": "15.000", "description": "Croissant • Jus au choix • Café • Eau 0.5L (pour 2 personnes)"},
                {"id": 124, "name": "🧒 Petit Déj Kid's", "price": "10.000", "description": "Grain d'or • Lait • Cake nature • Jus"},
                {"id": 125, "name": "💎 Petit Déj Diamond", "price": "35.000", "description": "Croissant • Jus au choix • Café • Eau 0.5L • Plat charcuterie • Ojja • Pasta (Spaghetti sauce blanche) • Yaghourt • Tartine • Salade fruit • Waffle • Bissara • Bouza • Sauce pistache • Sauce chocolat • Crêpe salée • Omelette • Fromage • Jambon • Salade composée"}
            ]
        },
        {
            "id": "ojja",
            "name": "🍲 Ojja",
            "items": [
                {"id": 118, "name": "Merguez", "price": "15.000", "description": "Ojja aux merguez"},
                {"id": 119, "name": "Escalop", "price": "12.000", "description": "Ojja à l'escalope"},
                {"id": 120, "name": "Fruit de Mer", "price": "18.000", "description": "Ojja aux fruits de mer"},
                {"id": 121, "name": "Royal", "price": "22.000", "description": "Ojja royal spécial"}
            ]
        },
        {
            "id": "chicha",
            "name": "🪄 Chicha",
            "items": [
                {"id": 126, "name": "Pomme", "arabicName": "شيشة تفاح", "price": "7.000", "description": "Chicha pomme"},
                {"id": 127, "name": "Menthe", "arabicName": "شيشة مونت", "price": "7.000", "description": "Chicha menthe"},
                {"id": 128, "name": "Love", "arabicName": "شيشة love", "price": "7.000", "description": "Chicha love"},
                {"id": 129, "name": "Pastèque", "arabicName": "شيشة دلاع", "price": "7.000", "description": "Chicha pastèque"},
                {"id": 130, "name": "Sheikh Mani", "arabicName": "شيشة شيخ ماني", "price": "7.000", "description": "Chicha sheikh mani"},
                {"id": 131, "name": "Cerise", "arabicName": "شيشة حب ملوك", "price": "7.000", "description": "Chicha cerise"}
            ]
        }
    ]
};

// Fonction pour charger les données du menu
function loadMenuData() {
    try {
        menuData = menuDataInline;
        renderMenu();
        setupEventListeners();
    } catch (error) {
        console.error('Erreur:', error);
        showError('Impossible de charger le menu. Veuillez réessayer plus tard.');
    }
}

// Fonction pour afficher les items du menu
function renderMenu(category = 'tout') {
    const menuGrid = document.getElementById('menuGrid');
    
    if (!menuData) {
        menuGrid.innerHTML = '<div class="loading">Chargement du menu...</div>';
        return;
    }

    let itemsToShow = [];

    if (category === 'tout') {
        // Afficher tous les items de toutes les catégories
        menuData.categories.forEach(cat => {
            itemsToShow = itemsToShow.concat(cat.items);
        });
    } else {
        // Afficher les items de la catégorie spécifique
        const categoryData = menuData.categories.find(cat => cat.id === category);
        if (categoryData) {
            itemsToShow = categoryData.items;
        }
    }

    if (itemsToShow.length === 0) {
        menuGrid.innerHTML = '<div class="loading">Aucun article trouvé dans cette catégorie.</div>';
        return;
    }

    // Vider immédiatement le conteneur et afficher les nouveaux items
    menuGrid.innerHTML = '';
    
    // Créer les éléments HTML pour chaque item
    itemsToShow.forEach((item, index) => {
        const menuItem = createMenuItem(item);
        menuItem.style.opacity = '0';
        menuItem.style.transform = 'translateY(20px)';
        menuItem.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        menuGrid.appendChild(menuItem);
        
        // Animation d'apparition progressive
        setTimeout(() => {
            menuItem.style.opacity = '1';
            menuItem.style.transform = 'translateY(0)';
        }, index * 50);
    });
}

// Fonction pour créer un élément de menu
function createMenuItem(item) {
    const menuItem = document.createElement('div');
    menuItem.className = 'menu-item';
    menuItem.dataset.category = getCategoryForItem(item.id);

    // Vérifier si c'est une formule de petit déjeuner pour l'afficher différemment
    const isBreakfastItem = item.id >= 122 && item.id <= 125;
    
    // Vérifier si c'est un plat Ojja
    const isOjjaItem = item.id >= 118 && item.id <= 121;
    
    // Vérifier si c'est un item Chicha
    const isChichaItem = item.id >= 126 && item.id <= 131;
    
    if (isBreakfastItem) {
        // Carte spéciale pour les formules de petit déjeuner
        menuItem.innerHTML = `
            <div class="breakfast-card">
                <div class="breakfast-header">
                    <div class="breakfast-icon">${item.name.split(' ')[1]}</div>
                    <div class="breakfast-info">
                        <h3 class="breakfast-name">${item.name.split(' ').slice(2).join(' ')}</h3>
                        <p class="breakfast-description">${item.description}</p>
                        <div class="breakfast-price">${item.price} TND</div>
                    </div>
                </div>
            </div>
        `;
    } else if (isOjjaItem) {
        // Carte spéciale pour les plats Ojja
        menuItem.innerHTML = `
            <div class="ojja-card">
                <div class="ojja-header">
                    <div class="ojja-icon">🍲</div>
                    <div class="ojja-info">
                        <h3 class="ojja-name">${item.name.split(' ').slice(2).join(' ')}</h3>
                        <p class="ojja-description">${item.description}</p>
                        <div class="ojja-price">${item.price} TND</div>
                    </div>
                </div>
            </div>
        `;
    } else if (isChichaItem) {
        // Carte spéciale pour les items Chicha avec noms FR/AR
        menuItem.innerHTML = `
            <div class="chicha-card">
                <div class="chicha-header">
                    <div class="chicha-icon">🪄</div>
                    <div class="chicha-info">
                        <h3 class="chicha-name">${item.name}</h3>
                        <p class="chicha-arabic-name" dir="rtl">${item.arabicName}</p>
                        <div class="chicha-price">${item.price} TND</div>
                    </div>
                </div>
            </div>
        `;
    } else {
        // Affichage spécial pour toutes les catégories avec fond noir unifié
        const categoryColors = {
            'hot-coffee': '#1a1a1a',
            'the': '#1a1a1a',
            'milk-shake': '#1a1a1a',
            'ojja': '#1a1a1a',
            'chicha': '#1a1a1a',
            'jus': '#1a1a1a',
            'boissons-gazeuses': '#1a1a1a',
            'fresh-drinks': '#1a1a1a',
            'smoothies': '#1a1a1a',
            'crepe-sucree': '#1a1a1a',
            'crepe-salee': '#1a1a1a',
            'pancakes': '#1a1a1a',
            'waffles': '#1a1a1a',
            'patisserie': '#1a1a1a',
            'omelettes': '#1a1a1a',
            'fast-food': '#1a1a1a',
            'tacos': '#1a1a1a',
            'panini-maison': '#1a1a1a',
            'pizza': '#1a1a1a',
            'pasta': '#1a1a1a',
            'fast-food': '#1a1a1a'
        };
        
        const itemCategory = getCategoryForItem(item.id);
        const categoryColor = categoryColors[itemCategory] || '#1a1a1a';
        
        menuItem.innerHTML = `
            <div class="menu-item" style="background: ${categoryColor};">
                <div class="menu-item-content">
                    <div class="menu-item-header">
                        <h3 class="menu-item-name" style="color: var(--light-color);">${item.name}</h3>
                        <span class="menu-item-price" style="color: var(--light-color);">${item.price} TND</span>
                    </div>
                    <p class="menu-item-description" style="color: rgba(255, 255, 255, 0.9);">${item.description}</p>
                </div>
            </div>
        `;
    }

    return menuItem;
}

// Fonction pour trouver la catégorie d'un item
function getCategoryForItem(itemId) {
    if (!menuData) return 'tout';
    
    for (const category of menuData.categories) {
        if (category.items.some(item => item.id === itemId)) {
            return category.id;
        }
    }
    return 'tout';
}

// Fonction pour configurer les écouteurs d'événements
function setupEventListeners() {
    // Boutons de catégories
    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Retirer la classe active de tous les boutons
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            
            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');
            
            // Mettre à jour la catégorie actuelle
            currentCategory = this.dataset.category;
            
            // Recharger le menu avec la nouvelle catégorie
            renderMenu(currentCategory);
        });
    });

    // Animation au scroll (optionnel)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observer les items du menu
    setTimeout(() => {
        const menuItems = document.querySelectorAll('.menu-item');
        menuItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            observer.observe(item);
        });
    }, 100);
}

// Fonction pour afficher une erreur
function showError(message) {
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = `
        <div style="text-align: center; padding: 40px; color: #e74c3c;">
            <h3>Erreur</h3>
            <p>${message}</p>
            <button onclick="location.reload()" style="margin-top: 20px; padding: 10px 20px; background: var(--primary-color); color: white; border: none; border-radius: 5px; cursor: pointer;">
                Réessayer
            </button>
        </div>
    `;
}

// Fonction pour rechercher des items (bonus)
function searchItems(query) {
    if (!menuData) return [];
    
    const results = [];
    const lowerQuery = query.toLowerCase();
    
    menuData.categories.forEach(category => {
        category.items.forEach(item => {
            if (item.name.toLowerCase().includes(lowerQuery) || 
                item.description.toLowerCase().includes(lowerQuery)) {
                results.push(item);
            }
        });
    });
    
    return results;
}

// Fonction d'initialisation
document.addEventListener('DOMContentLoaded', function() {
    // Charger les données du menu
    loadMenuData();
    
    // Ajouter un effet de ripple sur les boutons (bonus)
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('category-btn')) {
            const ripple = document.createElement('span');
            const rect = e.target.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            e.target.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        }
    });
});

// Gestion du swipe sur mobile (bonus)
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        const categoryButtons = document.querySelectorAll('.category-btn');
        const activeButton = document.querySelector('.category-btn.active');
        const activeIndex = Array.from(categoryButtons).indexOf(activeButton);
        
        if (diff > 0 && activeIndex < categoryButtons.length - 1) {
            // Swipe vers la gauche - catégorie suivante
            categoryButtons[activeIndex + 1].click();
        } else if (diff < 0 && activeIndex > 0) {
            // Swipe vers la droite - catégorie précédente
            categoryButtons[activeIndex - 1].click();
        }
    }
}

// Export pour utilisation externe si nécessaire
window.menuApp = {
    searchItems,
    renderMenu,
    currentCategory: () => currentCategory
};
