/**
 * Lightweight correction state controller (Section 12).
 *
 * Intentionally avoids full CAD complexity while giving users fast, safe local corrections:
 *  - Select & rename rooms, change floor materials
 *  - Select, move, resize, rotate, and delete furniture
 *  - Calibrate overall plan scale from a known wall length
 *  - Switch 3D isometric vs top view, visual theme, and low-quality mode
 *  - Multi-step Undo / Redo stack
 *  - Live validation & auto-repair
 */

import { applyOperations } from '../model/operations.js';
import { repairFloorPlan } from '../model/repair.js';
import { validateFloorPlan } from '../model/validation.js';

const MAX_HISTORY = 50;

export class CorrectionController {
  constructor(initialPlan, { onChange = () => {} } = {}) {
    this.plan = structuredClone(initialPlan);
    this.undoStack = [];
    this.redoStack = [];
    this.selected = null; // { kind: 'room'|'furniture', id }
    this.onChange = onChange;
    this.validation = validateFloorPlan(this.plan);
  }

  get canUndo() { return this.undoStack.length > 0; }
  get canRedo() { return this.redoStack.length > 0; }

  setPlan(nextPlan, { resetHistory = true } = {}) {
    this.plan = structuredClone(nextPlan);
    if (resetHistory) {
      this.undoStack = [];
      this.redoStack = [];
    }
    this.selected = null;
    this.validation = validateFloorPlan(this.plan);
    this._emit('load');
  }

  select(target) {
    this.selected = target ? { kind: target.kind, id: target.id } : null;
    this._emit('select');
  }

  dispatch(operations) {
    const list = Array.isArray(operations) ? operations : [operations];
    const res = applyOperations(this.plan, list, { strictValidation: false });
    if (!res.ok) return res;
    this.undoStack.push(structuredClone(this.plan));
    if (this.undoStack.length > MAX_HISTORY) this.undoStack.shift();
    this.redoStack = [];
    this.plan = res.plan;
    this.validation = res.validation;
    this._emit('mutate');
    return res;
  }

  renameRoom(roomId, name) {
    return this.dispatch({ op: 'update_room', roomId, name });
  }

  setRoomMaterial(roomId, material) {
    return this.dispatch({ op: 'set_floor_material', roomId, material });
  }

  setAllFloorMaterial(material) {
    return this.dispatch({ op: 'set_floor_material', material });
  }

  moveFurniture(furnitureId, position) {
    return this.dispatch({ op: 'move_furniture', furnitureId, position });
  }

  resizeFurniture(furnitureId, dimensions) {
    return this.dispatch({ op: 'resize_furniture', furnitureId, dimensions });
  }

  rotateFurniture(furnitureId, { rotation, delta }) {
    return this.dispatch({ op: 'rotate_furniture', furnitureId, ...(rotation != null ? { rotation } : { delta }) });
  }

  deleteSelected() {
    if (!this.selected) return { ok: false, error: { code: 'NO_SELECTION', message: 'Nothing selected.' } };
    const id = this.selected.id;
    const res = this.dispatch({ op: 'remove_object', objectId: id });
    if (res.ok) this.selected = null;
    return res;
  }

  calibrateScale({ wallId, realLengthMeters, factor }) {
    return this.dispatch({ op: 'calibrate_scale', wallId, realLengthMeters, factor });
  }

  repair() {
    const prev = structuredClone(this.plan);
    const out = repairFloorPlan(this.plan);
    if (out.repairCount > 0) {
      this.undoStack.push(prev);
      if (this.undoStack.length > MAX_HISTORY) this.undoStack.shift();
      this.redoStack = [];
      this.plan = out.plan;
      this.validation = out.validation;
      this._emit('mutate');
    }
    return out;
  }

  undo() {
    if (!this.undoStack.length) return false;
    this.redoStack.push(structuredClone(this.plan));
    this.plan = this.undoStack.pop();
    this.validation = validateFloorPlan(this.plan);
    this._emit('undo');
    return true;
  }

  redo() {
    if (!this.redoStack.length) return false;
    this.undoStack.push(structuredClone(this.plan));
    this.plan = this.redoStack.pop();
    this.validation = validateFloorPlan(this.plan);
    this._emit('redo');
    return true;
  }

  findSelectedObject() {
    if (!this.selected) return null;
    for (const floor of this.plan.floors || []) {
      if (this.selected.kind === 'room') {
        const room = (floor.rooms || []).find((r) => r.id === this.selected.id);
        if (room) return { kind: 'room', floorId: floor.id, object: room };
      } else if (this.selected.kind === 'furniture') {
        const item = (floor.furniture || []).find((f) => f.id === this.selected.id);
        if (item) return { kind: 'furniture', floorId: floor.id, object: item };
      }
    }
    return null;
  }

  _emit(reason) {
    this.onChange({
      reason,
      plan: this.plan,
      selected: this.selected,
      validation: this.validation,
      canUndo: this.canUndo,
      canRedo: this.canRedo,
    });
  }
}
