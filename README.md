# Radar Imóvel — frontend

Painel das imobiliárias (React + Vite + TypeScript). A API fica no repositório `api`.

## Rodar localmente

Com a API rodando em `http://localhost:5250`:

```powershell
npm install
npm run dev
```

O Vite repassa `/api/*` para a API, então o navegador vê um domínio só e o cookie de login funciona sem CORS. Em produção, o proxy reverso faz o mesmo papel.
