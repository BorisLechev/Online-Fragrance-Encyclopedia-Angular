const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const REQUIRED_VALIDATION_MESSAGE = '{PATH} is required';

const fragranceSchema = new Schema({
    name: {
        type: Schema.Types.String,
        required: [true, REQUIRED_VALIDATION_MESSAGE],
        unique: [true, "Fragrance already exists."]
    },
    fragranceType: {
        type: Schema.Types.String,
        required: [true, REQUIRED_VALIDATION_MESSAGE]
    },
    baseNotes: [{
        type: Schema.Types.String,
        required: [true, REQUIRED_VALIDATION_MESSAGE]
    }],
    middleNotes: [{
        type: Schema.Types.String,
        required: [true, REQUIRED_VALIDATION_MESSAGE]
    }],
    topNotes: [{
        type: Schema.Types.String,
        required: [true, REQUIRED_VALIDATION_MESSAGE]
    }],
    sex: {
        type: Schema.Types.String,
        required: [true, REQUIRED_VALIDATION_MESSAGE]
    },
    fragranceCategory: [{
        type: Schema.Types.String,
        required: [true, REQUIRED_VALIDATION_MESSAGE]
    }],
    description: {
        type: Schema.Types.String,
        required: [true, REQUIRED_VALIDATION_MESSAGE]
    },
    bottleSize: {
        type: Schema.Types.Number,
        required: [true, REQUIRED_VALIDATION_MESSAGE]
    },
    price: {
        type: Schema.Types.Number,
        required: [true, REQUIRED_VALIDATION_MESSAGE]
    },
    imageUrl: {
        type: Schema.Types.String,
        required: [true, REQUIRED_VALIDATION_MESSAGE]
    },
    likes: [{
        type: mongoose.Schema.Types.String
    }],
    comments: []
});

const Fragrance = mongoose.model("Fragrance", fragranceSchema);

