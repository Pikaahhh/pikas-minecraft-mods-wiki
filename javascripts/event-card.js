// The card above the home page while a raid event is on
const EVENTS = 'https://pikaahhh.github.io/CRDPEV/events.json';
// These icons aren't ours so they come from their own repos, and a fixed version so an update can't break them
const TYPE_ICONS = 'textures/gui/types.png';
const SUMMARY_ICONS = 'https://raw.githubusercontent.com/yajatkaul/CobblemonMegaShowdown/45aa39db7000dfe0dbda3cc86844348c80169e65/common/src/main/resources/assets/mega_showdown/textures/gui/summary/';
const TYPES = ['normal', 'fire', 'water', 'grass', 'electric', 'ice', 'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug', 'rock',
  'ghost', 'dragon', 'dark', 'steel', 'fairy'];
const SILHOUETTE_COLOURS = {tera: [38, 52, 72], max: [24, 8, 32], mega: [20, 4, 15]};
const TITLES = {tera: 'Tera Raid Event', max: 'Max Raid Event', mega: 'Mega Raid Event'};

function getTimeLeft(end) {
  const minutes = Math.ceil((new Date(end) - new Date()) / 60000);
  const days = Math.floor(minutes / 1440), hours = Math.floor(minutes / 60) % 24;
  return [days && `${days}d`, hours && `${hours}h`, `${minutes % 60}m`].filter(Boolean).join(' ');
}

function addText(card, className, text) {
  const element = document.createElement('div');
  element.className = className;
  element.textContent = text;
  card.append(element);
  return element;
}

function addPicture(card, className, file) {
  const picture = new Image();
  picture.className = className;
  picture.src = file.startsWith('https:') ? file : `assets/events/${file}`;
  picture.alt = '';
  card.append(picture);
  return picture;
}

// Where the boss stands in its picture
const SPOT = {centre: 65, feet: 75, width: 88, height: 70, cardWidth: 130, cardHeight: 80};

// The picture stays if anything goes wrong in here
async function showMovingBoss(card, boss) {
  const {createSilhouette} = await import('./pokemon-silhouette.js');
  const canvas = document.createElement('canvas');
  const draw = await createSilhouette(canvas, boss.moving, SILHOUETTE_COLOURS[boss.type], () => SPOT);
  const drawFrame = now => {
    if (!canvas.isConnected) return;
    const width = Math.round(canvas.clientWidth * devicePixelRatio), height = Math.round(canvas.clientHeight * devicePixelRatio);
    if (canvas.width !== width || canvas.height !== height) Object.assign(canvas, {width, height});
    draw(now / 1000);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(drawFrame);
  };
  canvas.className = 'event-moving';
  card.querySelector('.event-boss').replaceWith(canvas);
  drawFrame(performance.now());
}

const getMessage = event => event.text ?? `A special ${event.name} is appearing frequently in Raid Dens.`;

