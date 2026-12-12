// Each entry ends with geometry and a note. Use '' for a blank note.
const cookieplateItems = {
    'Chocolate-dipped Mint Cookies': ['chocolate', 'mint','circle', 'freeze dough, dip later'],
    'Chocolate Peppermint Bark Cookies': ['chocolate', 'mint','circle', 'freeze as balls'],
    'Chili Cheese Shortbread': ['savory','circle', 'slice from frozen logs'],
    'Ginger-almond Florentines': ['chewy', 'chocolate','circle', 'must be made fresh'],
    'Lemon Sugar Rollout Cookies': ['rollout','sugar','cutout', '(tbd)'],
    'Iced-spiced Hermits': ['gingerbread','sticks', 'freeze as complete cookies (incl. frosting)'],
    'Tiramisu Snowballs': ['teacake', 'coffe', 'sphere', 'must be made fresh'],
    'Carrot Halwa': ['chewy', 'circle','freeze as balls'],
    'Chocolate Tahini Cookies': ['chocolate', 'nutty', 'circle', 'slice from frozen logs'],
    'Matcha Sugar Rollout Cookies': ['matcha', 'sugar', 'cutout', 'freeze as dough'],
    'Peanut Brown Butter Cookies': ['nutty', 'chewy', 'circle', '(tbd)'],
    'Mortadella cookies': ['nutty','fruity','circle','slice from frozen logs'],
    'Pecan Hazelnut': ['nutty', 'circle', 'freeze as complete cookies'],
    'Coconut Peanut Mochi Balls': ['nutty', 'chewy', 'sphere', 'must be made fresh'],
    'Pomegranate Gingerbread Cookies': ['gingerbread','cutout','freeze as dough']


};

// Each preset replaces the current plate with the named cookies.
const cookieplatePresets = {
    '2024': [
        'Chocolate-dipped Mint Cookies',
        'Chili Cheese Shortbread',
        'Ginger-almond Florentines',
        'Lemon Sugar Rollout Cookies',
        'Iced-spiced Hermits',
        'Tiramisu Snowballs',
        'Carrot Halwa',
        'Chocolate Tahini Cookies'

    ],
    '2025': [
        'Chocolate Peppermint Bark Cookies',
        'Chili Cheese Shortbread',
        'Ginger-almond Florentines',
        'Matcha Sugar Rollout Cookies',
        'Iced-spiced Hermits',
        'Peanut Brown Butter Cookies',
        'Mortadella cookies',
        'Pecan Hazelnut'
    ],
    '2026': [
        'Coconut Peanut Mochi Balls',
        'Matcha Sugar Rollout Cookies',
        'Pomegranate Gingerbread Cookies',
        'Mortadella cookies',
        'Lemon Sugar Rollout Cookies'
    ],
    'reset': []
};
