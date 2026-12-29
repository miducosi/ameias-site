// The code comes after "#", so browsers never send it to whoever hosts this page.
const API = 'https://dmrevnnpuwncishovauu.supabase.co/rest/v1/rpc/preview_invitation';
// Made to be public: signed out, it can only read this summary.
const KEY = 'sb_publishable_RBJ7CcG2GFn1HTv1Omf7HA_1jPrRw9P';

// What the script itself writes. Portuguese is what the page already says.
const TEXTS = {
  pt: { house: 'Casa', people: ['pessoa', 'pessoas'] },
  en: { title: 'Invitation', footer: ['Privacy', 'Terms', 'Delete account', 'Support'], house: 'House', people: ['person', 'people'] },
  es: { title: 'Invitación', footer: ['Privacidad', 'Términos', 'Eliminar cuenta', 'Ayuda'], house: 'Casa', people: ['persona', 'personas'] },
  fr: { title: 'Invitation', footer: ['Confidentialité', 'Conditions', 'Supprimer le compte', 'Aide'], house: 'Maison', people: ['personne', 'personnes'] },
  it: { title: 'Invito', footer: ['Privacy', 'Termini', 'Elimina account', 'Assistenza'], house: 'Casa', people: ['persona', 'persone'] },
  de: { title: 'Einladung', footer: ['Datenschutz', 'Bedingungen', 'Konto löschen', 'Hilfe'], house: 'Haushalt', people: ['Person', 'Personen'] },
};
// In the order of the footer.
const PAGES = ['privacy', 'terms', 'delete-account', 'support'];

// The same rule as the app: the first language we know, or English.
const language = navigator.languages.map((tag) => tag.slice(0, 2)).find((l) => Object.hasOwn(TEXTS, l)) ?? 'en';
const texts = TEXTS[language];
if (language !== 'pt') {
  document.documentElement.lang = language;
  document.title = `${texts.title} | Ameias`;
  document.querySelector('.brand').href = `/${language}/`;
  document.querySelectorAll('footer a').forEach((link, i) => {
    link.href = `/${language}/${PAGES[i]}/`;
    link.textContent = texts.footer[i];
  });
}

const main = document.getElementById('invite');
const show = (id) => main.replaceChildren(document.getElementById(language === 'pt' ? id : `${id}-${language}`).content.cloneNode(true));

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
      invitation.kind === 'house' ? texts.house : invitation.name;
    main.querySelector('[data-people]').textContent =
      `${invitation.peopleCount} ${texts.people[invitation.peopleCount === 1 ? 0 : 1]}`;
    main.querySelector('[data-open]').href = `ameias://join/${code}`;
  } catch {
    show('failed');
    main.querySelector('[data-retry]').addEventListener('click', load);
  }
}

addEventListener('hashchange', load);
load();
