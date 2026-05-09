import { pool } from "./connection";
import type { RowDataPacket } from "mysql2";

export type AliasFormat = "random" | "words";

export interface UserSettings {
  use_username_prefix: boolean;
  alias_format: AliasFormat;
}

const DEFAULT_SETTINGS: UserSettings = {
  use_username_prefix: false,
  alias_format: "random",
};

export const getSettings = async (userId: string): Promise<UserSettings> => {
  const [rows] = await pool.execute<RowDataPacket[]>(
    "SELECT use_username_prefix, alias_format FROM incowgnito_settings WHERE user_id = ?",
    [userId]
  );

  if (rows.length === 0) return { ...DEFAULT_SETTINGS };

  return {
    use_username_prefix: Boolean(rows[0].use_username_prefix),
    alias_format: rows[0].alias_format as AliasFormat,
  };
};

export const upsertSettings = async (
  userId: string,
  settings: UserSettings
): Promise<void> => {
  await pool.execute(
    `INSERT INTO incowgnito_settings (user_id, use_username_prefix, alias_format)
     VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE
       use_username_prefix = VALUES(use_username_prefix),
       alias_format = VALUES(alias_format)`,
    [userId, settings.use_username_prefix ? 1 : 0, settings.alias_format]
  );
};
