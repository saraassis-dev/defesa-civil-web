import { Request, Response } from 'express';
import { openApiDocument } from '../docs/openapi';
import { renderApiDocs } from '../views/documentacao-api.view';
import { renderGeolocationTest } from '../views/teste-geolocalizacao.view';
import { renderPainelSupabase } from '../views/painel-supabase.view';


// Mantido para uso técnico futuro, mas hoje não está ligado a nenhuma rota.

export function renderSupabasePanel(_req: Request, res: Response): Response {
  return res
    .status(200)
    .type('html')
    .send(renderPainelSupabase());
}


// Entrega a página HTML que carrega o Swagger UI no navegador.

export function renderDocumentation(_req: Request, res: Response): Response {
  return res
    .status(200)
    .type('html')
    .send(renderApiDocs());
}

// Entrega a tela manual de teste da API de geolocalizacao do navegador.
export function renderGeolocationTestPage(_req: Request, res: Response): Response {
  return res
    .status(200)
    .type('html')
    .send(renderGeolocationTest());
}

// Entrega o JSON OpenAPI consumido pelo Swagger UI em /docs.
export function getOpenApiDocument(_req: Request, res: Response): Response {
  return res
    .status(200)
    .json(openApiDocument);
}
