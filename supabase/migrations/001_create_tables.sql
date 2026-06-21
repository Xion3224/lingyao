-- 卜卦记录表
CREATE TABLE IF NOT EXISTS divination_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  method VARCHAR(20) NOT NULL CHECK (method IN ('coin', 'number', 'time', 'manual')),
  question TEXT,
  hexagram_id INTEGER NOT NULL,
  changed_hexagram_id INTEGER,
  changing_lines INTEGER[] DEFAULT '{}',
  ai_interpretation JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 索引
CREATE INDEX idx_divination_records_user_id ON divination_records(user_id);
CREATE INDEX idx_divination_records_created_at ON divination_records(created_at DESC);
CREATE INDEX idx_divination_records_method ON divination_records(method);

-- RLS 策略：用户只能查看自己的记录
ALTER TABLE divination_records ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own records"
  ON divination_records FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own records"
  ON divination_records FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own records"
  ON divination_records FOR DELETE
  USING (auth.uid() = user_id);
