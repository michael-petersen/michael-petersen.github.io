// Each entry ends with shape, color, and a note. Use '' for a blank note.
const cookieplateItems = {
    'Chocolate-dipped Mint Cookies': ['chocolate', 'mint','circle', 'green', 'freeze as dough, needs finish'],
    'Chocolate Peppermint Bark Cookies': ['chocolate', 'mint','circle', 'dark brown', 'freeze as balls'],
    'Chili Cheese Shortbread': ['savory','circle', 'golden', 'slice from frozen logs'],
    'Ginger-Almond Florentines': ['ginger', 'chocolate','circle', 'golden', 'must be made fresh'],
    "St. Clement's Sugar Cookies": ['citrus','sugar','cutout', 'multi', 'freeze as dough'],
    'Iced-spiced Hermits': ['gingerbread','sticks', 'brown', 'freeze as complete cookies'],
    'Tiramisu Snowballs': ['teacake', 'coffee', 'sphere', 'white', 'must be made fresh'],
    'Carrot Halwa': ['chewy', 'circle', 'golden', 'freeze as balls'],
    'Chocolate Tahini Cookies': ['chocolate', 'nutty', 'circle', 'dark brown', 'slice from frozen logs'],
    'Matcha Sugar Cookies': ['matcha', 'sugar', 'cutout', 'green', 'freeze as dough'],
    'Peanut Brown Butter Cookies': ['nutty', 'chewy', 'circle', 'golden', 'freeze as balls'],
    'Mortadella Shortbread Cookies': ['nutty','fruity','circle', 'red', 'slice from frozen logs'],
    'Pecan Hazelnut': ['nutty', 'chewy','circle', 'golden', 'freeze as complete cookies'],
    'Coconut Peanut Mochi Balls': ['nutty', 'coconut', 'sphere', 'white', 'must be made fresh'],
    'Pomegranate Gingerbread Cookies': ['gingerbread','cutout', 'brown', 'freeze as dough'],
    "Grandpa Petersen's Fudge": ['chocolate','square', 'dark brown', 'must be made fresh'],
    'Chocolate Halva': ['nutty','chocolate','square', 'golden', 'must be made fresh'],
    'Mint Chocolate Tiffin': ['chocolate', 'mint', 'triangles', 'white', 'freeze as dough'],
    'Peppermint Spiral Butter Cookies': ['mint','butter','spiral','pink','slice from frozen logs']
};

// Placeholder difficulty points per cookie, keyed by the final note.
const difficultyByNote = {
    'must be made fresh': 5,
    '(tbd, assume fresh)': 5,
    'freeze as dough, needs finish': 4,
    'freeze as dough': 3,
    'freeze as balls': 2,
    'slice from frozen logs': 2,    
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
        'Chocolate Peppermint Bark Cookies',
        'Peppermint Spiral Butter Cookies'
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
