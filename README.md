# ameias.online

Páginas públicas da app Ameias: HTML e CSS, sem compilação. Publicadas com GitHub Pages.

Ver no computador: `python3 -m http.server 8090` nesta pasta.

## Ao mudar

- Cada página existe em português e em inglês, espanhol, francês, italiano e alemão (`/en/`, `/es/`, `/fr/`, `/it/`, `/de/`, com os mesmos nomes de pastas). Muda sempre todas, com a mesma data. A do convite é uma só e segue a língua do telemóvel.
- Nos termos, a versão portuguesa é a que vale.
- Se mudar o que a app guarda ou apaga, muda também `privacidade` e `apagar-conta`, com a nova data.
- Quando a app tiver notificações ou análise de utilização, a política tem de o dizer antes.

## Convites

- `convite/` mostra o resumo de um convite. O código vai depois do `#`, para não chegar aos registos do alojamento.
- `.well-known/apple-app-site-association` liga o domínio à app no iPhone. Falta `assetlinks.json` para o Android: precisa da chave de assinatura final, nunca da de testes, que é pública.
