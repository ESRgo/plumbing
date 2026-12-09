import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createVaultMaterials } from './vault-materials.js';

const notes = [
  {
    id: "home",
    title: "Plumbing vault",
    description: "Find the study maps, sizing references, and field labs.",
    path: "00_HOME/Home.md",
    color: '#c5a5ff',
    position: [0, 0.35, 0],
  },
  {
    id: "supply",
    title: "Potable water supply",
    description: "Study fixture-unit demand, pressure loss, and water hammer.",
    path: "02_MOCS/Potable Water Supply & Distribution MOC.md",
    color: '#83c9ff',
    position: [-2.8, 1.55, -0.45],
  },
  {
    id: "dwv",
    title: "Drainage, waste, and venting",
    description: "Explore drainage slope, fixture units, trap seals, and venting.",
    path: "02_MOCS/DWV Systems - Drain, Waste & Vent MOC.md",
    color: '#72dbc7',
    position: [-2.4, -1.25, 1.35],
  },
  {
    id: "materials",
    title: "Piping materials and joining",
    description: "Compare piping materials, joining methods, and valves.",
    path: "02_MOCS/Piping Materials, Joining & Valves MOC.md",
    color: '#ffc183',
    position: [2.55, 1.35, 0.6],
  },
  {
    id: "heating",
    title: "Water heating and backflow",
    description: "Review thermal expansion, relief valves, and backflow prevention.",
    path: "02_MOCS/Water Heating, Backflow & Code Compliance MOC.md",
    color: '#ff9dbf',
    position: [1.1, 0.25, -2.45],
  },
  {
    id: "curriculum",
    title: "Four-week curriculum",
    description: "Follow the study sequence and practice with field exercises.",
    path: "02_MOCS/Learning Queue MOC.md",
    color: '#e5db83',
    position: [2.2, -1.55, 1.35],
  },
];

const links = [
  ['home', 'supply'],
  ['home', 'dwv'],
  ['supply', 'dwv'],
  ['home', 'materials'],
  ['supply', 'materials'],
  ['dwv', 'materials'],
  ['home', 'heating'],
  ['supply', 'heating'],
  ['home', 'curriculum'],
  ['supply', 'curriculum'],
  ['dwv', 'curriculum'],
  ['materials', 'curriculum'],
  ['heating', 'curriculum'],
];

const byId = new Map(notes.map((note) => [note.id, note]));
const viewport = document.querySelector('#graph-viewport');
const noteList = document.querySelector('#note-list');
const noteTitle = document.querySelector('#note-title');
const noteDescription = document.querySelector('#note-description');
const sourceLink = document.querySelector('#note-source');
const relatedList = document.querySelector('#related-notes');
const resetView = document.querySelector('#reset-view');
const graphStatus = document.querySelector('#graph-status');

const noteButtons = new Map();
let showSelection = () => {};

function makeNoteItem(note, activate) {
  const item = document.createElement('li');
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = note.title;
  button.style.setProperty('--note-color', note.color);
  button.addEventListener('click', activate);
  item.append(button);
  return item;
}

function selectNote(id) {
  const note = byId.get(id);
  noteTitle.textContent = note.title;
  noteDescription.textContent = note.description;
  sourceLink.href = `https://github.com/ESRgo/plumbing/blob/main/${note.path.split('/').map(encodeURIComponent).join('/')}`;
  for (const [buttonId, button] of noteButtons) {
    button.setAttribute('aria-pressed', String(buttonId === id));
  }

  const neighbors = links
    .filter(([a, b]) => a === id || b === id)
    .map(([a, b]) => byId.get(a === id ? b : a));
  relatedList.replaceChildren(...neighbors.map((neighbor) => makeNoteItem(neighbor, () => {
    selectNote(neighbor.id);
    noteButtons.get(neighbor.id).focus({ preventScroll: true });
  })));
  showSelection(id);
}

for (const note of notes) {
  const item = makeNoteItem(note, () => selectNote(note.id));
  noteButtons.set(note.id, item.firstElementChild);
  noteList.append(item);
}

selectNote('home');

function reportStatus(message) {
  if (graphStatus) graphStatus.textContent = message;
}

