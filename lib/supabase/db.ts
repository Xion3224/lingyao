import { createClient } from "./client";

/** 卜卦记录类型 */
export interface DivinationRecord {
  id: string;
  user_id: string;
  method: "coin" | "number" | "time" | "manual";
  question?: string;
  hexagram_id: number;
  changed_hexagram_id?: number;
  changing_lines: number[];
  ai_interpretation?: Record<string, unknown>;
  created_at: string;
}

/** 插入卜卦记录 */
export async function insertDivinationRecord(
  record: Omit<DivinationRecord, "id" | "created_at">
): Promise<string | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("divination_records")
    .insert(record)
    .select("id")
    .single();

  if (error) {
    console.error("Failed to insert record:", error);
    return null;
  }
  return data.id;
}

/** 获取用户卜卦历史 */
export async function getUserDivinationHistory(
  userId: string,
  options?: { method?: string; limit?: number; offset?: number }
): Promise<DivinationRecord[]> {
  const supabase = createClient();
  let query = supabase
    .from("divination_records")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (options?.method) {
    query = query.eq("method", options.method);
  }
  if (options?.limit) {
    query = query.range(
      options.offset || 0,
      (options.offset || 0) + options.limit - 1
    );
  }

  const { data, error } = await query;
  if (error) {
    console.error("Failed to fetch history:", error);
    return [];
  }
  return data as DivinationRecord[];
}

/** 删除卜卦记录 */
export async function deleteDivinationRecord(
  recordId: string
): Promise<boolean> {
  const supabase = createClient();
  const { error } = await supabase
    .from("divination_records")
    .delete()
    .eq("id", recordId);

  if (error) {
    console.error("Failed to delete record:", error);
    return false;
  }
  return true;
}
