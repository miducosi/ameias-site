// The code comes after "#", so browsers never send it to whoever hosts this page.
const API = 'https://dmrevnnpuwncishovauu.supabase.co/rest/v1/rpc/preview_invitation';
// Made to be public: signed out, it can only read this summary.
const KEY = 'sb_publishable_RBJ7CcG2GFn1HTv1Omf7HA_1jPrRw9P';

// The same rule as the app: the first language we know, or English.
const known = navigator.languages.map((tag) => tag.slice(0, 2)).find((l) => l === 'pt' || l === 'en');
const english = known !== 'pt';
if (english) {
  document.documentElement.lang = 'en';
  document.title = 'Invitation | Ameias';
  const names = { privacidade: ['privacy', 'Privacy'], termos: ['terms', 'Terms'], 'apagar-conta': ['delete-account', 'Delete account'], apoio: ['support', 'Support'] };
  document.querySelector('.brand').href = '/en/';
  for (const link of document.querySelectorAll('footer a')) {
    const [path, text] = names[link.pathname.replaceAll('/', '')];
    link.href = `/en/${path}/`;
    link.textContent = text;
  }
}

const main = document.getElementById('invite');
const show = (id) => main.replaceChildren(document.getElementById(english ? `${id}-en` : id).content.cloneNode(true));

async function load() {
  const code = location.hash.slice(1);
  if (!/^[0-9a-f]{32}$/.test(code)) return show('invalid');
  show('loading');
  try {
    const response = await fetch(API, {
      method: 'POST',
      headers: { apikey: KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_code: code }),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error(String(response.status));
    const invitation = await response.json();
    // Another code may have been opened meanwhile.
    if (location.hash.slice(1) !== code) return;
    if (!invitation) return show('invalid');
    show('valid');
    main.querySelector('[data-by]').textContent = invitation.invitedBy;
    main.querySelector('[data-name]').textContent =
      invitation.kind === 'house' && english ? 'House' : invitation.name;
    main.querySelector('[data-people]').textContent =
      english
        ? `${invitation.peopleCount} ${invitation.peopleCount === 1 ? 'person' : 'people'}`
        : `${invitation.peopleCount} ${invitation.peopleCount === 1 ? 'pessoa' : 'pessoas'}`;
    main.querySelector('[data-open]').href = `ameias://join/${code}`;
  } catch {
    show('failed');
    main.querySelector('[data-retry]').addEventListener('click', load);
  }
}

addEventListener('hashchange', load);
load();
