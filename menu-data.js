// Carte du Café Resto L'Ameri
// Pour modifier le menu, éditez ce fichier.
// Prix simples : "3.500"  |  Fourchette : "10.000-12.000"  |  Tailles : "10.000/17.000/22.000"
// "sizes" sur une catégorie donne le nom de chaque taille.
// "layout": "formulas" affiche des formules ; séparez les éléments de la description par " • ".

const MENU = [
    {
        group: "Cafés & thés",
        categories: [
            {
                id: "hot-coffee",
                name: "Cafés",
                items: [
                    { name: "Express", price: "3.000", description: "Espresso pur et intense" },
                    { name: "Express spécial", price: "5.000", description: "Avec sirop spécial maison" },
                    { name: "Capucin", price: "3.500", description: "Espresso et lait mousseux" },
                    { name: "Capucin spécial", price: "5.500", description: "Avec arôme spécial" },
                    { name: "Américain", price: "3.500", description: "Café allongé à l'eau chaude" },
                    { name: "Café crème", price: "4.000", description: "Café à la crème fraîche" },
                    { name: "Chocolat au lait", price: "4.000", description: "Chocolat chaud onctueux" },
                    { name: "Café crème spécial", price: "6.000", description: "Avec saveur spéciale" },
                    { name: "Cappuccino", price: "6.000", description: "Cappuccino italien traditionnel" },
                    { name: "Café liégeois", price: "7.000", description: "Café glacé, crème et chocolat" },
                    { name: "Chocolat chaud", price: "7.000", description: "Chocolat chaud belge" },
                    { name: "Café glacé", price: "5.000", description: "Café froid servi avec des glaçons" },
                    { name: "Américain glacé", price: "4.000", description: "Américain en version glacée" },
                    { name: "Café arabe", price: "5.000", description: "Café traditionnel arabe" }
                ]
            },
            {
                id: "the",
                name: "Thés",
                items: [
                    { name: "Thé baklawa", price: "8.000", description: "Aux saveurs de baklawa" },
                    { name: "Thé vert", price: "3.000", description: "Thé vert nature" },
                    { name: "Thé aux amandes", price: "6.000", description: "Parfumé aux amandes" },
                    { name: "Thé aux pignons", price: "12.000", description: "Aux pignons de pin" },
                    { name: "Thé à la pistache", price: "4.000", description: "Parfumé à la pistache" },
                    { name: "Thé à la banane", price: "4.000", description: "Aux saveurs de banane" },
                    { name: "Thé à la menthe", price: "4.000", description: "À la menthe fraîche" }
                ]
            }
        ]
    },
    {
        group: "Boissons fraîches",
        categories: [
            {
                id: "milkshake",
                name: "Milk-shakes",
                items: [
                    { name: "Vanille caramel", price: "10.000", description: "Milk-shake vanille et caramel" },
                    { name: "Nutella Oreo", price: "10.000", description: "Milk-shake Nutella et Oreo" },
                    { name: "Oreo", price: "9.000", description: "Milk-shake Oreo classique" },
                    { name: "Banane", price: "11.000", description: "Milk-shake à la banane" },
                    { name: "Frais", price: "8.000", description: "Milk-shake frais et léger" }
                ]
            },
            {
                id: "jus",
                name: "Jus",
                items: [
                    { name: "Citronnade", price: "5.000", description: "Jus de citron frais et sucré" },
                    { name: "Jus d'orange", price: "5.000", description: "Jus d'orange 100 % pur" },
                    { name: "Jus de fraise", price: "7.000", description: "Jus de fraise frais" },
                    { name: "Jus d'ananas", price: "10.000", description: "Jus d'ananas exotique" },
                    { name: "Jus de banane", price: "9.000", description: "Jus de banane crémeux" },
                    { name: "Jus de kiwi", price: "10.000", description: "Jus de kiwi vitaminé" },
                    { name: "Cocktail", price: "12.000", description: "Cocktail de fruits maison" }
                ]
            },
            {
                id: "gazeuses",
                name: "Boissons gazeuses",
                items: [
                    { name: "Canette", price: "3.500", description: "Boisson gazeuse en canette" },
                    { name: "Freez", price: "7.000", description: "Boisson glacée rafraîchissante" },
                    { name: "Celestia", price: "4.500", description: "Boisson Celestia" }
                ]
            },
            {
                id: "fresh",
                name: "Fresh drinks",
                items: [
                    { name: "Virgin Mojito", price: "8.000", description: "Mojito sans alcool" },
                    { name: "Blue Mojito", price: "8.000", description: "Mojito bleu rafraîchissant" },
                    { name: "Strawberry", price: "9.000", description: "Boisson à la fraise" },
                    { name: "Jwajem", price: "14.000", description: "Boisson traditionnelle" }
                ]
            },
            {
                id: "smoothies",
                name: "Smoothies",
                items: [
                    { name: "Exotique", price: "11.000", description: "Smoothie aux fruits exotiques" },
                    { name: "Piña Colada", price: "10.000", description: "Smoothie Piña Colada" },
                    { name: "Strawberry", price: "10.000", description: "Smoothie à la fraise" },
                    { name: "L'Ameri", price: "14.000", description: "Smoothie signature de la maison" }
                ]
            }
        ]
    },
    {
        group: "Douceurs",
        categories: [
            {
                id: "crepe-sucree",
                name: "Crêpes sucrées",
                items: [
                    { name: "Chocolat banane", price: "10.000", description: "Crêpe au chocolat et à la banane" },
                    { name: "Chocolat blanc", price: "8.000", description: "Crêpe au chocolat blanc" },
                    { name: "Nutella", price: "9.000", description: "Crêpe au Nutella" },
                    { name: "Oreo", price: "10.000", description: "Crêpe aux Oreo" },
                    { name: "Aux fruits", price: "12.000", description: "Crêpe aux fruits frais" }
                ]
            },
            {
                id: "pancakes",
                name: "Pancakes",
                items: [
                    { name: "Nutella", price: "5.000", description: "Pancakes au Nutella" },
                    { name: "Pistache", price: "5.000", description: "Pancakes à la pistache" },
                    { name: "Oreo", price: "5.500", description: "Pancakes aux Oreo" }
                ]
            },
            {
                id: "waffles",
                name: "Gaufres",
                items: [
                    { name: "Ice cream", price: "10.000", description: "Gaufre servie avec de la glace" },
                    { name: "Nutella", price: "8.000", description: "Gaufre au Nutella" },
                    { name: "Pistache", price: "8.000", description: "Gaufre à la pistache" },
                    { name: "Spécial fruits", price: "10.000", description: "Gaufre aux fruits" }
                ]
            },
            {
                id: "patisserie",
                name: "Pâtisserie",
                items: [
                    { name: "Tiramisu italien", price: "10.000", description: "Tiramisu traditionnel italien" },
                    { name: "Tiramisu café", price: "8.000", description: "Tiramisu au café" },
                    { name: "Tiramisu japonais", price: "7.000", description: "Tiramisu de style japonais" },
                    { name: "Cheesecake Oreo", price: "8.000", description: "Cheesecake aux Oreo" },
                    { name: "Cheesecake Lotus", price: "7.000", description: "Cheesecake au Lotus" },
                    { name: "Cheesecake aux fruits", price: "10.000", description: "Cheesecake aux fruits" },
                    { name: "Croissant", price: "3.000", description: "Croissant frais et croustillant" },
                    { name: "Cake nature", price: "3.000", description: "Cake nature moelleux" }
                ]
            }
        ]
    },
    {
        group: "Petit-déjeuner",
        categories: [
            {
                id: "petit-dejeuner",
                name: "Petit-déjeuner",
                layout: "formulas",
                items: [
                    { name: "Formule Silver", price: "15.000", description: "Croissant • Jus d'orange • Café • Eau 0,5 L" },
                    { name: "Formule Gold", price: "15.000", note: "Pour 2 personnes", description: "Croissant • Jus au choix • Café • Eau 0,5 L" },
                    { name: "Formule Kids", price: "10.000", description: "Grain d'or • Lait • Cake nature • Jus" },
                    { name: "Formule Diamond", price: "35.000", description: "Croissant • Jus au choix • Café • Eau 0,5 L • Assiette de charcuterie • Ojja • Spaghetti sauce blanche • Yaourt • Tartine • Salade de fruits • Gaufre • Bissara • Bouza • Sauce pistache • Sauce chocolat • Crêpe salée • Omelette • Fromage • Jambon • Salade composée" }
                ]
            },
            {
                id: "omelettes",
                name: "Omelettes",
                items: [
                    { name: "Champignons", price: "6.000", description: "Omelette aux champignons" },
                    { name: "Fromage", price: "6.500", description: "Omelette au fromage" },
                    { name: "Simple", price: "5.000", description: "Omelette nature" },
                    { name: "Thon", price: "8.000", description: "Omelette au thon" },
                    { name: "Jambon", price: "6.500", description: "Omelette au jambon" },
                    { name: "Fromage & pommes de terre", price: "7.500", description: "Omelette au fromage et aux pommes de terre" },
                    { name: "Végétarienne", price: "6.000", description: "Omelette végétarienne" }
                ]
            },
            {
                id: "crepe-salee",
                name: "Crêpes salées",
                items: [
                    { name: "Fromage", price: "7.000", description: "Crêpe au fromage fondu" },
                    { name: "Thon", price: "9.000", description: "Crêpe au thon" },
                    { name: "Œuf", price: "7.000", description: "Crêpe à l'œuf" },
                    { name: "Thon fromage", price: "10.000", description: "Crêpe au thon et au fromage" },
                    { name: "Œuf fromage", price: "8.000", description: "Crêpe à l'œuf et au fromage" },
                    { name: "Jambon fromage", price: "9.000", description: "Crêpe au jambon et au fromage" },
                    { name: "L'Ameri", price: "12.000", description: "Crêpe signature de la maison" }
                ]
            }
        ]
    },
    {
        group: "Cuisine",
        categories: [
            {
                id: "fast-food",
                name: "Fast-food",
                items: [
                    { name: "Makloub escalope", price: "10.000-12.000", description: "Makloub à l'escalope" },
                    { name: "Malfouf escalope", price: "10.000-12.000", description: "Malfouf à l'escalope" },
                    { name: "Libanais escalope", price: "10.000-12.000", description: "Sandwich libanais à l'escalope" },
                    { name: "Baguette escalope", price: "10.000-12.000", description: "Baguette à l'escalope" },
                    { name: "Escalope panée", price: "11.000-13.000", description: "Escalope panée croustillante" },
                    { name: "Thon", price: "10.000-12.000", description: "Sandwich au thon" },
                    { name: "Jambon", price: "9.000-11.000", description: "Sandwich au jambon" },
                    { name: "Shawarma", price: "10.000-12.000", description: "Sandwich shawarma" },
                    { name: "Cordon bleu", price: "11.000-13.000", description: "Sandwich cordon bleu" }
                ]
            },
            {
                id: "tacos",
                name: "Tacos",
                items: [
                    { name: "Escalope", price: "13.000", description: "Tacos à l'escalope" },
                    { name: "Escalope panée", price: "13.000", description: "Tacos à l'escalope panée" },
                    { name: "Thon", price: "13.000", description: "Tacos au thon" },
                    { name: "Jambon", price: "11.000", description: "Tacos au jambon" },
                    { name: "Shawarma", price: "13.000", description: "Tacos shawarma" },
                    { name: "Cordon bleu", price: "13.000", description: "Tacos cordon bleu" }
                ]
            },
            {
                id: "panini",
                name: "Paninis maison",
                items: [
                    { name: "Escalope", price: "12.000", description: "Panini à l'escalope" },
                    { name: "Escalope panée", price: "13.000", description: "Panini à l'escalope panée" },
                    { name: "Thon", price: "12.000", description: "Panini au thon" },
                    { name: "Jambon", price: "11.000", description: "Panini au jambon" },
                    { name: "Shawarma", price: "12.000", description: "Panini shawarma" },
                    { name: "Cordon bleu", price: "13.000", description: "Panini cordon bleu" }
                ]
            },
            {
                id: "pizza",
                name: "Pizzas",
                sizes: ["Mini", "Moyenne", "Maxi"],
                items: [
                    { name: "Escalope", price: "10.000/17.000/22.000", description: "Pizza à l'escalope" },
                    { name: "Pepperoni", price: "10.000/17.000/22.000", description: "Pizza pepperoni" },
                    { name: "Neptune", price: "10.000/17.000/22.000", description: "Pizza aux fruits de mer" },
                    { name: "Shawarma", price: "10.000/17.000/22.000", description: "Pizza shawarma" },
                    { name: "Végétarienne", price: "10.000/17.000/22.000", description: "Pizza végétarienne" },
                    { name: "Margherita", price: "8.000/15.000/22.000", description: "Pizza Margherita classique" },
                    { name: "Turque", price: "10.000/17.000/23.000", description: "Pizza de style turc" },
                    { name: "Quatre saisons", price: "12.000/19.000/24.000", description: "Pizza quatre saisons" },
                    { name: "Portion de frites", price: "5.000", description: "Portion de frites" }
                ]
            },
            {
                id: "pasta",
                name: "Pâtes",
                items: [
                    { name: "Bolognaise bœuf", price: "18.000", description: "Pâtes bolognaise au bœuf" },
                    { name: "Bolognaise escalope", price: "15.000", description: "Pâtes bolognaise à l'escalope" },
                    { name: "Escalope sauce blanche", price: "18.000", description: "Pâtes à l'escalope, sauce blanche" },
                    { name: "Escalope sauce rouge", price: "15.000", description: "Pâtes à l'escalope, sauce rouge" },
                    { name: "Fruits de mer sauce rouge", price: "20.000", description: "Pâtes aux fruits de mer, sauce rouge" },
                    { name: "Fruits de mer sauce blanche", price: "25.000", description: "Pâtes aux fruits de mer, sauce blanche" },
                    { name: "Tagliatelles fruits de mer", price: "25.000", description: "Tagliatelles aux fruits de mer" },
                    { name: "Lasagnes viande hachée", price: "18.000", description: "Lasagnes à la viande hachée" },
                    { name: "Lasagnes escalope", price: "15.000", description: "Lasagnes à l'escalope" }
                ]
            },
            {
                id: "ojja",
                name: "Ojja",
                items: [
                    { name: "Merguez", price: "15.000", description: "Ojja aux merguez" },
                    { name: "Escalope", price: "12.000", description: "Ojja à l'escalope" },
                    { name: "Fruits de mer", price: "18.000", description: "Ojja aux fruits de mer" },
                    { name: "Royale", price: "22.000", description: "Ojja royale spéciale" }
                ]
            }
        ]
    },
    {
        group: "Lounge",
        categories: [
            {
                id: "chicha",
                name: "Chicha",
                items: [
                    { name: "Pomme", arabicName: "شيشة تفاح", price: "7.000" },
                    { name: "Menthe", arabicName: "شيشة مونت", price: "7.000" },
                    { name: "Love", arabicName: "شيشة love", price: "7.000" },
                    { name: "Pastèque", arabicName: "شيشة دلاع", price: "7.000" },
                    { name: "Sheikh Mani", arabicName: "شيشة شيخ ماني", price: "7.000" },
                    { name: "Cerise", arabicName: "شيشة حب ملوك", price: "7.000" }
                ]
            }
        ]
    }
];
