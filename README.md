# Opus AI 5.6
Chat próprio que usa modelos de terceiros (não é o Claude).

    index.html   -> site (GitHub Pages)
    worker.js    -> backend (Cloudflare Workers)
    README.md

## 1. GitHub (no Chrome do Android)
1. github.com > + > New repository > nome `opus-ai` > Public > Create.
2. Toque em "uploading an existing file", escolha os 3 arquivos > Commit changes.
3. Settings > Pages > Deploy from a branch > main / (root) > Save.
4. O site fica em https://SEUUSUARIO.github.io/opus-ai/

## 2. Chaves (basta uma para começar)
- Gemini: aistudio.google.com > Get API key
- Groq: console.groq.com > API Keys
- OpenRouter: openrouter.ai > Keys

## 3. Backend
1. dash.cloudflare.com > Workers & Pages > Create > Worker "Hello World" > Deploy.
2. Edit code > apague tudo > cole o worker.js > Deploy.
3. Settings > Variables and Secrets > adicione como Secret:
   - APP_PASSWORD: uma senha longa criada por você
   - ALLOWED_ORIGIN: https://SEUUSUARIO.github.io  (sem barra no final)
   - GEMINI_API_KEY, GROQ_API_KEY, OPENROUTER_API_KEY (as que tiver)

## 4. Usar
Abra o site > ☰ > Configurações > cole a URL do Worker e a senha.

## Limites
- As cotas grátis são limitadas e mudam. Erro 429 = troque de modelo ou espere.
- No plano grátis do Gemini, o Google pode usar suas mensagens. Não envie dados sensíveis.
- Imagens: só nos modelos Gemini, e não ficam salvas no histórico.
- Conversas ficam apenas no navegador deste aparelho.
- Nunca coloque chaves de API no GitHub.
