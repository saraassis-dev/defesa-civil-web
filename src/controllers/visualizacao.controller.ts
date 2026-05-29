import { Request, Response } from 'express';
import { renderPainelSupabase } from '../views/painel-supabase.view';

export function renderSupabasePanel(_req: Request, res: Response): Response {
  return res
    .status(200)
    .type('html')
    .send(renderPainelSupabase());
}
