# ameias.online

Páginas públicas da app Ameias: HTML e CSS, sem compilação. Publicadas com GitHub Pages.

Ver no computador: `python3 -m http.server 8090` nesta pasta.

## Ao mudar

- Se mudar o que a app guarda ou apaga, muda também `privacidade` e `apagar-conta`, com a nova data.
- Quando a app tiver entrada com Apple e Google, notificações ou análise de utilização, a política tem de o dizer antes.

## Convites

- `convite/` mostra o resumo de um convite. O código vai depois do `#`, para não chegar aos registos do alojamento.
- `.well-known/apple-app-site-association` liga o domínio à app no iPhone. Falta `assetlinks.json` para o Android: precisa da chave de assinatura final, nunca da de testes, que é pública.
