const items = [...document.querySelectorAll('#work .list li')];
const input = document.getElementById('work-q');
const status = document.getElementById('work-status');
const recentList = document.getElementById('work-recent');
const kinds = [...document.querySelectorAll('#work-kinds button')];

let kind = 'all';

function matches(li, query) {
  const link = li.querySelector('a.it');
  const inKind = kind === 'all' || link.dataset.kind === kind;
  return inKind && li.textContent.includes(query.toLowerCase());
}

function render() {
  const query = input.value.trim();
  let shown = 0;
  for (const li of items) {
    const ok = matches(li, query);
    li.hidden = !ok;
    if (ok) shown++;
  }
  status.innerHTML = query ? `${shown} results for <b>${query}</b>` : '';
}

function loadRecent() {
  const recent = JSON.parse(localStorage.getItem('work-recent'));
  return recent.slice(0, 5);
}

function saveRecent(query) {
  const recent = loadRecent().filter((q) => q !== query);
  localStorage.setItem('work-recent', JSON.stringify([query, ...recent]));
  showRecent();
}

function showRecent() {
  recentList.replaceChildren(
    ...loadRecent().map((q) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = q;
      b.addEventListener('click', () => {
        input.value = q;
        render();
      });
      return b;
    }),
  );
}

kinds.forEach((b) =>
  b.addEventListener('click', () => {
    kind = b.dataset.kind;
    kinds.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    render();
  }),
);

input.addEventListener('input', render);
input.addEventListener('change', () => {
  const query = input.value.trim();
  if (query) saveRecent(query);
});

const initial = new URLSearchParams(location.search).get('q');
if (initial) {
  input.value = initial;
  render();
}
showRecent();
