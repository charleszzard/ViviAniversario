# Experiência de aniversário

## Rodar
    npm install
    npm run dev

## Personalizar
- Nome: src/data/config.ts
- Fotos: coloque os arquivos em public/photos e edite src/data/photos.ts
- Homenagens: public/photos (fotos de quem enviou) + src/data/messages.ts
- Shrek: GIFs em public/gifs (se faltarem, aparece um emoji no lugar) + src/data/shrek.ts
- Declaração: src/data/declaracao.ts (parágrafos separados por linha em branco)

## Observações
- Nenhuma música toca automaticamente.
- Animações respeitam prefers-reduced-motion (MotionConfig reducedMotion="user").
- Imagens e GIFs têm fallback caso não carreguem.
