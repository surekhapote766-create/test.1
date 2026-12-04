'use strict';

const animals = [
  {
    id: 'laranja', type: 'fish', group: 'Freshwater fish', year: '2026', date: '20 August 2026',
    name: 'The orange killifish', scientific: 'Laimosemion laranja',
    description: 'A tiny flash of orange in the forest’s shallow waters. Males have orange spots and chevron-shaped markings; females have a subtler pattern. Known from just three forest-pool localities, this fish was distinguished using anatomy and DNA. Its researchers recommend an Endangered listing because its small known range faces habitat disturbance.',
    traits: [['Size', 'Under 3 cm'], ['Home', 'Amapá, Brazil'], ['Look for', 'Orange flank markings']],
    source: 'https://doi.org/10.3897/zse.102.187659', citation: 'Abrantes et al. · Zoosystematics and Evolution (2026)',
    credit: 'Yuri Abrantes. Figures 2–3, Abrantes et al. (2026). The third image is a detail crop of Figure 2.',
    photos: [
      {file:'killifish-male.jpg', label:'The male', caption:'Male · 26.8 mm standard length', alt:'Male Laimosemion laranja with orange spots and chevron markings on its sides'},
      {file:'killifish-female.jpg', label:'The female', caption:'Female · 20.1 mm standard length', alt:'Female Laimosemion laranja with a paler body, small orange spots and translucent fins'},
      {file:'killifish-detail.jpg', label:'A closer look', caption:'Male flank markings · detail crop', alt:'Detail crop of the male killifish showing the orange pattern along its flank'}
    ]
  },
  {
    id: 'aetherea', type: 'amphibian', group: 'Poison frog', year: '2025', date: '14 May 2025',
    name: 'Blue stripes, copper legs', scientific: 'Ranitomeya aetherea',
    description: 'Light-blue stripes trace a reddish-brown back, above copper-colored, spotted legs. This miniature frog lives in the open forests of the Juruá River basin. Its cricket-like call, physical features and genetic evidence helped researchers recognize it as a distinct species.',
    traits: [['Size', 'About 14–17 mm'], ['Home', 'Juruá basin, Brazil'], ['Listen for', 'A cricket-like trill']],
    source: 'https://doi.org/10.1371/journal.pone.0321748', citation: 'Koch et al. · PLOS ONE (2025)',
    credit: 'Alexander Tamanini Mônico. Individual photographs cropped from Figure 5, Koch et al. (2025).',
    photos: [
      {file:'aetherea-1.jpg',label:'Blue & copper',caption:'Adult male · research plate panel A',alt:'Ranitomeya aetherea male showing blue back stripes and spotted copper legs'},
      {file:'aetherea-2.jpg',label:'Forest jewel',caption:'Adult female · research plate panel B',alt:'Ranitomeya aetherea female photographed alive, with blue stripes over a dark back'},
      {file:'aetherea-3.jpg',label:'Another perspective',caption:'Adult female · research plate panel C',alt:'A second female Ranitomeya aetherea showing its distinctive blue and copper coloration'}
    ]
  },
  {
    id:'aquamarina', type:'amphibian', group:'Poison frog', year:'2025', date:'25 April 2025',
    name:'The metallic little wonder', scientific:'Ranitomeya aquamarina',
    description:'Metallic green-to-turquoise stripes shimmer against a black back. Orange limbs carry dark red spots, with a striking yellow mark on each thigh. Described from the Juruá basin, this tiny frog’s appearance, call and DNA together revealed a species that had gone scientifically unnamed.',
    traits:[['Size','About 15–19 mm'],['Home','Amazonas, Brazil'],['Look for','Metallic dorsal stripes']],
    source:'https://doi.org/10.3897/zookeys.1236.146533', citation:'Mônico et al. · ZooKeys (2025)',
    credit:'Alexander Tamanini Mônico. Individual photographs cropped from Figure 4, Mônico et al. (2025).',
    photos:[
      {file:'aquamarina-1.jpg',label:'Metallic stripes',caption:'Adult male · research plate panel A',alt:'Ranitomeya aquamarina male on a brown leaf, showing metallic green stripes'},
      {file:'aquamarina-2.jpg',label:'Among the leaves',caption:'Adult male · research plate panel C',alt:'Ranitomeya aquamarina male on a green leaf with orange, dark-spotted legs'},
      {file:'aquamarina-3.jpg',label:'Tiny details',caption:'Adult female · research plate panel E',alt:'Ranitomeya aquamarina female in natural posture showing striped back and spotted legs'}
    ]
  }
];

