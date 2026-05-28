# Backend GeoRisco

O backend esta organizado em camadas. A requisicao entra em `routes`, passa por `controllers`, segue para `services`, acessa `repositories` quando precisa de banco e volta para o cliente em JSON.

A ordem dos endpoints principais fica em `routes/familia.routes.ts`, priorizada pelos RFs do artefato.
