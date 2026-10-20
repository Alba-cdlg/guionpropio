CREATE TABLE public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  nombre text NOT NULL,
  email text NOT NULL,
  tipo_evento text,
  tematica text,
  fecha_aproximada text,
  lugar text,
  personas text,
  que_necesitas text,
  idea text,
  acepta_privacidad boolean NOT NULL DEFAULT false
);
GRANT ALL ON public.contact_submissions TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;