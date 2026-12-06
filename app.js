'use strict';

const byId = id => document.getElementById(id);
const altitude = byId('altitude');
const canvas = byId('profile');
const palette = ['#b6e5f2', '#add0f5', '#789fd1', '#456c9f', '#203759'];
const layerButtons = lesson.layers.map((layer, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = layer.name;
  button.addEventListener('click', () => {
    altitude.value = layer.typical;
    updateProfile();
  });
  byId('layer-buttons').append(button);
  const row = byId('layer-table').insertRow();
  const range = index === 4 ? '약 600 km 이상' : `약 ${layer.min}–${layer.max} km`;
  for (const content of [`${layer.name} (${layer.english})`, range, layer.trend]) {
    row.insertCell().textContent = content;
  }
  return button;
});

function updateProfile() {
  const km = Number(altitude.value);
  const selected = lesson.layers.findLastIndex(layer => km >= layer.min);
  const layer = lesson.layers[selected];
  byId('height').textContent = `${km} km`;
  altitude.setAttribute('aria-valuetext', `${km} 킬로미터, ${layer.name}`);
  layerButtons.forEach((button, index) => button.setAttribute('aria-pressed', String(index === selected)));
  const heading = document.createElement('h4');
  heading.textContent = `${layer.name} · ${layer.english}`;
  const fact = document.createElement('p');
  fact.textContent = `${layer.trend}. ${layer.detail}`;
  byId('layer-fact').replaceChildren(heading, fact);

  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const scale = window.devicePixelRatio || 1;
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  const bottom = height - 28;
  const band = (bottom - 10) / 5;
  const y = index => bottom - band * index;
  const x = fraction => 53 + fraction * (width - 73);
  const profile = [.56, .18, .49, .1, .86];
  ctx.font = '12px system-ui';
  lesson.layers.forEach((item, index) => {
    ctx.fillStyle = palette[index];
    ctx.fillRect(0, y(index + 1), width, band);
    ctx.fillStyle = index >= 3 ? '#fff' : '#102941';
    ctx.fillText(`${item.min} km`, 6, y(index) - 6);
  });
  ctx.fillStyle = '#203759';
  ctx.fillText('차가움', 10, height - 7);
  ctx.textAlign = 'right';
  ctx.fillText('따뜻함 →', width - 8, height - 7);
  ctx.strokeStyle = '#101f31';
  ctx.lineWidth = 3;
  ctx.beginPath();
  profile.forEach((temperature, index) => {
    if (index === 0) ctx.moveTo(x(temperature), y(index) - 1);
    else ctx.lineTo(x(temperature), y(index));
  });
  ctx.stroke();

  const fraction = (km - layer.min) / (layer.max - layer.min);
  const balloonY = Math.max(12, Math.min(bottom - 12, y(selected + fraction)));
  const balloonX = selected === 4 ? x(.65) :
    x(profile[selected] + fraction * (profile[selected + 1] - profile[selected]));
  ctx.beginPath();
  ctx.strokeStyle = '#fff';
  ctx.moveTo(0, balloonY);
  ctx.lineTo(width, balloonY);
  ctx.setLineDash([3, 5]);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.arc(balloonX, balloonY, 8, 0, Math.PI * 2);
  ctx.fillStyle = '#ffd578';
  ctx.fill();
  ctx.strokeStyle = '#4b321a';
  ctx.stroke();
}
altitude.addEventListener('input', updateProfile);
new ResizeObserver(updateProfile).observe(canvas);
updateProfile();

const key = 'personal-learning-hub:v1';
let record = RecordData.blank();
let storageReadable = true;
try {
  const saved = localStorage.getItem(key);
  if (saved !== null) record = RecordData.parse(saved);
} catch {
  storageReadable = false;
  byId('storage-status').textContent = '기존 기록을 읽지 못했습니다. 이 세션에 작성한 내용은 JSON으로 보관할 수 있습니다. 올바른 백업을 가져오면 저장을 다시 시도합니다.';
}

const answers = [];
const scores = [];
lesson.questions.forEach(({ prompt, points, answer, rubric }, index) => {
  const card = document.createElement('div');
  card.className = 'question';
  const label = document.createElement('label');
  label.htmlFor = `answer-${index}`;
  label.textContent = `${index + 1}. ${prompt} (${points}점)`;
  const input = document.createElement('textarea');
  input.id = label.htmlFor;
  input.rows = 3;
  input.maxLength = 1500;
  input.addEventListener('input', () => {
    record.answers[index] = input.value;
    save();
  });
  answers.push(input);
  card.append(label, input);
  byId('questions').append(card);

  const model = document.createElement('p');
  model.textContent = `${index + 1}. ${answer} 채점 기준 — ${rubric}`;
  byId('rubrics').append(model);
  const scoreLabel = document.createElement('label');
  scoreLabel.textContent = `${index + 1}번`;
  const select = document.createElement('select');
  select.setAttribute('aria-label', `${index + 1}번 점수`);
  select.add(new Option('선택', ''));
  for (let point = 0; point <= points; point++) select.add(new Option(`${point} / ${points}`, String(point)));
  scores.push(select);
  scoreLabel.append(select);
  byId('score-inputs').append(scoreLabel);
});

