/* FitAI — page logic */
(function () {
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const K_PLAN = 'fitai.plan', K_LOG = 'fitai.log', K_W = 'fitai.weights';

  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  const IMGS = () => window.IMGS || {};
  const imgFor = (n) => IMGS()[n] || n;

  function reveal() {
    const items = $$('.rv');
    if (!('IntersectionObserver' in window)) { items.forEach(i => i.classList.add('in')); return; }
    const io = new IntersectionObserver(es => {
      es.forEach((e, i) => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('in'), Math.min(i * 50, 200)); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    items.forEach(i => io.observe(i));
  }

  function dkey(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function todayKey() { return dkey(new Date()); }

  function streak(log) {
    const days = new Set(log.map(s => s.date));
    let n = 0;
    const d = new Date();
    for (let i = 0; i < 60; i++) {
      const k = dkey(new Date(d.getFullYear(), d.getMonth(), d.getDate() - i));
      if (days.has(k)) n++;
      else if (i > 0) break;
    }
    return n;
  }

  /* ---------------- index: onboarding + plan ---------------- */
  function initHome() {
    const form = $('#planForm');
    const out = $('#planOut');
    const plan = store.get(K_PLAN, null);

    function paint(p) {
      const opts = {
        level: p.level || 'Beginner',
        equipment: p.equipment || 'full',
        length: p.length || 60
      };
      $('#mKcal').textContent = fmt(p.kcal);
      $('#mProtein').textContent = p.protein;
      $('#mCarbs').textContent = p.carbs;
      $('#mFat').textContent = p.fat;
      $('#mDays').textContent = p.days;
      $('#mLen').textContent = (p.length || 60) + ' min';
      $('#mEquip').textContent = optText(form, 'equipment', p.equipment || 'full');
      $('#mTdee').textContent = fmt(p.tdee || p.bmr || 0);
      const rate = typeof p.rate === 'number' ? p.rate : 0;
      $('#mRate').textContent = (rate > 0 ? '+' : rate < 0 ? '−' : '') + Math.abs(rate).toFixed(2) + ' kg / week';
      const uniq = [];
      p.split.forEach(n => { if (uniq.indexOf(n) === -1) uniq.push(n); });
      $('#mSplitName').textContent = uniq.join(' · ');
      $('#planTitle').textContent = p.goal === 'cut' ? 'Cutting plan' : p.goal === 'build' ? 'Building plan' : 'Maintenance plan';
      $('#planSub').textContent = p.days + ' sessions a week · ' + Math.round(p.kcal / 10) * 10 + ' kcal target';
      const total = p.protein * 4 + p.carbs * 4 + p.fat * 9;
      const pct = (v) => Math.round((v / total) * 100);
      $('#barP').style.width = pct(p.protein * 4) + '%';
      $('#barC').style.width = pct(p.carbs * 4) + '%';
      $('#barF').style.width = pct(p.fat * 9) + '%';
      $('#pP').textContent = pct(p.protein * 4) + '%';
      $('#pC').textContent = pct(p.carbs * 4) + '%';
      $('#pF').textContent = pct(p.fat * 9) + '%';
      $('#weekList').innerHTML = p.split.map((n, i) =>
        '<li class="' + (i === 0 ? 'on' : '') + '"><span class="d">Day ' + (i + 1) + '</span><b>' + n + '</b></li>').join('');
      $('#todaySession').textContent = p.split[0];
      const list = sessionFor(p.split[0], opts);
      $('#todayList').innerHTML = list.map(e => `
        <li>
          <span class="dot"></span>
          <span class="n"><b>${e.name}</b><span>${e.sets} × ${e.reps} · ${e.equipment}</span></span>
          <span class="w">${e.rest}s rest</span>
        </li>`).join('');
      out.hidden = false;
      $('#onboard').hidden = true;
    }

    function optText(f, name, val) {
      const sel = f.querySelector('[name="' + name + '"]');
      const o = sel && sel.querySelector('option[value="' + val + '"]');
      return o ? o.textContent.trim() : val;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const p = buildPlan({
        sex: fd.get('sex'), age: +fd.get('age'), cm: +fd.get('cm'), kg: +fd.get('kg'),
        activity: fd.get('activity'), goal: fd.get('goal'), pace: fd.get('pace'),
        days: +fd.get('days'), length: +fd.get('length'), level: fd.get('level'),
        equipment: fd.get('equipment'), splitPref: fd.get('splitPref'),
        diet: fd.get('diet'), cardio: fd.get('cardio')
      });
      store.set(K_PLAN, p);
      paint(p);
      out.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    $('#editPlan').addEventListener('click', () => { out.hidden = true; $('#onboard').hidden = false; });

    if (plan) paint(plan); else { out.hidden = true; }

    const log = store.get(K_LOG, []);
    $('#statSessions').textContent = log.length;
    $('#statStreak').textContent = streak(log);
    const st2 = $('#statStreak2'); if (st2) st2.textContent = streak(log);
  }

  /* ---------------- exercises ---------------- */
  function initExercises() {
    const grid = $('#exGrid');
    const search = $('#exSearch');
    let state = { q: '', muscle: 'All', equip: 'All', level: 'All' };

    MUSCLES.forEach((m, i) => {
      const b = document.createElement('button');
      b.className = 'chip' + (i === 0 ? ' on' : '');
      b.textContent = m; b.dataset.m = m;
      b.onclick = () => { state.muscle = m; $$('.chip[data-m]').forEach(x => x.classList.toggle('on', x.dataset.m === m)); render(); };
      $('#muscleChips').appendChild(b);
    });
    EQUIPMENT.forEach((m, i) => {
      const b = document.createElement('button');
      b.className = 'chip' + (i === 0 ? ' on' : '');
      b.textContent = m; b.dataset.e = m;
      b.onclick = () => { state.equip = m; $$('.chip[data-e]').forEach(x => x.classList.toggle('on', x.dataset.e === m)); render(); };
      $('#equipChips').appendChild(b);
    });

    search.addEventListener('input', e => { state.q = e.target.value.toLowerCase().trim(); render(); });

    function render() {
      const list = EXERCISES.filter(e => {
        if (state.muscle !== 'All' && e.muscle !== state.muscle) return false;
        if (state.equip !== 'All' && e.equipment !== state.equip) return false;
        if (state.q && !(e.name + ' ' + e.muscle + ' ' + e.equipment).toLowerCase().includes(state.q)) return false;
        return true;
      });
      $('#exCount').textContent = list.length + ' exercises';
      grid.innerHTML = list.length ? list.map(e => `
        <a class="ex" href="workout.html?ex=${e.id}">
          <div class="ph"><img src="${imgFor(e.img)}" alt="" loading="lazy" width="640" height="480"></div>
          <div class="body">
            <h3>${e.name}</h3>
            <div class="meta">${e.muscle} · ${e.level}</div>
            <div class="tags"><span class="tag">${e.equipment}</span><span class="tag">${e.sets} × ${e.reps}</span></div>
          </div>
          <div class="foot"><span>Rest ${e.rest}s</span><b>Start →</b></div>
        </a>`).join('') : '<div class="panel" style="grid-column:1/-1;text-align:center;color:var(--muted)">Nothing matches those filters.</div>';
    }
    render();
  }

  /* ---------------- workout ---------------- */
  function initWorkout() {
    const plan = store.get(K_PLAN, null);
    const exId = new URLSearchParams(location.search).get('ex');
    let items;
    let title;
    if (exId) {
      const e = EXERCISES.find(x => x.id === +exId);
      items = e ? [e] : [EXERCISES[0]];
      title = items[0].name;
    } else {
      const splitName = plan ? plan.split[0] : 'Full body A';
      items = sessionFor(splitName, plan
        ? { level: plan.level || 'Beginner', equipment: plan.equipment || 'full', length: plan.length || 60 }
        : { level: 'Beginner' });
      title = splitName;
    }
    $('#wTitle').textContent = title;
    $('#wSub').textContent = items.length + ' exercises · about ' + Math.round(items.reduce((a, e) => a + e.sets * (45 + e.rest), 0) / 60) + ' min';

    const list = $('#setList');
    const done = new Set();
    let total = 0;
    items.forEach(e => { total += e.sets; });
    $('#wTotal').textContent = total;

    function paint() {
      list.innerHTML = items.map(e => {
        let rows = '';
        for (let s = 1; s <= e.sets; s++) {
          const key = e.id + '-' + s;
          rows += `<li class="${done.has(key) ? 'done' : ''}" data-k="${key}">
            <span class="dot">${done.has(key) ? '✓' : s}</span>
            <span class="n"><b>${e.name}</b><span>Set ${s} of ${e.sets} · ${e.reps} reps</span></span>
            <span class="w">${e.rest}s</span>
          </li>`;
        }
        return rows;
      }).join('');
      $('#wDone').textContent = done.size;
      const pct = total ? (done.size / total) * 100 : 0;
      $('#wBar').style.width = pct + '%';
      $('#wFinish').disabled = done.size === 0;
    }

    list.addEventListener('click', (ev) => {
      const li = ev.target.closest('li'); if (!li) return;
      const k = li.dataset.k;
      if (done.has(k)) done.delete(k); else done.add(k);
      paint();
    });

    /* rest timer */
    let left = 90, tick = null;
    const tEl = $('#timerVal');
    function paintTimer() {
      const m = Math.floor(left / 60), s = left % 60;
      tEl.textContent = m + ':' + String(s).padStart(2, '0');
    }
    function stop() { clearInterval(tick); tick = null; $('#tStart').textContent = 'Start'; }
    $('#tStart').addEventListener('click', () => {
      if (tick) { stop(); return; }
      $('#tStart').textContent = 'Pause';
      tick = setInterval(() => {
        left--;
        if (left <= 0) { left = 0; paintTimer(); stop(); return; }
        paintTimer();
      }, 1000);
    });
    $('#tReset').addEventListener('click', () => { stop(); left = 90; paintTimer(); });
    paintTimer();
    paint();

    $('#wFinish').addEventListener('click', () => {
      const log = store.get(K_LOG, []);
      log.push({ date: todayKey(), title, sets: done.size, exercises: items.length, at: Date.now() });
      store.set(K_LOG, log);
      $('#doneMsg').hidden = false;
      $('#doneMsg').textContent = 'Session saved — ' + done.size + (done.size === 1 ? ' set' : ' sets') + ' across ' + items.length + (items.length === 1 ? ' exercise' : ' exercises') + '.';
      $('#wFinish').disabled = true;
    });
  }

  /* ---------------- progress ---------------- */
  function initProgress() {
    const log = store.get(K_LOG, []);
    let weights = store.get(K_W, [
      { d: '2026-11-10', kg: 82.4 }, { d: '2026-11-17', kg: 81.6 }, { d: '2026-11-24', kg: 81.1 },
      { d: '2026-12-01', kg: 80.3 }, { d: '2026-12-08', kg: 79.8 }
    ]);

    $('#statSessions').textContent = log.length;
    $('#statStreak').textContent = streak(log);
    $('#statSets').textContent = log.reduce((a, s) => a + s.sets, 0);

    function chart() {
      const w = 640, h = 190, pad = 26;
      const vals = weights.map(x => x.kg);
      const min = Math.min(...vals) - 0.6, max = Math.max(...vals) + 0.6;
      const pts = weights.map((x, i) => {
        const px = pad + (i * (w - pad * 2)) / Math.max(weights.length - 1, 1);
        const py = h - pad - ((x.kg - min) / (max - min)) * (h - pad * 2);
        return [px, py];
      });
      const line = pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
      const area = `M${pts[0][0]},${h - pad} L` + line.replace(/ /g, ' L') + ` L${pts[pts.length - 1][0]},${h - pad} Z`;
      $('#wChart').innerHTML = `
        <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FF4A17" stop-opacity=".35"/>
          <stop offset="100%" stop-color="#FF4A17" stop-opacity="0"/>
        </linearGradient></defs>
        <path d="${area}" fill="url(#g)"/>
        <polyline points="${line}" fill="none" stroke="#FF4A17" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
        ${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#fff" stroke="#FF4A17" stroke-width="2.5"/>
          <text x="${p[0]}" y="${p[1] - 12}" text-anchor="middle" font-size="11" font-family="IBM Plex Mono,monospace" fill="#B9B4AA">${weights[i].kg}</text>`).join('')}`;
    }
    chart();

    $('#wForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const v = parseFloat($('#wInput').value);
      if (!v || v < 30 || v > 250) return;
      weights = weights.concat([{ d: todayKey(), kg: v }]).slice(-8);
      store.set(K_W, weights);
      $('#wInput').value = '';
      chart();
    });

    const rows = log.slice().reverse().slice(0, 8);
    $('#logTable').innerHTML = rows.length ? rows.map(s => `
      <tr><td>${s.date}</td><td>${s.title}</td><td>${s.exercises}</td><td>${s.sets}</td></tr>`).join('')
      : '<tr><td colspan="4" style="color:var(--muted);padding-top:14px">No sessions logged yet. Finish a workout and it lands here.</td></tr>';
  }

  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.dataset.page;
    if (page === 'home') initHome();
    if (page === 'exercises') initExercises();
    if (page === 'workout') initWorkout();
    if (page === 'progress') initProgress();
    $$('img').forEach(im => { const k = im.getAttribute('src'); if (IMGS()[k]) im.src = IMGS()[k]; });
    reveal();
  });
})();
