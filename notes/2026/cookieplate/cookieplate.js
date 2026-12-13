const key = 'notes.2026.collection.v1';
const sections = document.querySelectorAll('section');
const statusLine = document.querySelector('[role=status]');
const items = Object.entries(cookieplateItems).map(([title, values]) => ({
    title,
    tags: values.slice(0, -1),
    note: values.at(-1)
}));
const catalogSize = items.length;
let dragged = null;

function storageWarning() {
    statusLine.textContent = 'Browser storage is unavailable. Changes will last only until you reload.';
}

try {
    const saved = JSON.parse(localStorage.getItem(key));
    // The original array started with five built-in examples, followed by user additions.
    const state = Array.isArray(saved) ? {
        primary: saved.slice(0, 5).filter(item => item.primary).map(item => item.title),
        additions: saved.slice(5)
    } : saved;
    if (state) {
        for (const item of items) item.primary = state.primary.includes(item.title);
        items.push(...state.additions);
    }
} catch {
    storageWarning();
}

const search = document.querySelector('input[type="search"]');
const suggestions = document.querySelector('#tag-list');
const greens = [
    '#edf9ef', '#d9f3df', '#bfebcc', '#a2dfb6', '#81d19e', '#60bf86',
    '#42ac70', '#218451', '#167344', '#106239', '#0a502f', '#053e25'
];
const reds = [
    '#fff0ef', '#ffdfdd', '#ffceca', '#ffbcb7', '#ffa6a0', '#ff9089',
    '#f57a73', '#c33c37', '#ac2b29', '#942020', '#791818', '#601010'
];

function tagColors(values, palette, darkInk) {
    const tags = [...new Set(values)].sort();
    const intervals = Math.max(1, Math.min(tags.length, palette.length) - 1);
    return new Map(tags.map((tag, index) => {
        const step = Math.round((index % palette.length) * (palette.length - 1) / intervals);
        return [tag, { background: palette[step], ink: step < 7 ? darkInk : '#fff' }];
    }));
}

// Shape and color share the geometry palette.
const flavorTags = item => item.tags.slice(0, -2);
const geometryTags = item => item.tags.slice(-2);
const flavors = tagColors(items.flatMap(flavorTags), greens, '#10291b');
const geometries = tagColors(items.flatMap(geometryTags), reds, '#361010');
for (const tag of new Set([...flavors.keys(), ...geometries.keys()])) {
    suggestions.append(new Option(tag, tag));
}

function saveAndRender() {
    try {
        localStorage.setItem(key, JSON.stringify({
            primary: items.slice(0, catalogSize).filter(item => item.primary).map(item => item.title),
            additions: items.slice(catalogSize)
        }));
    } catch {
        storageWarning();
    }
    render();
}

const presets = document.querySelector('#presets');
const presetButtons = new Map();
function replacePlate(titles, save = true) {
    for (const [index, item] of items.entries()) {
        item.primary = index < catalogSize && titles.includes(item.title);
    }
    search.value = '';
    if (save) saveAndRender();
    else render();
}

const presetYears = Object.keys(cookieplatePresets).sort((a, b) => Number(b) - Number(a));
for (const name of presetYears) {
    const titles = cookieplatePresets[name];
    const button = document.createElement('button');
    button.textContent = name;
    button.title = titles.join(', ');
    button.onclick = () => replacePlate(titles);
    presetButtons.set(button, titles);
    presets.append(button);
}

const randomButton = document.createElement('button');
randomButton.textContent = 'random 8';
randomButton.onclick = () => {
    const pool = Object.keys(cookieplateItems);
    const selected = [];
    while (selected.length < 8 && pool.length) {
        const index = Math.floor(Math.random() * pool.length);
        selected.push(pool.splice(index, 1)[0]);
    }
    replacePlate(selected);
};
presets.append(randomButton);

const resetButton = document.createElement('button');
resetButton.textContent = 'reset';
resetButton.onclick = () => replacePlate([]);
presets.append(resetButton);

