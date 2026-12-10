CREATE TABLE public.saved_budgets (
  code text PRIMARY KEY,
  rate numeric(4,1) NOT NULL,
  items text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT saved_budgets_code_format CHECK (code ~ '^[A-Za-z0-9]{6,10}$'),
  CONSTRAINT saved_budgets_rate_range CHECK (rate >= 0.5 AND rate <= 15),
  CONSTRAINT saved_budgets_items_format CHECK (char_length(items) <= 2000 AND items ~ '^[a-z0-9_]+-[0-9]{1,9}(\.[a-z0-9_]+-[0-9]{1,9})*$'),
  CONSTRAINT saved_budgets_unique_budget UNIQUE (rate, items)
);

ALTER TABLE public.saved_budgets ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.saved_budgets FROM anon, authenticated;