function getEndTime(event) {
  const time = new Date(event.end).toLocaleString('en-AU', {day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit'});
  return time.replace(' at ', ', ').replace(/\s/g, '\u00a0');
}

function setEndTime(card, event) {
  const timeLeft = `Ends In ${getTimeLeft(event.end)}`.replaceAll(' ', '\u00a0');
  card.querySelector('.event-ends').textContent = `${timeLeft} (${getEndTime(event)})`;
}

const loadCobblemonPicture = async path => {
  const {getCobblemonFile} = await import('./pokemon-silhouette.js');
  return URL.createObjectURL(await (await getCobblemonFile(path)).blob());
};

// Shiny and Gigantamax bosses get their symbol after their name
function addTitle(card, event, boss) {
  const title = addText(card, 'event-title', ''), name = addText(title, 'event-name', '');
  addText(name, 'event-word', event.name);
  if (boss.special) {
    name.classList.add(`event-${boss.special}`);
    const isShiny = boss.special === 'shiny', symbol = new Image();
    symbol.className = 'event-word';
    symbol.onload = () => { symbol.alt = isShiny ? 'Shiny' : 'Gigantamax'; };
    // It says it in words if the symbol can't load
    symbol.onerror = () => {
      symbol.remove();
      name.firstChild.textContent = `${isShiny ? 'Shiny' : 'G-Max'} ${event.name}`;
      fitTitle(title);
    };
    symbol.src = isShiny ? 'assets/events/shiny.png' : `${SUMMARY_ICONS}gmax.png`;
    name.append(symbol);
  }
  title.append(' ');
  addText(title, 'event-word', TITLES[boss.type]);
  addText(card, 'event-line', '');
  fitTitle(title);
}

// Long names get their letters closer together, and the line under them is as long as they are
function fitTitle(title) {
  for (let gap = 4; gap >= 0; gap--) {
    title.style.setProperty('--gap', gap);
    if (title.scrollWidth <= title.clientWidth) break;
  }
  const card = title.parentElement, pixel = parseFloat(getComputedStyle(card).fontSize) / 8;
  const right = Math.max(...[...title.querySelectorAll('.event-word')].map(word => word.getBoundingClientRect().right));
  card.style.setProperty('--line', (right - title.getBoundingClientRect().left) / pixel);
}

function addIcon(card, boss) {
  if (boss.type !== 'max') {
    addPicture(card, 'event-icon', boss.type === 'tera' ? `${SUMMARY_ICONS}tera_types/${boss.element}.png` : 'mega-icon.png');
    return;
  }
  const icon = addText(card, 'event-icon', '');
  icon.style.backgroundPositionX = `${TYPES.indexOf(boss.element) / (TYPES.length - 1) * 100}%`;
  loadCobblemonPicture(TYPE_ICONS).then(picture => { icon.style.backgroundImage = `url(${picture})`; }).catch(() => {});
}

function showCard(box, event, boss) {
  box.replaceChildren();
  const card = addText(box, `event-card event-${boss.type}`, '');
  const back = document.createElement('canvas');
  back.className = 'event-back';
  card.append(back);
  addPicture(card, 'event-boss', boss.picture);
  addIcon(card, boss);
  addText(card, 'event-level', `Lv. ${boss.level}`);
  const stars = addText(card, 'event-stars', '');
  for (let i = 0; i < boss.stars; i++) addPicture(stars, 'event-star', 'star.png');

  addTitle(card, event, boss);
  addText(card, 'event-row', getMessage(event));
  addText(card, 'event-row event-ends', '');
  setEndTime(card, event);

  const colours = new Image();
  colours.src = `assets/events/${boss.type}.png`;
  colours.decode().then(() => {
    const canvas = Object.assign(document.createElement('canvas'), {width: 555, height: 186});
    canvas.getContext('2d').drawImage(colours, 0, 0);
    card.colours = new Uint32Array(canvas.getContext('2d').getImageData(0, 0, 555, 186).data.buffer);
    new ResizeObserver(() => {
      fitTitle(card.querySelector('.event-title'));
      drawBack(card);
    }).observe(card);
  });
  if (boss.moving) showMovingBoss(card, boss).catch(() => {});
  return card;
}

// The same card the raid lobby draws, only shorter and wider
function drawBack(card) {
  const back = card.querySelector('.event-back'), pixel = parseFloat(getComputedStyle(card).fontSize) / 8;
  const width = Math.round(card.clientWidth / pixel), height = Math.round(card.clientHeight / pixel), corner = 16, round = 6;
  // The band's edge goes from its top right to its bottom left
  const isPhone = matchMedia('(max-width: 760px)').matches;
  const [x1, y1, x2, y2] = isPhone ? [200, 86, 0, 136] : [width - 191, 0, width - 271, 80];
  Object.assign(back, {width, height});
  const picture = new ImageData(width, height), pixels = new Uint32Array(picture.data.buffer);
  const length = Math.hypot(x2 - x1, y2 - y1);
  for (let y = 0; y < height; y++) {
    const row = Math.floor(y * 185 / (height - 1)) * 555;
    const fromCorner = y + 0.5 - Math.min(Math.max(y + 0.5, round), height - round);
    const inset = Math.round(round - Math.sqrt(round * round - fromCorner * fromCorner));
    for (let x = inset; x < width - inset; x++) {
      const pastEdge = ((x1 - x2) * (y + 0.5 - y2) - (y1 - y2) * (x + 0.5 - x2)) / length;
      const pastCorner = x + y - (width + height - corner);
      let from = x < 250 ? x : 0;
      if (pastEdge >= 0 && pastCorner < 3) from = pastCorner >= 0 ? 554 : pastEdge < 1.4 ? 553 : 320 + Math.min(232, Math.max(0, x - width + 233));
      pixels[y * width + x] = card.colours[row + from];
    }
  }
  back.getContext('2d').putImageData(picture, 0, 0);
}

const eventBox = document.getElementById('event-box');
if (eventBox) {
  document.querySelector('.md-tabs').after(eventBox);
  Promise.all([EVENTS, 'assets/events/bosses.json'].map(file => fetch(file).then(reply => reply.json()))).then(async ([file, bosses]) => {
    await document.fonts.load(`16px ${getComputedStyle(document.documentElement).getPropertyValue('--mc-font')}`);
    let shown, card;
    const update = () => {
      const now = new Date();
      const event = file.events.find(({start, end}) => new Date(start) <= now && now < new Date(end));
      const boss = bosses[event?.raids[0].boss];
      eventBox.hidden = !boss;
      if (!boss) return;
      if (event !== shown) card = showCard(eventBox, event, boss);
      shown = event;
      setEndTime(card, event);
    };
    update();
    setInterval(update, 30000);
  });
}