Fragrance.seedFragrances = async () => {
    try {
        let fragrances = await Fragrance.find();
        if (fragrances.length > 0) return;

        const fragrancesSeed = [{
                name: "Prada L'Homme",
                fragranceType: 'Eau de Toilette',
                baseNotes: ['Cedar', 'Patchouli', 'Amber', 'Sandalwood'],
                middleNotes: ['Geranium', 'Violet', 'Mate', 'Iris'],
                topNotes: ['Neroli', 'Carrot Seeds', 'Black Pepper', 'Cardamom'],
                sex: 'Male',
                fragranceCategory: ['chypre', 'woody'],
                description: "Prada L'Homme L'Homme Eau de Toilette is aimed at anyone who loves luxury and can appreciate the top-quality ingredients and original composition of the fragrance.",
                bottleSize: 100,
                price: 70.14,
                imageUrl: 'https://fimgs.net/mdimg/perfume/375x500.39029.jpg',
                likes: [],
                comments: []
            },
            {
                name: "Armani Acqua di Giò Profumo",
                fragranceType: 'Eau de Parfum',
                baseNotes: ['Patchouli', 'Incense'],
                middleNotes: ['Geranium', 'Rosemary', 'Sage'],
                topNotes: ['Bergamot', 'Sea Notes'],
                sex: 'Male',
                fragranceCategory: ['aquatic', 'aromatic'],
                description: "Armani Acqua di Gio Profumo Eau de Parfum is a perfect modern fragrance that will give you an unmistakable charisma and allow you to achieve your goals easily.",
                bottleSize: 125,
                price: 104.89,
                imageUrl: 'https://fimgs.net/mdimg/perfume/375x500.29727.jpg',
                likes: [],
                comments: []
            },
            {
                name: "Salvatore Ferragamo F by Ferragamo Black",
                fragranceType: 'Eau de Toilette',
                baseNotes: ['Labdanum', 'Tonka Bean'],
                middleNotes: ['Black Pepper', 'Coriander'],
                topNotes: ['Lavender', 'Apple'],
                sex: 'Male',
                fragranceCategory: ['spicy'],
                description: "Salvatore Ferragamo F by Ferragamo Black Eau de Toilette will envelop you in its elegant veil and become an indispensable part of your personality.",
                bottleSize: 100,
                price: 40,
                imageUrl: 'https://fimgs.net/mdimg/perfume/375x500.1699.jpg',
                likes: [],
                comments: []
            },
            {
                name: "Ariana Grande Cloud",
                fragranceType: 'Eau de Toilette',
                baseNotes: ['Woody Notes', 'Musk'],
                middleNotes: ['Coconut', 'Whipped Cream', 'Praline', 'Vanilla Orchid'],
                topNotes: ['Bergamot', 'Pear', 'Lavender'],
                sex: 'Female',
                fragranceCategory: ['Floral', 'Fruity', 'Gourmand'],
                description: "Eau De Parfum 100 ml",
                bottleSize: 100,
                price: 30,
                imageUrl: 'https://fimgs.net/mdimg/perfume/375x500.50384.jpg',
                likes: [],
                comments: []
            },
            {
                name: "Carolina Herrera Good Girl",
                fragranceType: 'Eau de Parfum',
                baseNotes: ['Woody Notes', 'Musk', 'Tonka Bean', 'Cinnamon', 'Cocoa', 'Amber'],
                middleNotes: ['Jasmine Sambac', 'Tuberose', 'Bulgarian rose', 'Orange Blossom'],
                topNotes: ['Almond', 'Coffee', 'Bergamot', 'Lemon'],
                sex: 'Female',
                fragranceCategory: ['Floral', 'Oriental'],
                description: "Eau De Parfum 100 ml",
                bottleSize: 80,
                price: 110,
                imageUrl: 'https://fimgs.net/mdimg/perfume/375x500.39681.jpg',
                likes: [],
                comments: []
            },
            {
                name: "Amouage Jubilation 25",
                fragranceType: 'Eau de Parfum',
                baseNotes: ['Agarwood', 'Amber', 'Cedar', 'Oakmoss', 'Musk', 'Myrrh', 'Opoponax', 'Patchouli', 'Strawflower'],
                middleNotes: ['Cinnamon', 'Clove', 'Guaiac Wood', 'Honey', 'Laurel', 'Orchid', 'Rose', 'Bay Leaf'],
                topNotes: ['Blackberry', 'Coriander', 'Davana', 'Olibanum', 'Labdanum', 'Orange'],
                sex: 'Male',
                fragranceCategory: ['Oriental', 'Fougere'],
                description: "Amouage Jubilation XXV Men is an oriental balm fragrance which can be also classified as a fougere aroma. This eau de parfum by this independent luxury brand from London, which draws inspiration from a rich and varied inheritance of its place of birth in Oman, is incredibly rich, highly sophisticated, and satisfying. Just like any other perfume by Amouage, it's absolutely uniquely inspiring.",
                bottleSize: 100,
                price: 210,
                imageUrl: 'https://fimgs.net/mdimg/perfume/375x500.2366.jpg',
                likes: [],
                comments: []
            },
            {
                name: "Calvin Klein CK One Shock",
                fragranceType: 'Eau de Toilette',
                baseNotes: ['Amber', 'Musk', 'Patchouli', 'Tobacco', 'Woody Notes'],
                middleNotes: ['Basil', 'Cardamom', 'Osmanthus', 'Pepper'],
                topNotes: ['Clementine', 'Cucumber', 'Lavender'],
                sex: 'Male',
                fragranceCategory: ['Spicy', 'Oriental'],
                description: "This cocktail of unusual, mutually antithetic ingredients makes the fragrance very original and dynamic, yet sultry. This cologne is destined for spontaneous men with busy lifestyles and 'party' spirits.",
                bottleSize: 100,
                price: 25,
                imageUrl: 'https://fimgs.net/mdimg/perfume/375x500.12520.jpg',
                likes: [],
                comments: []
            },
            {
                name: "Juicy Couture Viva La Juicy",
                fragranceType: 'Eau de Parfum',
                baseNotes: ['Amber', 'Caramel', 'Praline', 'Sandalwood', 'Vanilla'],
                middleNotes: ['Gardenia', 'Honey Suckle', 'Jasmine'],
                topNotes: ['Forest Fruits', 'Tangerine'],
                sex: 'Female',
                fragranceCategory: ['Floral', 'Fruity', 'Gourmand'],
                description: "Viva La Juicy is ideal for all young women and girls who like to have fun, do not want to wear rich and ostensible scents and look for freshness and a sweet taste of youth and joy of life. The perfume by Juicy Couture is perfect to wear particularly in warmer weather and it is suitable for every occasion.",
                bottleSize: 100,
                price: 44,
                imageUrl: 'https://fimgs.net/mdimg/perfume/375x500.4410.jpg',
                likes: [],
                comments: []
            },
            {
                name: "Bvlgari AQVA Amara",
                fragranceType: 'Eau de Toilette',
                baseNotes: ['Indonesian Patchouli Leaf', 'Olibanum'],
                middleNotes: ['Neroli', 'Water Notes'],
                topNotes: ['Sicilian Mandarin'],
                sex: 'Male',
                fragranceCategory: ['Aquatic', 'Woody'],
                description: "Bvlgari fragrances | Bvlgari, the symbol of Italian style, was founded in 1884 in Rome. The brand takes its inspiration from the timeless beauty of old Greek and Roman art, a great passion of Sotirio Bvlgari, and it still shows in the design of the Bvlgari perfume bottles.",
                bottleSize: 100,
                price: 40,
                imageUrl: 'https://fimgs.net/mdimg/perfume/375x500.22675.jpg',
                likes: [],
                comments: []
            },
            {
                name: "Lancôme La Vie Est Belle",
                fragranceType: 'Eau de Parfum',
                baseNotes: ['Patchouli', 'Praline', 'Tonka Beans', 'Vanilla'],
                middleNotes: ['Iris', 'Jasmine', 'Orange Tree Blossom'],
                topNotes: ['Black Currant', 'Pear'],
                sex: 'Female',
                fragranceCategory: ['Floral', 'Fruity', 'Gourmand'],
                description: "Lancôme La Vie Est Belle Eau de Parfum is a symbol of freedom and happiness, a tribute to all of life’s beauty. This exclusive perfume for women was designed to put a smile on your face instantly.",
                bottleSize: 75,
                price: 67.5,
                imageUrl: 'https://fimgs.net/mdimg/perfume/375x500.14982.jpg',
                likes: [],
                comments: []
            },
            {
                name: "Chanel Chance Eau Tendre Eau de Parfum",
                fragranceType: 'Eau de Parfum',
                baseNotes: ['White Musk'],
                middleNotes: ['Jasmine', 'Rose'],
                topNotes: ['Grapefruit', 'Quince'],
                sex: 'Female',
                fragranceCategory: ['Floral', 'Fruity'],
                description: "Eau De Parfum 100 ml",
                bottleSize: 100,
                price: 140,
                imageUrl: 'https://fimgs.net/mdimg/perfume/375x500.52359.jpg',
                likes: [],
                comments: []
            },
            {
                name: "Valentino Uomo Intense",
                fragranceType: 'Eau de Parfum',
                baseNotes: ['Leather', 'Vanilla'],
                middleNotes: ['Iris', 'Tonka Bean'],
                topNotes: ['Mandarin Orange', 'Clary Sage'],
                sex: 'Male',
                fragranceCategory: ['Leather'],
                description: "The composition is suave leathery, deep and bright; a typical Italian fragrance style. While the original fragrance represents white leather, the new version brings the intense scent of black leather. Its top notes contain clary sage oil and fresh mandarin. The heart notes include the elegance of iris absolute and tonka bean, laid on a base of black leather and vanilla bean.",
                bottleSize: 100,
                price: 60,
                imageUrl: 'https://fimgs.net/mdimg/perfume/375x500.38254.jpg',
                likes: [],
                comments: []
            }
        ];

        Fragrance
            .create(fragrancesSeed)
            .then(() => console.log('Seeded fragrances successfully.'));
    } catch (err) {
        console.error(err);
    }
};

module.exports = Fragrance;