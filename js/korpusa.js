fetch('data/korpusa.json').then(r=>r.json()).then(list=>{
 document.getElementById('cards').innerHTML=list.map(k=>`<div class="col-12 col-md-6 col-lg-4"><div class="card h-100 shadow-sm"><img class="card-img-top" src="${k.photo}" alt="${k.faculty}"><div class="card-body"><h5 class="card-title">${k.faculty}</h5><p class="card-text">${k.address}</p><p class="card-text text-muted small">${k.note}</p></div></div></div>`).join('');
});
