// Draws the moving shadow of a Pokémon with the model and animation from Cobblemon's own repo.
// The formulas in the animations are only ever read as maths, nothing in those files gets run
const COBBLEMON = 'https://gitlab.com/api/v4/projects/cable-mc%2Fcobblemon/repository/files/';
const COBBLEMON_VERSION = '1.8.4';

// Each file is kept in the browser, since their site only lets everyone ask for so many an hour
export async function getCobblemonFile(path) {
  const address = `${COBBLEMON}${encodeURIComponent(`common/src/main/resources/assets/cobblemon/${path}`)}/raw?ref=${COBBLEMON_VERSION}`;
  const saved = await caches.open('cobblemon-files');
  const found = await saved.match(address);
  if (found) return found;
  const reply = await fetch(address);
  if (!reply.ok) throw new Error(`${path} didn't load`);
  await saved.put(address, reply.clone());
  return reply;
}

const DEGREES = Math.PI / 180;
const MATHS = {
  sin: a => Math.sin(a * DEGREES), cos: a => Math.cos(a * DEGREES), abs: Math.abs, pow: Math.pow, sqrt: Math.sqrt, min: Math.min,
  max: Math.max, floor: Math.floor, ceil: Math.ceil, round: Math.round, mod: (a, b) => a % b, exp: Math.exp,
  clamp: (value, low, high) => Math.min(Math.max(value, low), high), lerp: (a, b, share) => a + (b - a) * share,
};

// Turns "1+math.sin(q.anim_time*90)" into a function of the time
function readFormula(formula) {
  if (typeof formula === 'number') return () => formula;
  const parts = formula.toLowerCase().match(/[a-z_][a-z_0-9.]*|\d*\.?\d+|[-+*/(),]/g) ?? [];
  let next = 0;
  const readValue = () => {
    const part = parts[next++];
    if (part === '-') { const value = readValue(); return time => -value(time); }
    if (part === '+') return readValue();
    if (part === '(') { const value = readSum(); next++; return value; }
    if (/^(q|query)\.(anim_time|life_time)$/.test(part)) return time => time;
    if (part === 'math.pi') return () => Math.PI;
    if (part?.startsWith('math.') && Object.hasOwn(MATHS, part.slice(5)) && parts[next++] === '(') {
      const inputs = [];
      do inputs.push(readSum()); while (parts[next++] === ',');
      return time => MATHS[part.slice(5)](...inputs.map(input => input(time)));
    }
    const number = Number(part);
    if (Number.isNaN(number)) throw new Error(`Unknown formula: ${formula}`);
    return () => number;
  };
  const readProduct = () => {
    let left = readValue();
    while (parts[next] === '*' || parts[next] === '/') {
      const a = left, divide = parts[next++] === '/', b = readValue();
      left = divide ? time => a(time) / b(time) : time => a(time) * b(time);
    }
    return left;
  };
  const readSum = () => {
    let left = readProduct();
    while (parts[next] === '+' || parts[next] === '-') {
      const a = left, minus = parts[next++] === '-', b = readProduct();
      left = minus ? time => a(time) - b(time) : time => a(time) + b(time);
    }
    return left;
  };
  return readSum();
}

function readVector(value) {
  const axes = (Array.isArray(value) ? value : [value, value, value]).map(readFormula);
  return time => axes.map(axis => axis(time));
}

function readChannel(channel) {
  if (typeof channel !== 'object' || Array.isArray(channel)) return readVector(channel);
  if (channel.vector) return readVector(channel.vector);
  const frames = Object.entries(channel).map(([time, value]) => {
    const isPlain = typeof value !== 'object' || Array.isArray(value);
    const read = end => readVector(isPlain ? value : value[end]?.vector ?? value[end] ?? value.post?.vector ?? value.post ?? value.vector);
    return {time: Number(time), pre: read('pre'), post: read('post'), smooth: value.lerp_mode === 'catmullrom'};
  }).sort((a, b) => a.time - b.time);
  return time => {
    const after = frames.findIndex(frame => frame.time > time);
    if (after === 0) return frames[0].pre(time);
    if (after < 0) return frames.at(-1).post(time);
    const a = frames[after - 1], b = frames[after], share = (time - a.time) / (b.time - a.time);
    const from = a.post(time), to = b.pre(time);
    if (!a.smooth && !b.smooth) return from.map((value, i) => value + (to[i] - value) * share);
    const before = (frames[after - 2] ?? a).post(time), later = (frames[after + 1] ?? b).pre(time);
    return from.map((value, i) => value + 0.5 * share * (to[i] - before[i] + share * (2 * before[i] - 5 * value + 4 * to[i] - later[i]
        + share * (3 * (value - to[i]) + later[i] - before[i]))));
  };
}

