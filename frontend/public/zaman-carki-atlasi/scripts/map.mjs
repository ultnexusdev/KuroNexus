import { anchors, mapSize, overviewWidth } from './catalog.mjs';

const limit = (value, min, max) => Math.min(max, Math.max(min, value));
const midpoint = (first, second) => ({ x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 });
const originalUrl = new URL('../assets/westlands-original.jpeg', import.meta.url).href;
const markerSpacing = 28;
const pinOffsets = [{ x: 0, y: 0 }];
for (let ring = 1; ring <= 4; ring += 1) {
  const count = ring * 6;
  for (let index = 0; index < count; index += 1) {
    const angle = index * 2 * Math.PI / count;
    pinOffsets.push({ x: Math.cos(angle) * ring * markerSpacing, y: Math.sin(angle) * ring * markerSpacing });
  }
}

export function spreadPins(points, width, height) {
  const placed = [];
  return points.map(point => {
    if (point.x < 0 || point.x > width || point.y < 0 || point.y > height) return null;
    const position = pinOffsets.map(offset => ({
      x: limit(point.x + offset.x, 18, width - 18),
      y: limit(point.y + offset.y, 18, height - 18),
    })).find(candidate => placed.every(marker => Math.hypot(candidate.x - marker.x, candidate.y - marker.y) >= markerSpacing - .1));
    if (position) placed.push(position);
    return position ?? null;
  });
}

