'use strict';

const lesson = weatherLessons.find(item => item.theme === new URLSearchParams(location.search).get('lesson')) || weatherLessons[0];

{
  const element = id => document.getElementById(id);
  const course = [
    { id: 'met-101-atmosphere', title: '하늘의 구조', url: 'atmosphere.html' },
    { id: 'met-101-wind', title: '기압과 바람', url: 'wind.html' },
    ...weatherLessons.map(item => ({ ...item, url: 'weather.html?lesson=' + item.theme }))
  ];
  const position = course.findIndex(item => item.id === lesson.id);
  const storageKey = item => item === course[0] ? 'personal-learning-hub:v1' : 'personal-learning-hub:v1:' + item.id;

  function link(item, text) {
    const anchor = document.createElement('a');
    anchor.href = item.url;
    anchor.textContent = text;
    anchor.className = 'button';
    if (item.id === lesson.id) anchor.setAttribute('aria-current', 'page');
    return anchor;
  }

  document.title = lesson.title + ' | Personal Learning Hub';
  const labels = {
    title: lesson.title, eyebrow: 'MET 101 · 레슨 ' + (position + 1), intro: lesson.intro,
    'lesson-title': lesson.heading, opening: lesson.opening, 'lab-title': lesson.labTitle,
    instructions: lesson.instructions, caption: lesson.caption,
    'takeaway-title': lesson.takeaway[0], takeaway: lesson.takeaway[1]
  };
  for (const [id, value] of Object.entries(labels)) element(id).textContent = value;
  course.forEach((item, index) => element('unit-links').append(link(item, (index + 1) + '. ' + item.title)));
  if (course[position + 1]) element('next-link').append(link(course[position + 1], '다음 레슨 · ' + course[position + 1].title + ' →'));
  else {
    const end = document.createElement('a');
    end.className = 'button';
    end.href = '#unit';
    end.textContent = '단원 목차 보기';
    element('next-link').append(end);
  }
  for (const [heading, copy] of lesson.notes) {
    const card = document.createElement('article');
    const title = document.createElement('h3');
    const detail = document.createElement('p');
    title.textContent = heading;
    detail.textContent = copy;
    card.append(title, detail);
    element('explain').append(card);
  }
  element('sources').append('개념 참고 · ');
  lesson.sources.forEach(([title, url], index) => {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.textContent = title;
    if (index) element('sources').append(' · ');
    element('sources').append(anchor);
  });

  const canvas = element('weather-visual');
  const ctx = canvas.getContext('2d');
  let selected = 0;
  const buttons = lesson.states.map((state, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = state.label;
    button.addEventListener('click', () => { selected = index; renderScenario(); });
    element('scenario-controls').append(button);
    return button;
  });
  function text(label, x, y, color = '#183954', size = 17) {
    ctx.fillStyle = color;
    ctx.font = '700 ' + size + 'px system-ui';
    ctx.fillText(label, x, y);
  }
  function line(points, color, width = 3) {
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.stroke();
  }
  function filled(points, color) {
    ctx.beginPath();
    ctx.fillStyle = color;
    points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.closePath();
    ctx.fill();
  }
  function dot(x, y, r, color) {
    ctx.beginPath();
    ctx.fillStyle = color;
    ctx.arc(x, y, r, 0, 2 * Math.PI);
    ctx.fill();
  }
  function arrow(start, end, color) {
    const [x, y] = end;
    const angle = Math.atan2(y - start[1], x - start[0]);
    line([start, end], color, 4);
    filled([end, [x - 14 * Math.cos(angle - .5), y - 14 * Math.sin(angle - .5)],
      [x - 14 * Math.cos(angle + .5), y - 14 * Math.sin(angle + .5)]], color);
  }

  const draw = {
    humidity([temperature, dew, humidity]) {
      text('기온과 이슬점 · °C', 29, 39);
      const x = value => 43 + value / 30 * 350;
      line([[43, 105], [393, 105]], '#698aa1');
      for (const tick of [0, 10, 20, 30]) {
        line([[x(tick), 100], [x(tick), 112]], '#698aa1');
        text(String(tick), x(tick) - 6, 134, '#32546e', 13);
      }
      dot(x(dew), 105, 9, '#19668b');
      dot(x(temperature), 105, 5, '#ab4222');
      text('● 이슬점 ' + dew + '°C', 30, 170, '#19668b');
      text('● 기온 ' + temperature + '°C', 222, 170, '#993c22');
      text('상대습도 약 ' + humidity + '%', 30, 213);
      ctx.fillStyle = '#fff';
      ctx.fillRect(31, 232, 365, 20);
      ctx.fillStyle = '#247e8e';
      ctx.fillRect(31, 232, 365 * humidity / 100, 20);
    },
    clouds([cloud, raining]) {
      text('높은 곳 · 주변 기압 낮음', 28, 36);
      if (cloud) {
        for (const [x, y, r] of [[185, 86, 24], [216, 68, 32], [247, 89, 27], [272, 88, 19]]) dot(x, y, r, '#fbfdff');
        text('구름 방울', 184, 96, '#30506a');
      }
      if (raining) {
        for (const offset of [0, 26, 52, 78]) {
          line([[180 + offset, 126], [171 + offset, 152]], '#1479a6', 4);
          line([[164 + offset, 176], [152 + offset, 220]], '#1479a6', 4);
        }
        text('큰 빗방울', 286, 175, '#195674');
      }
      arrow([110, 216], [165, 116], '#a84222');
      text('공기 상승', 30, 190, '#87351c');
      filled([[0, 236], [430, 236], [430, 280], [0, 280]], '#b7dfca');
      text('지표', 28, 266);
    },
    fronts([type]) {
      if (type === 'stationary') {
        text('기호를 위에서 본 모습', 28, 43);
        line([[50, 127], [380, 127]], '#674270', 4);
        for (const x of [93, 196, 299]) {
          filled([[x - 12, 127], [x, 109], [x + 12, 127]], '#185b95');
          ctx.fillStyle = '#a63235';
          ctx.beginPath();
          ctx.arc(x + 43, 127, 12, 0, Math.PI);
          ctx.fill();
        }
        text('기단 사이 경계의 이동이 거의 없음', 38, 204);
        return;
      }
      const cold = type === 'cold';
      const boundary = cold ? [[115, 52], [225, 219]] : [[115, 91], [319, 219]];
      filled([...boundary, cold ? [20, 219] : [410, 219], cold ? [20, 52] : [410, 91]], '#afd6f3');
      line(boundary, cold ? '#185b95' : '#a63235', 4);
      line([[20, 220], [410, 220]], '#386548', 5);
      text('찬 공기', cold ? 37 : 323, 200, '#174b75');
      text('따뜻한 공기', cold ? 257 : 31, cold ? 102 : 92, '#973620');
      arrow(cold ? [268, 177] : [219, 160], cold ? [203, 83] : [121, 67], '#a84222');
      arrow([192, 245], [315, 245], cold ? '#185b95' : '#a63235');
      text('전선 이동', 90, 252);
    },
    map([layer]) {
      text('북 ↑', 22, 33);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, 430, 280);
      ctx.clip();
      for (const [radius, label] of [[44, '996'], [68, '1000'], [94, '1004'], [178, '1008'], [280, '1012']]) {
        ctx.strokeStyle = '#537d95';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(347, 52, radius, radius * .81, -.23, 0, Math.PI * 2);
        ctx.stroke();
        const x = 347 - radius + 4;
        if (x > 30) text(label, x, 47, '#365a71', 11);
      }
      ctx.restore();
      text('L', 354, 51, '#a63528', 32);
      text('H', 35, 238, '#215e9c', 32);
      text('해면기압 · hPa', 19, 270, '#2c5369', 13);
      if (layer >= 1) {
        line([[252, 88], [207, 219]], '#175f9d', 4);
        for (const [x, y] of [[243, 110], [228, 154], [214, 198]]) {
          filled([[x+3, y-9], [x+20, y+4], [x-4, y+10]], '#175f9d');
        }
        text('동쪽 →', 223, 263, '#175f9d', 14);
      }
      for (const [name, x, y, label] of [['A', 125, 181, '11 / 1°C'], ['B', 311, 121, '18 / 16°C']]) {
        dot(x, y, 12, '#fff');
        text(name, x - 6, y + 6);
        if (layer >= 2) {
          ctx.fillStyle = '#fff';
          ctx.fillRect(x - 26, y + 17, 79, 23);
          text(label, x - 22, y + 34, '#233f55', 15);
        }
      }
    }
  };
  function renderScenario() {
    const state = lesson.states[selected];
    buttons.forEach((button, index) => button.setAttribute('aria-pressed', String(index === selected)));
    element('scenario-result').textContent = state.detail;
    canvas.setAttribute('aria-label', state.label + '. ' + state.detail);
    if (!ctx) return;
    const scale = window.devicePixelRatio || 1;
    canvas.width = canvas.clientWidth * scale;
    canvas.height = canvas.clientHeight * scale;
    ctx.scale(canvas.width / 430, canvas.height / 280);
    draw[lesson.theme](state.values);
  }
  new ResizeObserver(renderScenario).observe(canvas);
  renderScenario();

  document.addEventListener('DOMContentLoaded', () => {
    let pending;
    let selection = 0;
    const unitStatus = element('unit-status');
    const formats = new Map(course.map(item => [item.id, RecordData.forLesson(item.id, item.questions?.map(question => question.points) || [2, 3, 3])]));

    function readSaved() {
      return course.flatMap(item => {
        const raw = localStorage.getItem(storageKey(item));
        return raw === null ? [] : [formats.get(item.id).parse(raw)];
      });
    }
    function progress() {
      try {
        const finished = readSaved().filter(item => item.completed).length;
        element('unit-progress').textContent = finished + ' / ' + course.length + ' 레슨 완료';
      } catch {
        element('unit-progress').textContent = '이 브라우저의 단원 기록을 읽는 중 문제가 생겼습니다.';
      }
    }
    function clearPreview() {
      pending = undefined;
      element('unit-preview').hidden = true;
      element('unit-import').value = '';
    }
    progress();
    document.addEventListener('click', event => {
      if (event.target.id === 'grade') progress();
    });
    window.addEventListener('storage', progress);
    element('unit-export').onclick = () => {
      try {
        const records = readSaved();
        if (!records.length) throw new Error('이 브라우저에 저장된 단원 기록이 아직 없어요.');
        const url = URL.createObjectURL(new Blob([JSON.stringify({ format: 'learning-hub-unit', version: 1, records }, null, 2)], { type: 'application/json' }));
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = 'learning-hub-met-101-unit.json';
        anchor.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      } catch (error) { unitStatus.textContent = error.message; }
    };
    element('unit-import').onchange = async event => {
      const request = ++selection;
      const file = event.target.files[0];
      clearPreview();
      unitStatus.textContent = '';
      if (!file) return;
      try {
        if (file.size > 950000) throw new Error();
        const backup = JSON.parse(await file.text());
        if (backup?.format !== 'learning-hub-unit' || backup.version !== 1 || !Array.isArray(backup.records) ||
            !backup.records.length || backup.records.length > course.length ||
            new Set(backup.records.map(item => item?.lessonId)).size !== backup.records.length) throw new Error();
        const incoming = backup.records.map(item => formats.get(item.lessonId).validate(item));
        if (request !== selection) return;
        pending = incoming;
        element('unit-summary').textContent = '교체할 레슨 · ' + incoming.map(record => course.find(item => item.id === record.lessonId).title).join(', ');
        element('unit-preview').hidden = false;
        element('unit-restore').focus();
      } catch {
        if (request === selection) unitStatus.textContent = '올바른 단원 JSON 백업을 선택해 주세요.';
      }
    };
    element('unit-cancel').onclick = () => {
      clearPreview();
      unitStatus.textContent = '단원 기록 가져오기를 취소했습니다.';
    };
    element('unit-restore').onclick = () => {
      if (!pending) return;
      const changed = [];
      try {
        const updates = pending.map(record => {
          const key = storageKey(course.find(item => item.id === record.lessonId));
          return { key, previous: localStorage.getItem(key), value: JSON.stringify(record) };
        });
        // Applying shorter values first makes room before writing larger records.
        updates.sort((a, b) => (a.value.length - (a.previous?.length || 0)) - (b.value.length - (b.previous?.length || 0)));
        for (const update of updates) {
          localStorage.setItem(update.key, update.value);
          changed.push(update);
        }
        for (const update of changed) window.dispatchEvent(new StorageEvent('storage', { key: update.key, newValue: update.value }));
        unitStatus.textContent = pending.length + '개 레슨의 기록을 복원했습니다.';
        clearPreview();
        progress();
      } catch {
        try {
          for (const update of changed.reverse()) {
            if (update.previous === null) localStorage.removeItem(update.key);
            else localStorage.setItem(update.key, update.previous);
          }
          unitStatus.textContent = '저장 공간 문제로 복원하지 못했습니다. 이전 기록을 유지했습니다.';
        } catch {
          unitStatus.textContent = '일부 기록을 되돌릴 수 없었습니다. 원본 백업 파일을 보관해 주세요.';
        }
      }
    };
  });
}