const multiply = (a, b) => a.map((_, i) => [0, 1, 2, 3].reduce((sum, k) => sum + a[(i % 4) + k * 4] * b[k + (i >> 2) * 4], 0));
const move = ([x, y, z]) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
const stretch = ([x, y, z]) => [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1];
const apply = (m, [x, y, z]) => [0, 1, 2].map(i => m[i] * x + m[i + 4] * y + m[i + 8] * z + m[i + 12]);
function rotate([x, y, z]) {
  const [a, b, c] = [x, y, z].map(angle => Math.cos(angle * DEGREES)), [d, e, f] = [x, y, z].map(angle => Math.sin(angle * DEGREES));
  return [b * c, b * f, -e, 0, d * e * c - a * f, d * e * f + a * c, d * b, 0, a * e * c + d * f, a * e * f - d * c, a * b, 0, 0, 0, 0, 1];
}

// Two triangles for each side of a cube, with x the other way around like every Bedrock model
function readCube(cube, width, height, mirrored) {
  const grow = cube.inflate ?? 0, [w, h, d] = cube.size, [ox, oy, oz] = cube.origin;
  const x0 = -ox - w - grow, x1 = -ox + grow, y0 = oy - grow, y1 = oy + h + grow, z0 = oz - grow, z1 = oz + d + grow;
  const corners = {
    north: [[x1, y1, z0], [x0, y1, z0], [x0, y0, z0], [x1, y0, z0]], south: [[x0, y1, z1], [x1, y1, z1], [x1, y0, z1], [x0, y0, z1]],
    east: [[x1, y1, z1], [x1, y1, z0], [x1, y0, z0], [x1, y0, z1]], west: [[x0, y1, z0], [x0, y1, z1], [x0, y0, z1], [x0, y0, z0]],
    up: [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], down: [[x0, y0, z1], [x1, y0, z1], [x1, y0, z0], [x0, y0, z0]],
  };
  let sides = cube.uv;
  if (Array.isArray(sides)) {
    const [u, v] = sides, [a, b, c] = cube.size.map(Math.floor);
    sides = {
      east: [u, v + c, c, b], west: [u + c + a, v + c, c, b], north: [u + c, v + c, a, b], south: [u + 2 * c + a, v + c, a, b],
      up: [u + c + a, v + c, -a, -c], down: [u + c + 2 * a, v, -a, c],
    };
    if (cube.mirror ?? mirrored) {
      [sides.east, sides.west] = [sides.west, sides.east];
      for (const side of Object.values(sides)) { side[0] += side[2]; side[2] *= -1; }
    }
  } else sides = Object.fromEntries(Object.entries(sides).map(([name, side]) => [name, [...side.uv, ...side.uv_size]]));
  const points = Object.entries(sides).flatMap(([name, [u, v, sizeU, sizeV]]) => {
    const uvs = [[u, v], [u + sizeU, v], [u + sizeU, v + sizeV], [u, v + sizeV]];
    return [0, 1, 2, 0, 2, 3].map(i => ({point: corners[name][i], uv: [uvs[i][0] / width, uvs[i][1] / height]}));
  });
  if (!cube.rotation) return points;
  const pivot = [-cube.pivot[0], cube.pivot[1], cube.pivot[2]], [rx, ry, rz] = cube.rotation;
  const turn = multiply(multiply(move(pivot), rotate([-rx, -ry, rz])), move(pivot.map(value => -value)));
  return points.map(({point, uv}) => ({point: apply(turn, point), uv}));
}

const VERTEX = 'attribute vec2 place, uv; varying vec2 at; void main() { at = uv; gl_Position = vec4(place, 0.0, 1.0); }';
const FRAGMENT = `precision mediump float; varying vec2 at; uniform sampler2D skin; uniform vec3 colour;
  void main() { if (texture2D(skin, at).a < 0.1) discard; gl_FragColor = vec4(colour, 1.0); }`;

