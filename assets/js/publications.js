const q = (s) => document.querySelector(s);
const qa = (s, root = document) => [...root.querySelectorAll(s)];

const TYPE_LABELS = {
  article: 'Journal articles',
  inproceedings: 'Conference papers',
  inbook: 'Book chapters',
  book: 'Books',
  phdthesis: 'Ph.D. dissertations',
  mastersthesis: 'Theses',
  preprint: 'Preprints',
  techreport: 'Technical reports',
  magazine: 'Magazine articles',
};

// Lower-case and strip accents, so "skłodowska" or "spinellis" match however typed
const normalize = (text) =>
  String(text || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ł/g, 'l')
    .toLowerCase();

function prepare() {
  const pubs = qa('.pub');

  pubs.forEach((pub) => {
    const text = qa('.pub-venue, .pub-title, .pub-authors, .pub-venue-full, .pub-awards', pub)
      .map((el) => el.textContent)
      .join(' ');
    pub.dataset.search = normalize(text);
  });

  const typeCounts = new Map();
  pubs.forEach((pub) => {
    const type = pub.dataset.type;
    if (type) typeCounts.set(type, (typeCounts.get(type) || 0) + 1);
  });

  const select = q('#typeFilter');
  [...typeCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .forEach(([type, count]) => {
      const option = document.createElement('option');
      option.value = type;
      option.textContent = `${TYPE_LABELS[type] || type} (${count})`;
      select.append(option);
    });
}

function applyFilters() {
  const terms = normalize(q('#pubSearch').value).split(/\s+/).filter(Boolean);
  const type = q('#typeFilter').value;
  const areas = new Set(qa('.area-filter[aria-pressed="true"]').map((el) => el.dataset.value));

  const total = qa('.pub').length;
  let shown = 0;
  const recentYears = new Set(qa('.pub-years a').map((a) => a.dataset.year));
  let firstOlder = null;

  qa('.year-block').forEach((yearBlock) => {
    let visibleInYear = 0;

    qa('.pub', yearBlock).forEach((pub) => {
      const pubAreas = String(pub.dataset.tags || '').split('||').filter(Boolean);
      const visible =
        (!type || pub.dataset.type === type) &&
        (areas.size === 0 || pubAreas.some((area) => areas.has(area))) &&
        terms.every((term) => pub.dataset.search.includes(term));

      pub.style.display = visible ? '' : 'none';
      if (visible) visibleInYear += 1;
    });

    shown += visibleInYear;
    yearBlock.style.display = visibleInYear ? '' : 'none';
    q(`.pub-years a[data-year="${yearBlock.dataset.year}"]`)?.classList.toggle('is-empty', !visibleInYear);
    if (visibleInYear && !firstOlder && !recentYears.has(yearBlock.dataset.year)) firstOlder = yearBlock.dataset.year;
  });

  // "Earlier" jumps to the first older year that still has papers
  const earlier = q('.pub-years a[data-year="older"]');
  if (earlier) {
    earlier.classList.toggle('is-empty', !firstOlder);
    if (firstOlder) earlier.setAttribute('href', `#y${firstOlder}`);
  }

  const filtered = terms.length > 0 || type !== '' || areas.size > 0;
  q('#pubCount').textContent = filtered
    ? `Showing ${shown} of ${total} papers`
    : `${total} papers`;
  q('#pubClear').classList.toggle('hidden', !filtered);
  q('#pubNoResults')?.classList.toggle('hidden', shown > 0);
}

function clearFilters() {
  q('#pubSearch').value = '';
  q('#typeFilter').value = '';
  qa('.area-filter').forEach((el) => el.setAttribute('aria-pressed', 'false'));
  applyFilters();
}

document.addEventListener('DOMContentLoaded', () => {
  const app = q('#publicationsApp');
  if (!app) return;

  prepare();
  applyFilters();

  q('#pubSearch').addEventListener('input', applyFilters);
  q('#typeFilter').addEventListener('change', applyFilters);
  q('#pubClear').addEventListener('click', clearFilters);

  app.addEventListener('click', (event) => {
    const abstractButton = event.target.closest('[data-abs-id]');
    if (abstractButton) {
      const hidden = q(`#${abstractButton.dataset.absId}`)?.classList.toggle('hidden');
      abstractButton.setAttribute('aria-expanded', String(!hidden));
      abstractButton.classList.toggle('is-open', !hidden);
      return;
    }

    const areaButton = event.target.closest('.area-filter');
    if (areaButton) {
      const pressed = areaButton.getAttribute('aria-pressed') === 'true';
      areaButton.setAttribute('aria-pressed', String(!pressed));
      applyFilters();
    }
  });
});