function move(item, primary) {
    if (!!item.primary === primary) return;
    item.primary = primary;
    saveAndRender();
    document.getElementById('move-' + items.indexOf(item)).focus();
}

function clearDrag() {
    dragged = null;
    sections.forEach(section => section.classList.remove('over'));
}

for (const section of sections) {
    section.ondragover = event => {
        if (!dragged) return;
        event.preventDefault();
        section.classList.add('over');
    };
    section.ondragleave = event => {
        if (!section.contains(event.relatedTarget)) section.classList.remove('over');
    };
    section.ondrop = event => {
        if (!dragged) return;
        event.preventDefault();
        move(dragged, section.id === 'primary');
        clearDrag();
    };
}

function plateDifficulty(plate) {
    return plate.reduce((sum, item) => {
        const points = difficultyByNote[item.note];
        return sum + (Number.isInteger(points) ? points : 0);
    }, 0);
}

function plateScore(plate) {
    const uniqueFlavors = new Set(plate.flatMap(flavorTags));
    const uniqueGeometries = new Set(plate.flatMap(geometryTags));
    const base = uniqueFlavors.size + uniqueGeometries.size;
    return base;
}

function render() {
    const selected = items.filter(item => item.primary);
    for (const [button, titles] of presetButtons) {
        const active = selected.length === titles.length &&
            selected.every(item => titles.includes(item.title));
        button.setAttribute('aria-pressed', String(active));
    }

    const query = search.value.trim().toLowerCase();
    for (const section of sections) {
        const primary = section.id === 'primary';
        const group = items.filter(item => !!item.primary === primary);
        const rows = group.filter(item => !query ||
            item.tags.some(tag => tag.toLowerCase().includes(query)));
        const heading = document.createElement('h2');
        heading.textContent = section.getAttribute('aria-label');
        const count = document.createElement('small');
        count.textContent = query ? rows.length + " of " + group.length : rows.length;
        heading.append(count);
        if (primary) {
            const score = document.createElement('small');
            const total = plateScore(group);
            const average = group.length ? total / group.length : 0;
            count.textContent += group.length === 1 ? " cookie" : " cookies";
            score.textContent = `· Uniqueness ${total} (${average.toFixed(2)} per cookie)`;
            score.title = '1 point per unique flavor, shape, or color';
            const difficulty = document.createElement('small');
            difficulty.textContent = `· Difficulty ${plateDifficulty(group)}`;
            difficulty.title = 'Sum of preparation points for every cookie on the plate';
            heading.append(score, difficulty);
        }
        section.replaceChildren(heading);
        if (!rows.length) {
            const hint = document.createElement('p');
            hint.className = 'empty';
            hint.textContent = query ? 'No matching items' : primary ? 'Drop items here' : 'Drop items here to return them';
            section.append(hint);
        }
        for (const item of rows) {
            const row = document.querySelector('template').content.firstElementChild.cloneNode(true);
            row.querySelector('strong').textContent = item.title;
            row.querySelector('.note').textContent = item.note ?? '';
            for (const [index, tag] of item.tags.entries()) {
                const label = document.createElement('span');
                label.textContent = tag;
                const geometry = index >= item.tags.length - 2;
                const colors = (geometry ? geometries : flavors).get(tag);
                label.title = index === item.tags.length - 1 ? 'Color' : geometry ? 'Shape' : 'Flavor';
                label.style.setProperty('--tag-color', colors.background);
                label.style.setProperty('--ink', colors.ink);
                row.querySelector('.tags').append(label);
            }
            const button = row.querySelector('button');
            button.id = 'move-' + items.indexOf(item);
            button.textContent = primary ? 'Return to collection' : 'Move to plate';
            button.setAttribute('aria-label', button.textContent + ' — ' + item.title);
            button.onclick = () => move(item, !primary);
            row.ondragstart = event => {
                dragged = item;
                event.dataTransfer.effectAllowed = 'move';
                event.dataTransfer.setData('text/plain', item.title);
            };
            row.ondragend = clearDrag;
            section.append(row);
        }
    }
}

search.addEventListener('input', render);
replacePlate(cookieplatePresets['2026'], false);
