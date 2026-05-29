import { Request, Response } from 'express';
import { openApiDocument } from '../docs/openapi';
import { renderApiDocs } from '../views/documentacao-api.view';
import { renderPainelSupabase } from '../views/painel-supabase.view';

export function renderSupabasePanel(_req: Request, res: Response): Response {
  return res
    .status(200)
    .type('html')
    .send(renderPainelSupabase());
}

export function renderDocumentation(_req: Request, res: Response): Response {
  return res
    .status(200)
    .type('html')
    .send(renderApiDocs());
}

export function getOpenApiDocument(_req: Request, res: Response): Response {
  return res
    .status(200)
    .json(openApiDocument);
}