function setUpDrawing(canvas, skin, colour) {
  const gl = canvas.getContext('webgl', {antialias: false});
  const program = gl.createProgram();
  for (const [kind, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(kind);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  for (const [name, offset] of [['place', 0], ['uv', 8]]) {
    const spot = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(spot);
    gl.vertexAttribPointer(spot, 2, gl.FLOAT, false, 16, offset);
  }
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, skin);
  for (const filter of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, filter, gl.NEAREST);
  for (const wrap of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, wrap, gl.CLAMP_TO_EDGE);
  gl.uniform3fv(gl.getUniformLocation(program, 'colour'), colour.map(value => value / 255));
  return points => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.DYNAMIC_DRAW);
    gl.drawArrays(gl.TRIANGLES, 0, points.length / 4);
  };
}

// getSpot says where it goes on the card, in the same pixels as the card's own size
export async function createSilhouette(canvas, {model, skin, animations, animation, hidden = []}, colour, getSpot) {
  const readJson = async path => (await getCobblemonFile(path)).json();
  const readPicture = async path => createImageBitmap(await (await getCobblemonFile(path)).blob(), {premultiplyAlpha: 'none'});
  const [modelFile, animationFile, picture] = await Promise.all([readJson(model), readJson(animations), readPicture(skin)]);
  const {description, bones} = modelFile['minecraft:geometry'][0];
  const chosen = animationFile.animations[animation];
  const parts = new Map(bones.filter(bone => !hidden.includes(bone.name)).map(bone => [bone.name, {
    parent: bone.parent, pivot: [-(bone.pivot?.[0] ?? 0), bone.pivot?.[1] ?? 0, bone.pivot?.[2] ?? 0], rotation: bone.rotation ?? [0, 0, 0],
    points: (bone.cubes ?? []).flatMap(cube => readCube(cube, description.texture_width, description.texture_height, bone.mirror)),
    channels: Object.fromEntries(Object.entries(chosen.bones?.[bone.name] ?? {})
        .filter(([name]) => ['rotation', 'position', 'scale'].includes(name)).map(([name, channel]) => [name, readChannel(channel)])),
  }]));
  // The lobby in game turns every boss by 35 degrees
  const view = multiply(stretch([-1, 1, 1]), rotate([0, -35, 0]));

  const pose = time => {
    const places = new Map();
    const getPlace = name => {
      if (!places.has(name)) {
        const {parent, pivot, rotation, channels} = parts.get(name);
        const turn = channels.rotation?.(time) ?? [0, 0, 0], shift = channels.position?.(time) ?? [0, 0, 0];
        const [rx, ry, rz] = rotation.map((value, i) => value + turn[i]);
        let place = multiply(move([pivot[0] - shift[0], pivot[1] + shift[1], pivot[2] + shift[2]]), rotate([-rx, -ry, rz]));
        if (channels.scale) place = multiply(place, stretch(channels.scale(time)));
        place = multiply(place, move(pivot.map(value => -value)));
        places.set(name, multiply(parts.has(parent) ? getPlace(parent) : view, place));
      }
      return places.get(name);
    };
    return [...parts].flatMap(([name, {points}]) => points.map(({point, uv}) => ({place: apply(getPlace(name), point), uv})));
  };

  const first = pose(0).map(({place}) => place);
  const getEdge = (axis, pick) => first.reduce((edge, place) => pick(edge, place[axis]), first[0][axis]);
  const left = getEdge(0, Math.min), right = getEdge(0, Math.max), bottom = getEdge(1, Math.min), top = getEdge(1, Math.max);
  const draw = setUpDrawing(canvas, picture, colour);
  // The ones that are only formulas never end, and starting them over would make them jump
  const hasFrames = Object.values(chosen.bones ?? {}).some(bone =>
    Object.values(bone).some(channel => typeof channel === 'object' && !Array.isArray(channel)));
  const length = hasFrames ? chosen.animation_length : 0;
  return time => {
    const {centre, feet, width, height, cardWidth, cardHeight} = getSpot();
    const scale = Math.min(width / (right - left), height / (top - bottom));
    draw(pose(length ? time % length : time).flatMap(({place: [x, y], uv}) => [
      (centre + (x - (left + right) / 2) * scale) / cardWidth * 2 - 1, 1 - (feet - (y - bottom) * scale) / cardHeight * 2, ...uv]));
  };
}
