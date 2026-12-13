// Each entry ends with geometry and a note. Use '' for a blank note.
const cookieplateItems = {
    'Chocolate-dipped Mint Cookies': ['chocolate', 'mint','circle', 'freeze as dough, needs finish'],
    'Chocolate Peppermint Bark Cookies': ['chocolate', 'mint','circle', 'freeze as balls'],
    'Chili Cheese Shortbread': ['savory','circle', 'slice from frozen logs'],
    'Ginger-Almond Florentines': ['chewy', 'chocolate','circle', 'must be made fresh'],
    "St. Clement's Sugar Cookies": ['citrus','sugar','cutout', 'freeze as dough'],
    'Iced-spiced Hermits': ['gingerbread','sticks', 'freeze as complete cookies'],
    'Tiramisu Snowballs': ['teacake', 'coffe', 'sphere', 'must be made fresh'],
    'Carrot Halwa': ['chewy', 'circle','freeze as balls'],
    'Chocolate Tahini Cookies': ['chocolate', 'nutty', 'circle', 'slice from frozen logs'],
    'Matcha Sugar Cookies': ['matcha', 'sugar', 'cutout', 'freeze as dough'],
    'Peanut Brown Butter Cookies': ['nutty', 'chewy', 'circle', 'freeze as balls'],
    'Mortadella Shortbread Cookies': ['nutty','fruity','circle','slice from frozen logs'],
    'Pecan Hazelnut': ['nutty', 'circle', 'freeze as complete cookies'],
    'Coconut Peanut Mochi Balls': ['nutty', 'coconut', 'sphere', 'must be made fresh'],
    'Pomegranate Gingerbread Cookies': ['gingerbread','cutout','freeze as dough'],
    "Grandpa Petersen's Fudge": ['chocolate','square','must be made fresh'],
    'Chocolate Halva': ['nutty','chocolate','square','must be made fresh'],
    'Mint Chocolate Tiffin': ['chocolate', 'mint', 'triangles', 'freeze as dough']
};

// Placeholder difficulty points per cookie, keyed by the final note.
const difficultyByNote = {
    'freeze as dough, needs finish': 3,
    'freeze as balls': 2,
    'slice from frozen logs': 2,
    'must be made fresh': 5,
    '(tbd)': 0,    
    'freeze as dough': 2,
    'freeze as complete cookies': 1
};

// Each preset replaces the current plate with the named cookies.
const cookieplatePresets = {
    '2026': [
        'Coconut Peanut Mochi Balls',
        'Matcha Sugar Cookies',
        'Pomegranate Gingerbread Cookies',
        'Mortadella Shortbread Cookies',
        "St. Clement's Sugar Cookies",
        'Chocolate Peppermint Bark Cookies'
    ],
    '2025': [
        'Chocolate Peppermint Bark Cookies',
        'Chili Cheese Shortbread',
        'Ginger-Almond Florentines',
        'Matcha Sugar Cookies',
        'Iced-spiced Hermits',
        'Peanut Brown Butter Cookies',
        'Mortadella Shortbread Cookies',
        'Pecan Hazelnut',
        'Chocolate Halva'
    ],
    '2024': [
        'Chocolate-dipped Mint Cookies',
        'Chili Cheese Shortbread',
        'Ginger-Almond Florentines',
        "St. Clement's Sugar Cookies",
        'Iced-spiced Hermits',
        'Tiramisu Snowballs',
        'Carrot Halwa',
        'Chocolate Tahini Cookies'

    ]
};