function renderRecord() {
  answers.forEach((input, index) => { input.value = record.answers[index]; });
  scores.forEach((input, index) => { input.value = record.scores[index] ?? ''; });
  byId('notes').value = record.notes;
  byId('bookmark').checked = record.bookmarked;
  byId('progress').textContent = record.completed ? '1 / 1 레슨 완료' : '0 / 1 레슨 완료';
  byId('result').textContent = record.completed ? `${record.scores.reduce((sum, value) => sum + value, 0)} / 8점` : '채점 전';
}

function save({ restore = false } = {}) {
  if (!restore) record.updatedAt = new Date().toISOString();
  if (!storageReadable && !restore) return false;
  try {
    localStorage.setItem(key, JSON.stringify(record));
    storageReadable = true;
    byId('storage-status').textContent = '이 브라우저에 저장됨';
    return true;
  } catch {
    byId('storage-status').textContent = '브라우저에 저장할 수 없습니다. 페이지를 닫기 전에 JSON 백업을 내려받으세요.';
    return false;
  }
}
renderRecord();

byId('notes').addEventListener('input', event => {
  record.notes = event.target.value;
  save();
});
byId('bookmark').addEventListener('change', event => {
  record.bookmarked = event.target.checked;
  save();
});
byId('grade').addEventListener('click', () => {
  if (scores.some(select => select.value === '')) {
    byId('grade-status').textContent = '세 문항의 점수를 모두 선택해 주세요. 0점도 선택할 수 있습니다.';
    scores.find(select => select.value === '').focus();
    return;
  }
  record.scores = scores.map(select => Number(select.value));
  record.completed = true;
  const saved = save();
  renderRecord();
  byId('grade-status').textContent = saved ? '채점 결과와 완료 상태를 저장했습니다.' : '이 탭에 채점 결과를 반영했습니다. JSON 백업을 내려받으세요.';
});

byId('export').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([JSON.stringify(record, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `learning-hub-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
let pending;
let importRequest = 0;
function clearPending() {
  pending = undefined;
  byId('restore-panel').hidden = true;
  byId('import').value = '';
}
byId('import').addEventListener('change', async event => {
  const request = ++importRequest;
  const [file] = event.target.files;
  clearPending();
  byId('transfer-status').textContent = '';
  if (!file) return;
  try {
    if (file.size > 150000) throw new Error('백업 파일이 너무 큽니다.');
    const candidate = RecordData.parse(await file.text());
    if (request !== importRequest) return;
    pending = candidate;
    const date = pending.updatedAt ? new Date(pending.updatedAt).toLocaleString('ko-KR') : '날짜 없음';
    const answered = pending.answers.filter(answer => answer.trim()).length;
    byId('restore-preview').textContent = `백업 미리보기 · ${date} · 답안 ${answered}/3개 · ${pending.completed ? '완료' : '진행 중'}. 교체하면 이 브라우저의 현재 기록을 덮어씁니다.`;
    byId('restore-panel').hidden = false;
    byId('restore').focus();
  } catch (error) {
    if (request === importRequest) byId('transfer-status').textContent = error.message;
  }
});
byId('cancel-restore').addEventListener('click', () => {
  clearPending();
  byId('transfer-status').textContent = '가져오기를 취소했습니다.';
  byId('import').focus();
});
byId('restore').addEventListener('click', () => {
  if (!pending) return;
  const previous = record;
  record = pending;
  if (!save({ restore: true })) {
    record = previous;
    byId('transfer-status').textContent = '이 백업을 저장할 수 없어 현재 기록을 유지했습니다.';
    return;
  }
  clearPending();
  renderRecord();
  byId('solutions').open = false;
  byId('grade-status').textContent = '';
  byId('transfer-status').textContent = '백업에서 학습 기록을 복원했습니다.';
  byId('import').focus();
});

window.addEventListener('storage', event => {
  if (event.key !== key && event.key !== null) return;
  try {
    record = event.newValue === null ? RecordData.blank() : RecordData.parse(event.newValue);
    storageReadable = true;
    renderRecord();
    byId('storage-status').textContent = '다른 탭에서 바뀐 기록을 불러왔습니다.';
  } catch {
    storageReadable = false;
    byId('storage-status').textContent = '다른 탭의 기록을 읽을 수 없습니다. 올바른 백업을 가져오면 저장을 다시 시도합니다.';
  }
});
