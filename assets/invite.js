// The code comes after "#", so browsers never send it to whoever hosts this page.
const API = 'https://dmrevnnpuwncishovauu.supabase.co/rest/v1/rpc/preview_invitation';
// Made to be public: signed out, it can only read this summary.
const KEY = 'sb_publishable_RBJ7CcG2GFn1HTv1Omf7HA_1jPrRw9P';

const main = document.getElementById('invite');
const show = (id) => main.replaceChildren(document.getElementById(id).content.cloneNode(true));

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
    main.querySelector('[data-name]').textContent = invitation.name;
    main.querySelector('[data-people]').textContent =
      invitation.peopleCount === 1 ? '1 pessoa' : `${invitation.peopleCount} pessoas`;
    main.querySelector('[data-open]').href = `ameias://join/${code}`;
  } catch {
    show('failed');
    main.querySelector('[data-retry]').addEventListener('click', load);
  }
}

addEventListener('hashchange', load);
load();