function startGraph() {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  } catch {
    resetView.disabled = true;
    reportStatus('3D is unavailable on this device. You can explore the notes using the list.');
    return;
  }

  const materials = createVaultMaterials();
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80);
  const initialPosition = new THREE.Vector3(1.6, 1.7, 11);
  camera.position.copy(initialPosition);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  viewport.append(canvas);

  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  controls.minDistance = 4;
  controls.maxDistance = 18;
  controls.update();

  scene.add(new THREE.HemisphereLight(0xe8e5ff, 0x483273, 2.2));
  const key = new THREE.DirectionalLight(0xfff1ec, 2.3);
  key.position.set(-3, 5, 5);
  scene.add(key);

  const nodes = new Map();
  const inactiveMaterials = new Map();
  const noteShape = new THREE.IcosahedronGeometry(0.32, 0);
  const hubShape = new THREE.IcosahedronGeometry(0.51, 1);
  for (const note of notes) {
    const material = materials.node.clone();
    material.color.set(note.color);
    material.emissive.set(note.color);
    inactiveMaterials.set(note.id, material);
    const node = new THREE.Mesh(note.id === 'home' ? hubShape : noteShape, material);
    node.position.set(...note.position);
    node.userData.noteId = note.id;
    scene.add(node);
    nodes.set(note.id, node);
  }

  const edges = links.map(([a, b]) => {
    const geometry = new THREE.BufferGeometry().setFromPoints([
      nodes.get(a).position, nodes.get(b).position,
    ]);
    const material = materials.edge.clone();
    const line = new THREE.Line(geometry, material);
    scene.add(line);
    return { a, b, line };
  });

  const halo = new THREE.Mesh(new THREE.RingGeometry(0.48, 0.5, 64), materials.halo);
  scene.add(halo);

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const pickTargets = [...nodes.values()];
  let start = null;
  let contextLost = false;

  function render() {
    if (contextLost) return;
    halo.quaternion.copy(camera.quaternion);
    renderer.render(scene, camera);
  }

  function resize() {
    const width = viewport.clientWidth;
    const height = viewport.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    const verticalFov = THREE.MathUtils.degToRad(42);
    camera.fov = THREE.MathUtils.radToDeg(
      2 * Math.atan(Math.tan(verticalFov / 2) / Math.min(camera.aspect, 1)),
    );
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    render();
  }

  function pick(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1,
    );
    raycaster.setFromCamera(pointer, camera);
    return raycaster.intersectObjects(pickTargets, false)[0]?.object.userData.noteId;
  }

  canvas.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) {
      start = null;
      return;
    }
    start = { x: event.clientX, y: event.clientY, id: event.pointerId };
  });
  canvas.addEventListener('pointerup', (event) => {
    if (start?.id !== event.pointerId) return;
    const distance = Math.hypot(event.clientX - start.x, event.clientY - start.y);
    start = null;
    if (distance > 5) return;
    const selected = pick(event);
    if (selected) selectNote(selected);
  });
  canvas.addEventListener('pointercancel', () => { start = null; });
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    contextLost = true;
    resetView.disabled = true;
    reportStatus('The 3D view paused. You can explore the notes using the list.');
  });
  canvas.addEventListener('webglcontextrestored', () => {
    contextLost = false;
    resetView.disabled = false;
    reportStatus('');
    render();
  });

  resetView.addEventListener('click', () => {
    controls.reset();
    render();
  });
  controls.addEventListener('change', render);
  new ResizeObserver(resize).observe(viewport);

  showSelection = (id) => {
    const selected = nodes.get(id);
    halo.position.copy(selected.position);
    const color = byId.get(id).color;
    halo.material.color.set(color);
    materials.selected.color.set(color);
    materials.selected.emissive.set(color);
    halo.scale.setScalar(id === 'home' ? 1.4 : 1);
    for (const [nodeId, node] of nodes) {
      node.material = nodeId === id ? materials.selected : inactiveMaterials.get(nodeId);
    }
    for (const { a, b, line } of edges) {
      const highlighted = a === id || b === id;
      line.material.opacity = highlighted ? 0.82 : materials.edge.opacity;
      line.material.color.set(highlighted ? color : materials.edge.color);
    }
    render();
  };

  reportStatus('');
  resize();
  showSelection('home');
}

startGraph();