const leafIcon = '<svg class="icon" viewBox="0 0 32 32" aria-hidden="true"><path d="M26 5C12 3 4 10 7 20c3 9 18 7 19-15Z"/><path d="m5 28 16-17M12 21l-1-7m7 1 6 1"/></svg>';
const container = document.querySelector('#animals');
container.innerHTML = animals.map(animal => `
  <article class="animal" id="${animal.id}" data-type="${animal.type}" aria-labelledby="${animal.id}-title">
    <div class="animal-intro"><div><div class="tag">${animal.group} · Described ${animal.year}</div><h3 id="${animal.id}-title">${animal.name}</h3><p class="scientific">${animal.scientific}</p></div>
    <div><p class="description">${animal.description}</p><div class="traits">${animal.traits.map(([key,value]) => `<div class="trait"><span>${key}</span>${value}</div>`).join('')}</div></div></div>
    <div class="gallery" role="group" aria-label="Three photo reveals of ${animal.scientific}">${animal.photos.map((photo,index) => `
      <button type="button" class="photo-card" aria-pressed="false" aria-label="Reveal ${photo.label.toLowerCase()} photograph of ${animal.scientific}">
        <img src="assets/${photo.file}" alt="" data-alt="${photo.alt}" loading="lazy" width="900" height="680">
        <span class="cover">${leafIcon}<span class="cover-label">${photo.label}</span><span class="cover-hint">Click or tap to uncover</span></span><span class="photo-caption" aria-hidden="true">${photo.caption}</span>
      </button>`).join('')}</div>
    <div class="animal-footer"><div><span class="reveal-count" role="status" aria-live="polite">0 of 3 uncovered</span><button type="button" class="reset" hidden>Cover photos</button></div><a class="source-link" href="${animal.source}" target="_blank" rel="noopener noreferrer">Read the ${animal.year} study</a></div>
  </article>`).join('');

function updateCount(article) {
  const count = article.querySelectorAll('.photo-card.revealed').length;
  article.querySelector('.reveal-count').textContent = `${count} of 3 uncovered`;
  article.querySelector('.reset').hidden = count === 0;
}

container.addEventListener('click', event => {
  const card = event.target.closest('.photo-card');
  const reset = event.target.closest('.reset');
  if (card) {
    if (card.classList.contains('load-error')) return;
    const revealed = card.classList.toggle('revealed');
    card.setAttribute('aria-pressed', String(revealed));
    const img = card.querySelector('img');
    img.alt = revealed ? img.dataset.alt : '';
    card.setAttribute('aria-label', revealed ? `${img.dataset.alt}. Click to cover photo.` : `Reveal photograph: ${img.dataset.alt}`);
    updateCount(card.closest('.animal'));
  }
  if (reset) {
    const article = reset.closest('.animal');
    article.querySelectorAll('.revealed').forEach(button => {
      button.classList.remove('revealed');
      button.setAttribute('aria-pressed','false');
      const img = button.querySelector('img');
      img.alt = '';
      button.setAttribute('aria-label', `Reveal photograph: ${img.dataset.alt}`);
    });
    updateCount(article);
    article.querySelector('.photo-card').focus();
  }
});

document.querySelectorAll('.photo-card img').forEach(img => {
  const showError = () => {
    const card = img.closest('.photo-card');
    card.classList.add('load-error');
    card.querySelector('.photo-caption').textContent = 'Photo unavailable. See the original study below.';
    card.setAttribute('aria-label','Photo unavailable. See the original study below.');
    card.disabled = true;
  };
  img.addEventListener('error', showError);
  if (img.complete && img.naturalWidth === 0) showError();
});

document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(other => {
    const active = other === button;
    other.classList.toggle('active', active);
    other.setAttribute('aria-pressed', String(active));
  });
  let visible = 0;
  document.querySelectorAll('.animal').forEach(article => {
    article.hidden = button.dataset.filter !== 'all' && article.dataset.type !== button.dataset.filter;
    if (!article.hidden) visible++;
  });
  document.querySelector('#filter-status').textContent = `Showing ${visible} ${visible === 1 ? 'discovery' : 'discoveries'}.`;
}));

document.querySelector('#credits').innerHTML = animals.map(animal => `<div class="credit"><strong><i>${animal.scientific}</i></strong><br>${animal.credit}<br><a href="${animal.source}" target="_blank" rel="noopener noreferrer">${animal.citation}</a> Published ${animal.date}.</div>`).join('');