export class AtlasMap {
  constructor({ viewport, image, markers, loading, zoomIn, zoomOut, onChoose, embedded, signal }) {
    Object.assign(this, { viewport, image, markers, loading, zoomIn, zoomOut, onChoose });
    this.center = { x: mapSize.width / 2, y: mapSize.height / 2 };
    this.zoom = 1;
    this.pointers = new Map();
    this.elements = [];

    const observer = new ResizeObserver(() => {
      this.draw();
      if (!this.detailReady && this.baseScale > this.overviewScale) this.loadOriginal();
    });
    observer.observe(viewport);
    signal?.addEventListener('abort', () => observer.disconnect(), { once: true });
    viewport.addEventListener('pointerdown', event => this.pointerDown(event));
    viewport.addEventListener('pointermove', event => this.pointerMove(event));
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      viewport.addEventListener(type, event => this.pointerEnd(event));
    }
    viewport.addEventListener('wheel', event => {
      if (!event.ctrlKey && (embedded || document.activeElement !== viewport)) return;
      event.preventDefault();
      this.zoomBy(Math.exp(-limit(event.deltaY, -150, 150) / 340), this.localPoint(event));
    }, { passive: false });
    viewport.addEventListener('keydown', event => {
      if (event.target === viewport) this.keydown(event);
    });
  }

  get width() { return this.viewport.clientWidth; }
  get height() { return this.viewport.clientHeight; }
  get baseScale() { return Math.min(this.width / mapSize.width, this.height / mapSize.height); }
  get scale() { return this.baseScale * this.zoom; }
  get pixelRatio() { return Math.max(1, window.devicePixelRatio || 1); }
  get overviewScale() { return overviewWidth / mapSize.width / this.pixelRatio; }
  get nativeZoom() { return Math.max(1, 1 / (this.baseScale * this.pixelRatio)); }
  get currentZoomLimit() { return this.detailReady ? this.nativeZoom : Math.max(1, this.overviewScale / this.baseScale); }

  loadOriginal() {
    if (this.detailReady || this.detailPromise) return;
    this.loading.textContent = 'Harita ayrıntıları yükleniyor…';
    this.loading.hidden = false;
    const image = new Image(mapSize.width, mapSize.height);
    image.alt = this.image.firstElementChild.alt;
    image.draggable = false;
    image.src = originalUrl;
    this.detailPromise = image.decode().then(() => {
      this.image.replaceChildren(image);
      this.detailReady = true;
      this.loading.hidden = true;
      const camera = this.pendingCamera;
      this.pendingCamera = null;
      if (camera) this.setCamera(camera);
      else this.draw();
    }).catch(() => {
      this.pendingCamera = null;
      this.loading.textContent = 'Harita ayrıntıları yüklenemedi. Yakınlaştırarak tekrar dene.';
      this.draw();
    }).finally(() => { this.detailPromise = null; });
  }

  setCamera({ center, zoom }) {
    if (!this.baseScale) return;
    const target = limit(zoom, 1, this.nativeZoom);
    if (target > this.currentZoomLimit + .001) {
      this.pendingCamera = { center, zoom: target };
      this.loadOriginal();
    } else {
      this.pendingCamera = null;
      this.center = center;
      this.zoom = target;
      if (!this.detailPromise) this.loading.hidden = true;
    }
    this.draw();
  }

  normalizeCenter() {
    const halfWidth = this.width / this.scale / 2;
    const halfHeight = this.height / this.scale / 2;
    this.center.x = halfWidth >= mapSize.width / 2
      ? mapSize.width / 2 : limit(this.center.x, halfWidth, mapSize.width - halfWidth);
    this.center.y = halfHeight >= mapSize.height / 2
      ? mapSize.height / 2 : limit(this.center.y, halfHeight, mapSize.height - halfHeight);
  }

  draw() {
    if (!this.baseScale) return;
    this.zoom = Math.min(this.zoom, this.currentZoomLimit);
    this.normalizeCenter();
    const x = this.width / 2 - this.center.x * this.scale;
    const y = this.height / 2 - this.center.y * this.scale;
    this.image.style.width = mapSize.width * this.scale + 'px';
    this.image.style.height = mapSize.height * this.scale + 'px';
    this.image.style.left = x + 'px';
    this.image.style.top = y + 'px';
    const actual = this.elements.map(({ anchor }) => ({ x: x + anchor.x * this.scale, y: y + anchor.y * this.scale }));
    const positions = spreadPins(actual, this.width, this.height);
    this.elements.forEach(({ button, trace }, index) => {
      const position = positions[index];
      button.hidden = !position;
      if (!position) return;
      const origin = actual[index];
      const distance = Math.hypot(origin.x - position.x, origin.y - position.y);
      button.style.left = position.x + 'px';
      button.style.top = position.y + 'px';
      button.classList.toggle('label-left', position.x > this.width - 185);
      trace.hidden = distance < 3;
      trace.style.width = distance + 'px';
      trace.style.transform = 'rotate(' + Math.atan2(origin.y - position.y, origin.x - position.x) + 'rad)';
    });
    const requested = this.pendingCamera?.zoom ?? this.zoom;
    this.zoomIn.disabled = requested >= this.nativeZoom - .001;
    this.zoomOut.disabled = requested <= 1.001;
  }

  zoomBy(factor, point = { x: this.width / 2, y: this.height / 2 }) {
    if (!this.baseScale) return;
    const camera = this.pendingCamera ?? this;
    const fromScale = this.baseScale * camera.zoom;
    const zoom = limit(camera.zoom * factor, 1, this.nativeZoom);
    const correction = 1 / fromScale - 1 / (this.baseScale * zoom);
    this.setCamera({
      zoom,
      center: {
        x: camera.center.x + (point.x - this.width / 2) * correction,
        y: camera.center.y + (point.y - this.height / 2) * correction,
      },
    });
  }

  reset() {
    this.setCamera({ center: { x: mapSize.width / 2, y: mapSize.height / 2 }, zoom: 1 });
  }

  focus(anchorId) {
    const anchor = anchors[anchorId];
    if (!anchor) return;
    this.setCamera({ center: { x: anchor.x, y: anchor.y }, zoom: anchor.zoom });
  }

  fit(ids) {
    const unique = [...new Set(ids)];
    if (!unique.length) return;
    if (unique.length === 1) {
      this.focus(unique[0]);
      return;
    }
    const points = unique.map(id => anchors[id]);
    const xs = points.map(point => point.x);
    const ys = points.map(point => point.y);
    const left = Math.min(...xs);
    const right = Math.max(...xs);
    const top = Math.min(...ys);
    const bottom = Math.max(...ys);
    const guard = mapSize.width * .035;
    const scale = Math.min(this.width * .64 / (right - left + guard), this.height * .66 / (bottom - top + guard));
    this.setCamera({
      center: { x: (left + right) / 2, y: (top + bottom) / 2 },
      zoom: Math.min(scale / this.baseScale, 7.2),
    });
  }

  setMarkers(pins, activeId, moved = new Set()) {
    this.elements = pins.map(pin => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'map-pin ' + pin.status;
      button.dataset.character = pin.id;
      if (moved.has(pin.id)) button.classList.add('moved');
      button.classList.toggle('active', pin.id === activeId);
      const locationLabel = pin.status === 'last' ? 'Son bilinen konum · ' + pin.placeName : pin.placeName;
      button.setAttribute('aria-label', pin.name + ' · ' + locationLabel);
      button.style.setProperty('--pin-color', pin.color);
      const trace = document.createElement('i');
      trace.className = 'pin-trace';
      const icon = document.createElement('span');
      icon.className = 'pin-indicator';
      icon.textContent = pin.name[0];
      const label = document.createElement('span');
      label.className = 'pin-label';
      label.append(document.createTextNode(pin.name));
      const place = document.createElement('small');
      place.textContent = locationLabel;
      label.append(place);
      button.append(trace, icon, label);
      button.addEventListener('click', () => this.onChoose(pin));
      return { button, anchor: anchors[pin.anchor], trace };
    });
    this.markers.replaceChildren(...this.elements.map(entry => entry.button));
    this.draw();
  }

  localPoint(event) {
    const bounds = this.viewport.getBoundingClientRect();
    return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
  }

  gesture() {
    const [first, second] = this.pointers.values();
    return second
      ? { point: midpoint(first, second), distance: Math.hypot(first.x - second.x, first.y - second.y) }
      : { point: first, distance: 0 };
  }

  pointerDown(event) {
    if (event.target.closest('button') || event.button !== 0 || this.pointers.size >= 2) return;
    this.viewport.focus({ preventScroll: true });
    this.pointers.set(event.pointerId, this.localPoint(event));
    this.viewport.setPointerCapture(event.pointerId);
    this.viewport.classList.add('grabbing');
  }

  pointerMove(event) {
    if (!this.pointers.has(event.pointerId) || !this.scale) return;
    const previous = this.gesture();
    this.pointers.set(event.pointerId, this.localPoint(event));
    const current = this.gesture();
    if (previous.distance > 0 && current.distance > 0) {
      this.zoomBy(current.distance / previous.distance, previous.point);
    } else {
      this.pendingCamera = null;
    }
    const center = this.pendingCamera?.center ?? this.center;
    const scale = this.pendingCamera ? this.baseScale * this.pendingCamera.zoom : this.scale;
    center.x -= (current.point.x - previous.point.x) / scale;
    center.y -= (current.point.y - previous.point.y) / scale;
    this.draw();
  }

  pointerEnd(event) {
    this.pointers.delete(event.pointerId);
    if (this.pointers.size === 0) this.viewport.classList.remove('grabbing');
  }

  keydown(event) {
    const step = 58 / this.scale;
    const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    if (moves[event.key]) {
      this.pendingCamera = null;
      this.center.x += moves[event.key][0];
      this.center.y += moves[event.key][1];
      this.draw();
    } else if (event.key === '+' || event.key === '=') {
      this.zoomBy(1.35);
    } else if (event.key === '-') {
      this.zoomBy(1 / 1.35);
    } else if (event.key === 'Home') {
      this.reset();
    } else {
      return;
    }
    event.preventDefault();
  }
}
