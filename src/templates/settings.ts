import { escapeHtml } from "../utils/format";
import type { UserSettings } from "../db/settings";

interface SettingsParams extends UserSettings {
  username: string;
}

const sanitizeForPrefix = (s: string): string =>
  s.toLowerCase().replace(/[^a-z0-9]/g, "_").replace(/^_+|_+$/g, "");

export const settingsPanel = (p: SettingsParams): string => {
  const safePrefix = sanitizeForPrefix(p.username);
  return `
<form hx-post="/auth/settings" hx-target="#settingsPanel" hx-swap="innerHTML">
  <div class="form-row" style="align-items:center;gap:0.5rem;margin-bottom:0.75rem;">
    <label style="display:flex;align-items:center;gap:0.5rem;color:#94a3b8;font-size:0.85rem;cursor:pointer;">
      <input type="checkbox" name="use_username_prefix"${p.use_username_prefix ? " checked" : ""}>
      Prefix aliases with <code style="background:#1e293b;padding:0.1rem 0.35rem;border-radius:4px;">${escapeHtml(safePrefix)}_</code>
    </label>
  </div>
  <div class="form-row" style="align-items:center;gap:0.5rem;margin-bottom:0.75rem;">
    <label style="color:#94a3b8;font-size:0.85rem;white-space:nowrap;">Alias format</label>
    <select name="alias_format" style="background:#1e293b;color:#e2e8f0;border:1px solid #334155;border-radius:6px;padding:0.4rem 0.6rem;font-size:0.85rem;">
      <option value="random"${p.alias_format === "random" ? " selected" : ""}>Random (hex)</option>
      <option value="words"${p.alias_format === "words" ? " selected" : ""}>4 random words</option>
    </select>
  </div>
  <button class="btn btn-primary" type="submit">Save</button>
</form>`;
};
