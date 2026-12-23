/**
 * Optional Home Assistant read-only registry client for the standalone MCP Server.
 *
 * Privacy & Security (Section 13):
 *  - NEVER contacts any external service unless the user explicitly sets HA_URL and HA_TOKEN.
 *  - Only reads Floor, Area, and Entity registries to assist room/device matching.
 *  - NEVER executes arbitrary Home Assistant service calls.
 *  - Also supports local JSON fixture (`HA_MOCK_REGISTRY_FILE`) for offline development & testing.
 */

import { existsSync, readFileSync } from 'node:fs';

export class HomeAssistantClient {
  constructor({ url = process.env.HA_URL, token = process.env.HA_TOKEN, mockFile = process.env.HA_MOCK_REGISTRY_FILE } = {}) {
    this.url = url ? url.replace(/\/+$/, '') : null;
    this.token = token || null;
    this.mockFile = mockFile || null;
  }

  get configured() {
    return Boolean((this.url && this.token) || (this.mockFile && existsSync(this.mockFile)));
  }

  async _readMock() {
    if (!this.mockFile || !existsSync(this.mockFile)) return null;
    return JSON.parse(readFileSync(this.mockFile, 'utf8'));
  }

  async _haTemplate(template) {
    if (!this.url || !this.token) {
      throw new Error('Home Assistant connection not configured. Set HA_URL and HA_TOKEN, or connect through Home Assistant\'s built-in MCP Server + House Control integration.');
    }
    const res = await fetch(`${this.url}/api/template`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ template }),
    });
    if (!res.ok) throw new Error(`Home Assistant API error: HTTP ${res.status}`);
    const text = await res.text();
    return JSON.parse(text);
  }

  async listFloors() {
    const mock = await this._readMock();
    if (mock) return mock.floors || [];
    if (!this.configured) return [];
    const tpl = `[{% for f in floors() %}{"floor_id":{{ f|to_json }},"name":{{ floor_name(f)|to_json }}}{% if not loop.last %},{% endif %}{% endfor %}]`;
    return this._haTemplate(tpl);
  }

  async listAreas() {
    const mock = await this._readMock();
    if (mock) return mock.areas || [];
    if (!this.configured) return [];
    const tpl = `[{% for a in areas() %}{"area_id":{{ a|to_json }},"name":{{ area_name(a)|to_json }},"floor_id":{{ floor_id(a)|to_json }}}{% if not loop.last %},{% endif %}{% endfor %}]`;
    return this._haTemplate(tpl);
  }

  async listEntities({ domain = null, areaId = null } = {}) {
    const mock = await this._readMock();
    let entities = [];
    if (mock) {
      entities = mock.entities || [];
    } else if (this.configured) {
      const res = await fetch(`${this.url}/api/states`, {
        headers: { Authorization: `Bearer ${this.token}` },
      });
      if (!res.ok) throw new Error(`Home Assistant API error: HTTP ${res.status}`);
      const states = await res.json();
      entities = states.map((s) => ({
        entity_id: s.entity_id,
        domain: s.entity_id.split('.')[0],
        name: s.attributes?.friendly_name || s.entity_id,
        state: s.state,
        area_id: null,
      }));
    }
    return entities.filter((e) => {
      const d = e.domain || String(e.entity_id || '').split('.')[0];
      if (domain && d !== domain) return false;
      if (areaId && e.area_id !== areaId) return false;
      return true;
    });
  }
}
