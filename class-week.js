/* 수업의 기존 장 넘김과 주별 연습을 같은 번호로 잇는다. */
(() => {
  const materials = window.weekMaterials;
  const weeks = Object.keys(materials);
  const articles = [...document.querySelectorAll('#slides .slide')];
  const exercises = [...document.querySelectorAll('#practice .quick')];
  const responses = [...document.querySelectorAll('#answer textarea')];
  const slidePanel = document.querySelector('#slides');
  const practice = document.querySelector('#practice');
  const links = document.createElement('nav');
  links.className = 'week-actions';
  links.setAttribute('aria-label', '슬라이드별 학습 자료');
  slidePanel.append(links);
  const resources = document.createElement('div');
  resources.className = 'week-actions';
  practice.querySelector('h2').after(resources);

  function link(parent, href, text) {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = text;
    parent.append(a);
    return a;
  }
  function example(row, current) {
    const demo = document.createElement('details');
    demo.className = 'week-lead';
    const summary = document.createElement('summary');
    summary.textContent = '응용 시범과 따라 쓰기 · ' + row.reference;
    const table = document.createElement('table');
    const pair = table.insertRow();
    const title = document.createElement('th');
    title.scope = 'row';
    title.textContent = row.example[0];
    pair.append(title);
    pair.insertCell().textContent = row.example[1];
    const prompt = document.createElement('p');
    prompt.textContent = '유인물 5번 · ' + row.tryIt;
    demo.append(summary, table, prompt);
    link(demo, 'handout/w' + current.padStart(2,'0') + '.html', '해당 유인물에서 근거 찾기');
    return demo;
  }
  for (const [i, w] of weeks.entries()) {
    const row = materials[w];
    const review = articles[i].querySelector('.ai-review');
    if(review) {
      if(new URLSearchParams(location.search).has('module-pane')) review.querySelector('details').open=true;
      const extras = document.createElement('nav');
      extras.setAttribute('aria-label','응용 시범');
      extras.append(example(row, w));
      articles[i].append(extras);
    } else articles[i].append(example(row, w));
    const target = document.createElement('p');
    target.className = 'week-map';
    link(target, 'handout/w' + w.padStart(2, '0') + '.html', w + '주 유인물');
    target.append(' · ' + row.target);
    responses[i].closest('label').before(target);
  }

  function refresh() {
    const selected = articles.findIndex(article => !article.hidden);
    if (selected < 0) return;
    const w = weeks[selected];
    const row = materials[w];
    const sheet = 'handout/w' + w.padStart(2, '0') + '.html';
    const plus = 'handout/m' + row.module + '-plus.html';
    links.replaceChildren();
    link(links, sheet, '응용 · ' + w + '주 유인물');
    link(links, '#practice', w + '주 연습');
    link(links, plus, '기초·심화 보충지');
    link(links, row.file, '응용 · ' + row.lesson);
    if(selected===weeks.length-1){
      const exam=link(links,'handout/class-w'+weeks[0].padStart(2,'0')+'.html?assessment=1','단원 끝 · 형성평가 묶음');
      exam.target='_blank';exam.rel='noopener';
    }
    resources.replaceChildren();
    link(resources, sheet, w + '주 유인물');
    link(resources, '#assignment', '파일 과제');
    exercises.forEach((exercise,i) => {
      exercise.classList.toggle('this-week', i === selected);
      exercise.style.order = i === selected ? '-1' : '';
    });
    const grid = document.querySelector('.practice-grid');
    if (grid.firstElementChild !== exercises[selected]) grid.prepend(exercises[selected]);
  }

  document.querySelector('#next').addEventListener('click',refresh);
  document.querySelector('#prev').addEventListener('click',refresh);
  refresh();
})();
