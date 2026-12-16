fetch('data/program.json').then(r=>r.json()).then(d=>{
 const p=d.program,s=d.student;
 document.getElementById('program').innerHTML=`<h3>${p.name}</h3><p class="text-muted">${p.level}</p><p>${p.description}</p><a class="btn btn-primary" href="${p.url}">Сайт образовательной программы</a>`;
 document.getElementById('student').innerHTML=`<div class="row g-3 align-items-center"><div class="col-12 col-sm-4 col-md-3"><img class="person-img" src="${s.photo}" alt="${s.name}"></div><div class="col"><h3>${s.name}</h3><p>${s.role}</p><p>Почта: <a href="mailto:${s.email}">${s.email}</a></p>${s.links.map(l=>`<a class="btn btn-outline-primary me-2 mb-2" href="${l.url}">${l.title}</a>`).join('')}</div></div>`;
 document.getElementById('people').innerHTML=d.people.map(h=>`<div class="col-12 col-md-6"><div class="card h-100"><div class="card-body d-flex gap-3"><img class="person-img" style="max-width:120px" src="${h.photo}" alt="${h.name}"><div><div class="text-muted small">${h.role}</div><h5>${h.name}</h5><p><a href="mailto:${h.email}">${h.email}</a></p><a href="${h.url}">Страница на hse.ru</a></div></div></div></div>`).join('');
});
