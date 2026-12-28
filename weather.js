'use strict';

const volleyballPage = location.pathname.endsWith('/volleyball.html');
const anatomyPage = location.pathname.endsWith('/anatomy.html');
const apBiologyPage = location.pathname.endsWith('/ap-biology.html');
const atmosphericPhysicsPage = location.pathname.endsWith('/atmospheric-physics.html');
const astronomyPage = location.pathname.endsWith('/astronomy.html');
const neuroPage = location.pathname.endsWith('/neuroscience.html');
const pageLessons = neuroPage ? neuroUnits.flatMap(unit => unit.lessons) : astronomyPage ? astronomyUnits.flatMap(unit => unit.lessons) : atmosphericPhysicsPage ? physicsUnits.flatMap(unit => unit.lessons) : apBiologyPage ? apUnits.flatMap(unit => unit.lessons) : anatomyPage ? anatomyUnits.flatMap(unit => unit.lessons) : volleyballPage ? [...volleyballLessons, ...volleyballTactics, ...servePlanLessons, ...rotationAttackLessons, ...volleyballMetricsLessons, ...volleyballScoutingLessons] : [...weatherLessons, ...stormLessons, ...forecastLessons, ...synthesisLessons, ...hazardLessons, ...climateLessons, ...forecastPracticeLessons, ...forecastReviewLessons, ...regionalLessons, ...tropicalLessons, ...observingLessons, ...airQualityLessons, ...cloudParticleLessons, ...cityWeatherLessons, ...watershedLessons, ...severeStormLessons, ...marineLessons, ...finalForecastLessons];
const lesson = pageLessons.find(item => item.theme === new URLSearchParams(location.search).get('lesson')) || pageLessons[0];

{
  const element = id => document.getElementById(id);
  const firstUnit = anatomyPage || apBiologyPage || atmosphericPhysicsPage || astronomyPage || neuroPage ? [] : [
    { id: 'met-101-atmosphere', title: 'The Structure of the Atmosphere', url: 'atmosphere.html' },
    { id: 'met-101-wind', title: 'Air Pressure and Wind', url: 'wind.html' },
    ...weatherLessons.map(item => ({ ...item, url: 'weather.html?lesson=' + item.theme }))
  ];
  const lessonLinks = (lessons, page = 'weather.html') => lessons.map(item => ({ ...item, url: page + '?lesson=' + item.theme }));
  const units = neuroPage
    ? neuroUnits.map(unit => ({ ...unit, lessons: lessonLinks(unit.lessons, 'neuroscience.html') }))
    : astronomyPage
    ? astronomyUnits.map(unit => ({ ...unit, lessons: lessonLinks(unit.lessons, 'astronomy.html') }))
    : atmosphericPhysicsPage
    ? physicsUnits.map(unit => ({ ...unit, lessons: lessonLinks(unit.lessons, 'atmospheric-physics.html') }))
    : apBiologyPage
    ? apUnits.map(unit => ({ ...unit, lessons: lessonLinks(unit.lessons, 'ap-biology.html') }))
    : anatomyPage
    ? anatomyUnits.map(unit => ({ ...unit, lessons: lessonLinks(unit.lessons, 'anatomy.html') }))
    : volleyballPage ? [
    { id: 'volleyball-foundations', title: '코트에서 랠리까지', lessons: lessonLinks(volleyballLessons, 'volleyball.html') },
    { id: 'volleyball-tactics', title: '팀 전술과 경기 분석', lessons: lessonLinks(volleyballTactics, 'volleyball.html') },
    { id: 'volleyball-serve-plan', title: '서브 목표와 리시브 배치', lessons: lessonLinks(servePlanLessons, 'volleyball.html') },
    { id: 'volleyball-rotation-attack', title: '로테이션별 공격과 블록 대응', lessons: lessonLinks(rotationAttackLessons, 'volleyball.html') },
    { id: 'volleyball-metrics', title: '경기 영상 코딩과 지표 비교', lessons: lessonLinks(volleyballMetricsLessons, 'volleyball.html') },
    { id: 'volleyball-scouting', title: '상대 분석과 경기 중 조정', lessons: lessonLinks(volleyballScoutingLessons, 'volleyball.html') }
  ] : [
    { id: 'surface-weather', title: '대기와 일기도', lessons: firstUnit, entry: firstUnit[2] },
    { id: 'convection', title: '가열과 대류', lessons: lessonLinks(stormLessons) },
    { id: 'forecast', title: '날씨 관측과 예보', lessons: lessonLinks(forecastLessons) },
    { id: 'synthesis', title: '큰 규모의 바람과 종합 일기도', lessons: lessonLinks(synthesisLessons) },
    { id: 'hazards', title: '생활 속 위험 기상', lessons: lessonLinks(hazardLessons) },
    { id: 'climate', title: '날씨에서 기후로', lessons: lessonLinks(climateLessons) },
    { id: 'forecast-practice', title: '예보 읽기 종합 실습', lessons: lessonLinks(forecastPracticeLessons) },
    { id: 'forecast-review', title: '예보를 검증하는 법', lessons: lessonLinks(forecastReviewLessons) },
    { id: 'regional-weather', title: '해안과 산의 국지 날씨', lessons: lessonLinks(regionalLessons) },
    { id: 'tropical-weather', title: '열대저기압과 지역별 위험', lessons: lessonLinks(tropicalLessons) },
    { id: 'field-observations', title: '기상 관측 자료 읽기', lessons: lessonLinks(observingLessons) },
    { id: 'air-quality', title: '날씨와 대기질', lessons: lessonLinks(airQualityLessons) },
    { id: 'cloud-particles', title: '구름 속에서 자라는 비와 눈', lessons: lessonLinks(cloudParticleLessons) },
    { id: 'urban-weather', title: '도시의 낮과 밤', lessons: lessonLinks(cityWeatherLessons) },
    { id: 'watershed', title: '눈과 비가 하천에 닿기까지', lessons: lessonLinks(watershedLessons) },
    { id: 'severe-storms', title: '뇌우의 번개·돌풍·회전', lessons: lessonLinks(severeStormLessons) },
    { id: 'marine-weather', title: '해상 기상과 파도', lessons: lessonLinks(marineLessons) },
    { id: 'meteorology-final', title: '기상학 종합 실습', lessons: lessonLinks(finalForecastLessons) }
  ];
  const unitIndex = units.findIndex(unit => unit.lessons.some(item => item.id === lesson.id));
  const unit = units[unitIndex];
  const course = unit.lessons;
  const unitId = unit.id;
  const unitBoard = element('unit-board');
  const boardCourse = unitBoard?.dataset.course || (apBiologyPage ? 'ap-biology' : anatomyPage ? 'anatomy' : 'weather');
  const english = Boolean(unitBoard) && boardCourse === 'weather' && unitIndex < 18;
  if (unitBoard && boardCourse === 'weather') document.documentElement.lang = english ? 'en' : 'ko';
  const copy = (ko, en) => english ? en : ko;
  if (unitBoard) {
    const boardLink = unitBoard.querySelector('a');
    boardLink.href = (boardCourse + '-unit-') + (unitIndex + 1) + '-notes.html';
    boardLink.textContent = (english || boardCourse !== 'weather') ? 'Unit ' + (unitIndex + 1) + ' Board Notes' : (unitIndex + 1) + '단원 판서 노트';
    unitBoard.hidden = false;
  }
  const courseCode = neuroPage ? 'NEU 101' : astronomyPage ? 'AST 101' : atmosphericPhysicsPage ? 'MET 201' : apBiologyPage ? 'BIO 150' : anatomyPage ? 'BIO 120' : volleyballPage ? 'VBA 101' : 'MET 101';
  function unitLabel(entry, index) {
    const name = entry.title.replace(/^(?:\d+단원|Unit \d+) · /, '');
    const title = english ? ({ 'surface-weather': 'The Atmosphere and Surface Weather Maps', convection: 'Surface Heating and Convection', forecast: 'Weather Observations and Forecasts', synthesis: 'Large-Scale Winds and Weather Maps', hazards: 'Everyday Weather Hazards', climate: 'From Weather to Climate', 'forecast-practice': 'Forecast Reading: Applied Practice', 'forecast-review': 'Verifying a Forecast', 'regional-weather': 'Coastal and Mountain Weather', 'tropical-weather': 'Tropical Cyclones and Regional Hazards', 'field-observations': 'Reading Weather Observations', 'air-quality': 'Weather and Air Quality', 'cloud-particles': 'How Cloud Particles Become Precipitation', 'urban-weather': 'Urban Heat by Day and Night', watershed: 'From Snow and Rain to Streams', 'severe-storms': 'Lightning, Outflow and Storm Rotation', 'marine-weather': 'Marine Weather and Waves', 'meteorology-final': 'Final Forecast Workshop' }[entry.id] || name) : name;
    return (english ? 'Unit ' + (index + 1) : (index + 1) + '단원') + ' · ' + title;
  }
  const position = course.findIndex(item => item.id === lesson.id);
  const storageKey = item => item.id === 'met-101-atmosphere' ? 'personal-learning-hub:v1' : 'personal-learning-hub:v1:' + item.id;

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
    title: lesson.title, eyebrow: courseCode + ' · ' + (english ? 'Unit ' + (unitIndex + 1) + ' · Lesson ' + (position + 1) : (unitIndex + 1) + '단원 · ' + (position + 1) + '레슨'), intro: lesson.intro,
    'unit-title': unitLabel(unit, unitIndex),
    'lesson-title': lesson.heading, opening: lesson.opening, 'lab-title': lesson.labTitle,
    instructions: lesson.instructions, caption: lesson.caption,
    'takeaway-title': lesson.takeaway[0], takeaway: lesson.takeaway[1]
  };
  for (const [id, value] of Object.entries(labels)) element(id).textContent = value;
  course.forEach((item, index) => element('unit-links').append(link(item, (english ? 'Lesson ' + (index + 1) : (index + 1) + '레슨') + ' · ' + item.title)));
  const unitNavigation = element('course-unit-links');
  for (const [index, entry] of units.entries()) {
    const row = document.createElement('li');
    if (entry === unit) {
      row.textContent = unitLabel(entry, index) + copy(' · 현재 단원', ' · Current unit');
      row.setAttribute('aria-current', 'true');
    } else {
      const anchor = link(entry.entry || entry.lessons[0], unitLabel(entry, index));
      anchor.className = '';
      anchor.href += '#unit';
      row.append(anchor);
    }
    unitNavigation.append(row);
  }
  element('course-unit-count').textContent = english ? 'All units (' + units.length + ')' : '전체 단원 보기 (' + units.length + '단원)';
  const next = units[unitIndex + 1];
  if (course[position + 1]) element('next-link').append(link(course[position + 1], copy('다음 레슨 · ', 'Next lesson · ') + course[position + 1].title + ' →'));
  else if (next) element('next-link').append(link(next.lessons[0], copy('다음 단원 · ', 'Next unit · ') + unitLabel(next, unitIndex + 1) + ' →'));
  else {
    const end = document.createElement('a');
    end.className = 'button';
    end.href = '#unit';
    end.textContent = copy('단원 목차 보기', 'View unit contents');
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
  element('sources').append(copy('개념 참고 · ', 'References · '));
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

  function teamCourt(netY, endY) {
    const top = Math.min(netY, endY);
    const bottom = Math.max(netY, endY);
    ctx.fillStyle = '#e9d6b6';
    ctx.fillRect(48, top, 334, bottom - top);
    line([[48, netY], [48, endY], [382, endY], [382, netY]], '#4c655f', 3);
    line([[48, netY], [382, netY]], '#173a4b', 5);
    const attackLine = netY + (endY - netY) / 3;
    line([[48, attackLine], [382, attackLine]], '#527064', 2);
  }
  function player(name, x, y, color = '#194e69') {
    dot(x, y, 15, color);
    ctx.save();
    ctx.textAlign = 'center';
    text(name, x, y + 5, '#fff', 13);
    ctx.restore();
  }

  function compareBars(items, min, max, unit) {
    const left = 111;
    const width = 271;
    const x = value => left + (value - min) / (max - min) * width;
    for (let i = 0; i <= 5; i++) {
      const value = min + (max - min) * i / 5;
      const point = x(value);
      line([[point, 69], [point, 200]], '#afc4cc', 1);
      text(String(Math.round(value * 10) / 10), point - 8, 218, '#183954', 12);
    }
    text(unit, 340, 245, '#183954', 13);
    items.forEach(([label, value], index) => {
      const y = 100 + index * 64;
      text(label, 20, y + 5, '#183954', 15);
      line([[x(min), y], [x(value), y]], index ? '#8a4727' : '#216685', 16);
      dot(x(value), y, 6, '#183954');
      text(String(value), Math.min(x(value) + 8, 389), y - 13, '#183954', 15);
    });
  }

  function forecastRows(rows) {
    text(copy('선택한 상황의 가상 자료', 'Scenario data'), 24, 37, '#183954', 17);
    for (const [index, [label, value]] of rows.entries()) {
      const y = 57 + 63 * index;
      ctx.fillStyle = index === 2 ? '#d8ecec' : '#eaf2f9';
      ctx.fillRect(24, y, 382, 48);
      line([[24, y], [24, y + 48]], index === 2 ? '#187476' : '#2d6790', 3);
      if (english) {
        ctx.fillStyle = '#183954';
        ctx.font = '600 15px system-ui';
        ctx.fillText(label, 37, y + 30, 153);
        ctx.fillStyle = '#123c55';
        ctx.font = '600 17px system-ui';
        ctx.fillText(value, 199, y + 30, 196);
      } else {
        text(label, 37, y + 30, '#183954', 15);
        text(value, 199, y + 30, '#123c55', 18);
      }
    }
  }

  function forecastClock(rows) {
    text('Forecast timeline', 24, 34);
    const x = hour => 42 + hour * 14.4;
    line([[x(0), 157], [x(24), 157]], '#607787', 2);
    for (const hour of [0, 6, 12, 18, 24]) {
      line([[x(hour), 152], [x(hour), 164]], '#607787', 2);
      text(String(hour), x(hour) - 7, 184, '#183954', 13);
    }
    rows.forEach(([label, value], index) => {
      const hour = Number.parseInt(value, 10);
      const y = index === 0 ? 83 : index === 1 ? 119 : 225;
      line([[x(hour), 157], [x(hour), index === 2 ? 204 : y + 8]], '#216685', 2);
      dot(x(hour), 157, 5, index === 2 ? '#8a4727' : '#216685');
      text(label + ' ' + value, Math.min(x(hour) - 18, 295), y, '#183954', 15);
    });
  }

  function movingRain(rows) {
    forecastRows(rows);
    const distances = rows.slice(0, 2).map(([label, value]) =>
      label.endsWith('distance') ? Number.parseFloat(value) : NaN);
    if (!distances.every(Number.isFinite)) return;
    const city = 390;
    const x = km => city - km * 5.3;
    line([[68, 251], [city, 251]], '#819bad', 2);
    distances.forEach((km, index) => dot(x(km), 251, 6, index ? '#187476' : '#7a9cad'));
    dot(city, 251, 7, '#8a4727');
    text('West', 24, 255, '#183954', 13);
    text('Town', 374, 274, '#183954', 13);
    arrow([x(distances[0]), 236], [x(distances[1]), 236], '#187476');
  }

  function eventForecastMap(rows) {
    if (rows[0][0] !== 'Surface map') return forecastRows(rows);
    text('15:00 · Surface front and radar', 24, 36);
    text('N ↑', 367, 36, '#183954', 14);
    ctx.fillStyle = '#d0e9dc';
    ctx.beginPath();
    ctx.ellipse(266, 95, 124, 27, -0.28, 0, Math.PI * 2);
    ctx.fill();
    text('Radar rainband', 245, 96, '#245b4b', 15);
    line([[105, 71], [130, 119], [154, 170], [181, 223]], '#216685', 3);
    for (const [x, y] of [[126, 112], [146, 154], [169, 199]]) {
      ctx.fillStyle = '#216685';
      ctx.beginPath();
      ctx.moveTo(x - 5, y - 7);
      ctx.lineTo(x + 17, y);
      ctx.lineTo(x + 3, y + 8);
      ctx.closePath();
      ctx.fill();
    }
    text('Cold front', 33, 213, '#216685', 15);
    arrow([283, 70], [348, 52], '#336a56');
    dot(307, 186, 7, '#8a4727');
    text('Venue', 262, 213, '#783e25', 16);
    text('Illustrative map · Not to scale', 24, 261, '#183954', 12);
  }

  function forecastProbability(rows) {
    forecastRows(rows);
    const probability = Number(rows[0][1]);
    const outcome = Number(rows[1][1]);
    if (!Number.isFinite(probability) || rows[0][0] !== 'Forecast probability') return;
    const x = value => 40 + value * 350;
    line([[x(0), 246], [x(1), 246]], '#819bad', 2);
    line([[x(probability), 246], [x(outcome), 246]], '#9bc8d2', 7);
    dot(x(probability), 246, 6, '#216685');
    dot(x(outcome), 246, 6, '#8a4727');
    text('0', x(0) - 4, 269, '#183954', 13);
    text('1', x(1) - 4, 269, '#183954', 13);
  }

  function coastalFlow(rows) {
    const land = rows[0][1];
    const water = rows[1][1];
    ctx.fillStyle = '#d5eccd';
    ctx.fillRect(213, 174, 191, 49);
    ctx.fillStyle = '#b9e0ec';
    ctx.fillRect(26, 174, 187, 49);
    text('Water ' + water, 40, 206);
    text('Land ' + land, 265, 206);
    const towardLand = rows[2][1].startsWith('Water');
    const color = rows[2][0] === 'Background wind' ? '#8a4727' : '#216685';
    arrow(towardLand ? [75, 134] : [355, 134], towardLand ? [355, 134] : [75, 134], color);
    text(rows[2][0] + ' · ' + rows[2][1], 32, 60, '#183954', 17);
    text('Low-level wind', 32, 253, '#445e71', 13);
  }

  function terrainFlow(rows) {
    ctx.fillStyle = '#dae7dc';
    ctx.beginPath();
    ctx.moveTo(25, 216);
    ctx.lineTo(133, 186);
    ctx.lineTo(215, 85);
    ctx.lineTo(291, 180);
    ctx.lineTo(405, 216);
    ctx.lineTo(405, 230);
    ctx.lineTo(25, 230);
    ctx.closePath();
    ctx.fill();
    const fromWest = rows[0][1] === 'West wind';
    arrow(fromWest ? [63, 167] : [366, 167], fromWest ? [181, 85] : [251, 85], '#216685');
    arrow(fromWest ? [247, 94] : [183, 94], fromWest ? [365, 174] : [64, 174], '#8a4727');
    text(rows[0][1] + ' · ' + rows[1][1] + ' rises first', 27, 40);
    text('West', 31, 254, '#183954', 15);
    text('East', 359, 254, '#183954', 15);
    text(rows[2][0] + ' · ' + rows[2][1], 137, 254, '#445e71', 14);
  }

  function stormStructure(rows) {
    const focus = ['Near the centre', 'Around the eye', 'Far from centre'].indexOf(rows[0][1]);
    for (const [index, radius] of [93, 55, 27].entries()) {
      dot(175, 143, radius, ['#ccdfeb', '#67afbe', '#e9f3f3'][index]);
    }
    for (const offset of [0, 2.1, 4.2]) {
      const band = Array.from({ length: 20 }, (_, index) => {
        const radius = 53 + index * 2.15;
        const angle = offset + index * 0.095;
        return [175 + radius * Math.cos(angle), 143 + radius * Math.sin(angle)];
      });
      line(band, '#357f96', 4);
    }
    const points = [175, 215, 259];
    dot(points[focus], 143, 7, '#8a4727');
    line([[points[focus], 143], [275, 143]], '#8a4727', 2);
    text(['Eye', 'Eyewall', 'Outer rainbands'][focus], 284, 148, '#183954', 16);
    text('Tropical cyclone structure', 25, 30);
    text(rows[2][0] + ' · ' + rows[2][1], 27, 260, '#183954', 15);
  }

  function stormTrack(rows) {
    const overlay = rows[0][1];
    const center = [[91, 206], [155, 168], [213, 123], [267, 76]];
    ctx.fillStyle = '#dce9f4';
    ctx.beginPath();
    [[79, 194], [139, 146], [233, 50], [292, 31], [328, 71], [268, 130], [169, 187], [96, 221]]
      .forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.closePath();
    ctx.fill();
    line(center, '#216685', 3);
    center.forEach(([x, y]) => dot(x, y, 4, '#216685'));
    if (overlay !== 'Centre track') {
      ctx.fillStyle = overlay === 'Strong-wind extent' ? '#e8a15e88' : '#58a88b77';
      ctx.beginPath();
      ctx.ellipse(287, 147, 71, 34, -0.32, 0, Math.PI * 2);
      ctx.fill();
    }
    dot(325, 152, 6, '#783e25');
    text('Port', 337, 159, '#783e25', 14);
    text('Centre track and hazard extent', 22, 30);
    text('Blue shading: possible centre positions', 22, 253, '#183954', 13);
    if (overlay !== 'Centre track') text(overlay, 307, 253, '#183954', 14);
  }

  function waterLevel(rows) {
    if (rows[0][0] === 'Inland forecast') return forecastRows(rows);
    const tide = Number.parseFloat(rows[0][1]);
    const surge = Number.parseFloat(rows[1][1]);
    const y = metres => 221 - metres * 36;
    line([[44, 221], [377, 221]], '#607787', 2);
    ctx.fillStyle = '#72b5d1';
    ctx.fillRect(79, y(tide), 135, tide * 36);
    ctx.fillStyle = '#2d789b';
    ctx.fillRect(79, y(tide + surge), 135, surge * 36);
    text('Tide plus surge', 24, 32);
    text('Water level ' + rows[2][1], 233, y(tide + surge) + 4, '#183954', 15);
    text('Tide ' + rows[0][1], 233, y(tide) + 17, '#183954', 15);
    text('Common datum', 233, 242, '#183954', 13);
  }

  function stationExposure(rows) {
    const setting = rows[0][1];
    ctx.fillStyle = '#dae9d5';
    ctx.fillRect(24, 188, 382, 33);
    if (setting === 'Sunlit wall') {
      ctx.fillStyle = '#c59171';
      ctx.fillRect(235, 60, 116, 128);
      for (const y of [87, 114, 141, 168]) line([[235, y], [351, y]], '#ab785d', 2);
      dot(80, 79, 16, '#f5b94e');
      line([[98, 88], [179, 127]], '#d29535', 2);
    } else if (setting === 'Tree shade') {
      ctx.fillStyle = '#7e6749';
      ctx.fillRect(263, 98, 15, 90);
      dot(265, 82, 50, '#7aab77');
      ctx.fillStyle = '#a4bda786';
      ctx.fillRect(173, 188, 144, 24);
    } else {
      ctx.fillStyle = '#f9fcff';
      ctx.fillRect(139, 115, 72, 30);
      for (const y of [121, 127, 133, 139]) line([[142, y], [208, y]], '#7394a8', 2);
    }
    line([[175, 137], [175, 188]], '#405c6b', 3);
    dot(175, 134, 5, '#9a4a22');
    text(setting, 24, 37);
    text('Sensor ' + rows[1][1], 25, 250, '#153d52', 16);
  }

  function soundingProfile(rows) {
    const parse = value => value.replaceAll('−', '-').split(',').map(Number);
    const x = value => 82 + (value + 5) * 13;
    const y = index => 213 - index * 47;
    for (const value of [-5, 0, 5, 10, 15, 20]) {
      line([[x(value), 65], [x(value), 213]], '#c2d2dc', 1);
      text(String(value), x(value) - 7, 234, '#183954', 12);
    }
    for (let index = 0; index < 4; index++) {
      line([[x(-5), y(index)], [x(20), y(index)]], '#c2d2dc', 1);
      text(String(index / 2), 31, y(index) + 4, '#183954', 13);
    }
    rows.slice(0, 2).forEach(([label, value], i) => {
      const color = i ? '#1b6b84' : '#a65432';
      const points = parse(value).map((temperature, index) => [x(temperature), y(index)]);
      line(points, color, 4);
      points.forEach(([pointX, pointY]) => dot(pointX, pointY, 5, color));
      text(label, 215 + i * 110, 37, color, 14);
    });
    text('Height (km)', 25, 36, '#183954', 14);
    text('Temperature (°C)', 325, 260, '#183954', 14);
  }

  function mixingLayer(rows) {
    if (rows[0][0] !== 'Mixing height') return forecastRows(rows);
    const height = Number.parseInt(rows[0][1], 10) * 0.23;
    const bottom = 214;
    ctx.fillStyle = '#d8eaf4';
    ctx.fillRect(73, bottom - height, 281, height);
    line([[73, bottom - height], [354, bottom - height]], '#216685', 3);
    line([[73, bottom], [354, bottom]], '#546c64', 3);
    for (let i = 0; i < 16; i++) {
      dot(88 + (i * 61) % 254, bottom - 6 - (i * 13) % (height - 12), 3.1, '#8a4727');
    }
    text('Equal mass, different mixing depths', 24, 34, '#183954', 17);
    text(rows[0][1] + ' · Relative concentration ' + rows[1][1], 31, 256, '#183954', 17);
  }

  function dailyAirChart(rows) {
    const times = ['08:00', '15:00', '19:00'];
    const selection = ['08:00', '15:00', '19:00'].indexOf(rows[0][1]);
    const series = [
      ['PM₂.₅ (µg/m³)', [28, 12, 15], 30, '#216685'],
      ['Ground-level ozone (ppb)', [20, 65, 38], 70, '#9a502b']
    ];
    for (const [panel, [label, values, maximum, color]] of series.entries()) {
      const left = 29 + panel * 199;
      const bottom = 203;
      text(label, left, 46, color, 14);
      line([[left, 74], [left, bottom], [left + 167, bottom]], '#8ca5b3', 2);
      text(String(maximum), left + 2, 69, '#183954', 12);
      text('0', left + 2, 219, '#183954', 12);
      values.forEach((value, index) => {
        const x = left + 20 + index * 50;
        const height = value / maximum * 115;
        ctx.fillStyle = index === selection ? color : '#b8cad5';
        ctx.fillRect(x, bottom - height, 32, height);
        text(String(value), x + 4, bottom - height - 5, '#183954', 12);
        text(times[index], x - 1, 238, '#183954', 12);
      });
    }
  }

  function particleSymbol(x, y, radius, frozen) {
    if (!frozen) {
      dot(x, y, radius, '#24799e');
      return;
    }
    for (const angle of [0, Math.PI / 3, 2 * Math.PI / 3]) {
      const dx = radius * Math.cos(angle);
      const dy = radius * Math.sin(angle);
      line([[x - dx, y - dy], [x + dx, y + dy]], '#476a98', 2);
    }
  }

  function cloudParticles(rows) {
    const value = rows[0][1];
    const warm = lesson.theme === 'warm-rain';
    const hail = lesson.theme === 'hail-growth';
    const fall = ['Falling below cloud base', 'Snow crystals', 'Fall'].includes(value);
    const growth = ['Large drops overtake', 'Droplets and ice', 'Growth'].includes(value);
    ctx.fillStyle = '#dbeaf4';
    ctx.beginPath();
    ctx.roundRect(24, 62, 382, 105, 32);
    ctx.fill();
    for (const [x, y] of [[57, 104], [102, 139], [153, 102], [218, 134], [263, 93], [340, 117], [372, 141]]) {
      particleSymbol(x, y, x % 4 + 3, !warm && (x === 153 || x === 340));
    }
    const x = growth ? 193 : 229;
    const diameter = growth || fall ? 12 : 6;
    particleSymbol(x, 95, diameter, !warm && (growth || fall || hail));
    if (fall) {
      ctx.fillStyle = '#f1e6d7';
      ctx.fillRect(25, 173, 380, 54);
      particleSymbol(x, 195, warm ? 5 : 8, hail);
      if (!(warm && value === 'Falling below cloud base')) particleSymbol(x, 218, 5, hail);
      arrow([x + 28, 116], [x + 28, 210], '#547b95');
    } else if (growth && hail) {
      arrow([287, 147], [287, 81], '#a65d37');
    } else {
      arrow([x + 22, 95], [x + 22, growth ? 145 : 121], '#547b95');
    }
    line([[25, 231], [405, 231]], '#839a8f', 2);
    text(rows[2][0] + ' · ' + rows[2][1], 25, 261, '#183954', 15);
    text(value, 25, 37, '#183954', 18);
  }

  function surfaceAir(rows) {
    if (rows[0][0] !== 'Surface temperature') return forecastRows(rows);
    compareBars([['Surface', Number.parseInt(rows[0][1], 10)], ['Air', Number.parseInt(rows[1][1], 10)]], 0, 55, 'Temperature (°C)');
    text(rows[2][1], 25, 44, '#183954', 18);
  }

  function cityNight(rows) {
    const points = ['18:00', '22:00', '02:00'];
    const selected = points.indexOf(rows[0][1]);
    const { x, y } = climateAxes([20, 23, 26, 29, 32], 'Air temperature (°C)', points);
    ctx.fillStyle = '#e5f1f5';
    ctx.fillRect(x(selected) - 21, 53, 42, 159);
    for (const [series, color, label] of [[[31, 28, 25], '#a64c28', 'City'], [[29, 23, 23], '#216685', 'Suburb']]) {
      const plot = series.map((value, index) => [x(index), y(value)]);
      line(plot, color, 3);
      plot.forEach(([pointX, pointY], index) => dot(pointX, pointY, index === selected ? 7 : 4, color));
      text(label, label === 'City' ? 250 : 316, 28, color, 15);
    }
    const difference = Number.parseInt(rows[1][1], 10) - Number.parseInt(rows[2][1], 10);
    text('City − suburb: ' + difference + '°C', 26, 263, '#183954', 15);
  }

  function snowWater(rows) {
    const snowDepth = Number.parseInt(rows[0][1], 10) * 10;
    const waterDepth = Number.parseInt(rows[2][1], 10);
    compareBars([['Snow depth', snowDepth], ['SWE', waterDepth]], 0, 350, 'Depth (mm)');
    text('Relative snow density ' + rows[1][1], 23, 34, '#183954', 17);
  }

  function runoffBalance(rows) {
    const colors = ['#357c93', '#638e61', '#a46034'];
    let left = 25;
    text('Same rainfall input: 20 mm', 25, 43, '#183954', 18);
    rows.forEach(([label, value], index) => {
      const width = Number.parseInt(value, 10) * 19;
      ctx.fillStyle = colors[index];
      ctx.fillRect(left, 106, width, 58);
      left += width;
      const x = 26 + index * 129;
      dot(x + 5, 211, 5, colors[index]);
      text(label, x + 17, 216, '#183954', 14);
      text(value, x + 17, 238, '#183954', 16);
    });
  }

  function streamChart(rows) {
    const times = ['12:00', '15:00', '18:00'];
    const focus = times.indexOf(rows[0][1]);
    const groups = [['Rainfall (mm/h)', [16, 3, 0], 20, '#296c8c'], ['Discharge (m³/s)', [25, 65, 40], 75, '#884e31']];
    for (const [panel, [label, values, maximum, color]] of groups.entries()) {
      const left = 31 + panel * 200;
      const bottom = 204;
      const x = i => left + 27 + i * 57;
      const y = value => bottom - value / maximum * 118;
      text(label, left, 40, color, 15);
      line([[left, y(maximum)], [left, bottom], [left + 165, bottom]], '#91a9b4', 2);
      text(String(maximum), left + 3, 75, '#183954', 12);
      if (panel) line(values.map((value, index) => [x(index), y(value)]), color, 3);
      values.forEach((value, i) => {
        if (panel) dot(x(i), y(value), i === focus ? 7 : 4, color);
        else {
          ctx.fillStyle = i === focus ? color : '#aac2d1';
          ctx.fillRect(x(i) - 10, y(value), 20, bottom - y(value));
          if (!value) dot(x(i), bottom, i === focus ? 5 : 3, color);
        }
        text(String(value), x(i) - 6, y(value) - 12, '#183954', 13);
        text(times[i], x(i) - 15, 231, '#183954', 12);
      });
    }
  }

  function thunderDelay(rows) {
    if (rows[0][0] !== 'Delay') return forecastRows(rows);
    const delay = Number.parseInt(rows[0][1], 10);
    const x = seconds => 45 + seconds * 36;
    text('Arrival of flash and thunder', 25, 41);
    line([[x(0), 155], [x(9), 155]], '#829aa9', 2);
    for (const seconds of [0, 3, 6, 9]) {
      line([[x(seconds), 148], [x(seconds), 162]], '#829aa9', 2);
      text(seconds + ' s', x(seconds) - 8, 185, '#183954', 13);
    }
    line([[x(0), 155], [x(delay), 155]], '#679dbc', 5);
    dot(x(0), 155, 8, '#b58029');
    dot(x(delay), 155, 8, '#216685');
    text('Flash', x(0), 122, '#855622', 17);
    text('Thunder', Math.min(x(delay) - 17, 350), 122, '#183954', 17);
    text('Approx. ' + rows[2][1], 25, 241, '#183954', 18);
  }

  function downdraftFlow(rows) {
    const stage = rows[0][1];
    ctx.fillStyle = '#d7e8f2';
    for (const [x, y, radius] of [[136, 95, 32], [180, 78, 45], [230, 78, 49], [281, 94, 34]]) {
      dot(x, y, radius, '#c1dce8');
    }
    line([[28, 210], [402, 210]], '#5b7567', 4);
    arrow([217, 98], [217, 193], '#216685');
    if (stage !== 'Downdraft') {
      arrow([210, 196], [89, 197], '#8a4727');
      arrow([225, 196], [stage === 'Spreading out' ? 335 : 374, 197], '#8a4727');
    }
    if (stage === 'Gust front') {
      line([[369, 164], [369, 216]], '#8a4727', 2);
      text('Wind shift', 299, 154, '#783e25', 14);
    }
    text(stage, 27, 37);
    text(rows[2][0] + ' · ' + rows[2][1], 27, 255, '#183954', 15);
  }

  function radialFlow(rows) {
    if (rows[1][0] !== 'Left') return forecastRows(rows);
    const values = rows.slice(1).map(([, value]) => Number.parseInt(value.replace('−', '-'), 10));
    text('Velocity relative to the radar', 25, 33);
    const centre = [218, 213];
    dot(...centre, 11, '#526b7c');
    text('Radar', 191, 252, '#183954', 15);
    values.forEach((value, index) => {
      const point = [index ? 282 : 154, 94];
      const close = [index ? 255 : 181, 146];
      const color = value < 0 ? '#216685' : '#a55833';
      line([centre, point], '#b7cad5', 1);
      arrow(value < 0 ? point : close, value < 0 ? close : point, color);
      text(rows[index + 1][1], point[0] - 29, 73, color, 16);
    });
  }

  function seaWaves(rows) {
    const drawWave = (periods, center, color) => {
      const points = Array.from({ length: 181 }, (_, index) => {
        const time = index * 24 / 180;
        const height = periods.reduce((sum, period) => sum + Math.sin(time * 2 * Math.PI / period), 0);
        return [41 + time * 14, center - height * 24];
      });
      line(points, color, 3);
    };
    const periods = rows[0][0] === 'Local wind waves' ? [5, 12] : [Number.parseInt(rows[1][1], 10)];
    text('Water surface at the buoy', 24, 37);
    line([[41, 145], [377, 145]], '#8da6b6', 1.5);
    drawWave(periods, 145, '#24718e');
    for (const time of [0, 6, 12, 18, 24]) {
      const x = 41 + time * 14;
      line([[x, 203], [x, 211]], '#8da6b6', 2);
      text(time + ' s', x - 8, 231, '#183954', 12);
    }
    text(periods.length === 2 ? 'Combined 5 s and 12 s components' : periods[0] + ' s wave component',
      24, 263, '#183954', 15);
  }

  function buoyHeights(rows) {
    const samples = [0.6, 1.2, 0.8, 1.8, 0.7, 2.0, 1.1, 1.5, 2.4, 1.3, 3.0, 1.2];
    const { x, y } = climateAxes([0, 1, 2, 3], 'Individual wave height (m)', samples.map((_, i) => i + 1));
    const selected = rows[0][0] !== 'Sample size';
    samples.forEach((height, i) => {
      ctx.fillStyle = selected && height >= 1.8 ? '#216685' : '#aec5d3';
      ctx.fillRect(x(i) - 8, y(height), 16, y(0) - y(height));
    });
    if (rows[0][0] === 'Significant wave height') {
      line([[60, y(2.3)], [401, y(2.3)]], '#a25734', 2.5);
      text('2.3 m', 340, y(2.3) - 7, '#873f22', 14);
    }
    text(selected ? 'Highest four waves highlighted' : 'Illustrative sample: 12 waves', 26, 260, '#183954', 14);
  }

  function marineHistory(rows) {
    const choice = ['28 km/h', '12 km/h', '8 km/h'].indexOf(rows[0][1]);
    const variables = [
      ['Wind speed (km/h)', [28, 12, 8], 30, '#216685'],
      ['Sig. height (m)', [1.8, 2.4, 1.7], 3, '#536b91'],
      ['Period (s)', [5, 12, 12], 15, '#8e512f']
    ];
    for (const [index, [label, values, max, color]] of variables.entries()) {
      const left = 18 + index * 137;
      const y = value => 200 - value / max * 120;
      text(label, left + 4, 42, color, 13);
      text(String(max), left, 75, '#183954', 12);
      line([[left, 80], [left, 200], [left + 122, 200]], '#91a9b4', 1.5);
      values.forEach((value, i) => {
        const x = left + 20 + i * 34;
        ctx.fillStyle = i === choice ? color : '#b8cad5';
        ctx.fillRect(x, y(value), 25, 200 - y(value));
        text(String(value), x + 1, y(value) - 7, '#183954', 12);
        text([8, 14, 20][i] + ':00', x - 2, 224, '#183954', 11);
      });
    }
  }

  function solpoStart(rows) {
    if (rows[0][0] !== 'Source') return forecastRows(rows);
    text('09:00 Solpo surface analysis', 24, 40);
    ctx.fillStyle = '#e8efe3';
    ctx.fillRect(238, 60, 164, 159);
    ctx.fillStyle = '#deeff6';
    ctx.fillRect(26, 60, 212, 159);
    line([[115, 75], [142, 138], [180, 207]], '#216685', 4);
    for (const [x, y] of [[135, 122], [154, 155], [174, 192]]) {
      ctx.fillStyle = '#216685';
      ctx.beginPath();
      ctx.moveTo(x - 6, y - 7);
      ctx.lineTo(x + 16, y);
      ctx.lineTo(x + 1, y + 11);
      ctx.fill();
    }
    dot(295, 147, 7, '#8a4727');
    text('Solpo', 310, 153, '#783e25', 17);
    text('Cold front', 44, 93, '#216685', 15);
    text('West', 36, 246, '#183954', 14);
    text('East', 364, 246, '#183954', 14);
  }

  function solpoRevision(rows) {
    if (rows[0][0] === 'Previous position') return movingRain(rows.map(([label, value], index) =>
      [index < 2 ? label + ' distance' : label, value]));
    text('14:15 · Rainband turns north', 24, 36);
    ctx.fillStyle = '#d5eae4';
    ctx.beginPath();
    ctx.ellipse(238, 108, 123, 34, -0.41, 0, Math.PI * 2);
    ctx.fill();
    arrow([204, 111], [321, 67], '#287565');
    text('Radar rainband', 99, 118, '#245b4b', 15);
    dot(318, 190, 7, '#8a4727');
    text('Solpo · Still 0 mm', 213, 222, '#783e25', 16);
    text('Illustrative map · Not to scale', 24, 260, '#183954', 13);
  }

  function solpoVerify(rows) {
    if (rows[0][0] !== 'Event') return forecastRows(rows);
    const left = 52;
    const width = 339;
    const x = minutes => left + minutes * width / 180;
    text('Event and forecast windows', 24, 40);
    line([[x(0), 90], [x(120), 90]], '#287565', 14);
    text('Event', 26, 73, '#205e52', 15);
    line([[x(0), 151], [x(180), 151]], '#377396', 14);
    text('Forecast', 26, 133, '#216685', 15);
    line([[x(125), 73], [x(125), 162]], '#8a4727', 2);
    dot(x(125), 151, 7, '#8a4727');
    text('17:05 first rain', x(125) - 63, 188, '#783e25', 15);
    for (const minutes of [0, 60, 120, 180]) {
      text(15 + minutes / 60 + ':00', x(minutes) - 13, 238, '#183954', 13);
    }
  }

  function climateAxes(ticks, unit, xLabels) {
    const left = 62;
    const top = 52;
    const width = 342;
    const height = 161;
    const min = ticks[0];
    const max = ticks.at(-1);
    const x = index => left + (index + 0.5) * width / xLabels.length;
    const y = value => top + (max - value) * height / (max - min);
    for (const value of ticks) {
      const baseline = value === 0 ? '#607787' : '#b5c9d3';
      line([[left, y(value)], [left + width, y(value)]], baseline, value === 0 ? 2 : 1);
      text(String(value), 27, y(value) + 4, '#183954', 12);
    }
    xLabels.forEach((label, index) => text(String(label), x(index) - 6, 234, '#183954', 12));
    text(unit, 25, 28, '#183954', 15);
    return { x, y };
  }

  function serveTarget([stage]) {
    teamCourt(61, 228);
    const receivers = [[108, 163], [215, 159], [320, 167]];
    receivers.forEach(([x, y], index) => player('R' + (index + 1), x, y));
    const targets = [[161, 161], [217, 102], [321, 210]];
    const target = targets[stage];
    player('S', 215, 32, '#526e77');
    arrow([215, 51], target, '#984c28');
    dot(...target, 6, '#984c28');
    text(['중앙 심', '짧은 앞 공간', '깊은 오른쪽'][stage], 54, 255, '#183954', 15);
  }

  function receiveShift([stage]) {
    teamCourt(54, 234);
    const rows = [
      [[106, 162], [213, 160], [320, 162]],
      [[106, 163], [208, 148], [320, 205]],
      [[105, 182], [210, 113], [320, 183]]
    ];
    rows[stage].forEach(([x, y], index) => player('R' + (index + 1), x, y));
    if (stage !== 0) {
      const index = stage === 1 ? 2 : 1;
      arrow(rows[0][index], rows[stage][index], '#a35631');
    }
    arrow([359, 218], [276, 78], '#367e70');
    text('세터 이동', 293, 262, '#285f55', 14);
    text(['균형', '깊은 공 보완', '짧은 공 보완'][stage], 49, 262, '#183954', 15);
  }

  function serveResults([stage, inside, pressure, errors]) {
    text(['중앙 심 A', '깊은 오른쪽 B', '상대 조정 후 B'][stage], 25, 34);
    const values = [pressure, inside - pressure, errors];
    const colors = ['#246782', '#86aa8c', '#ab6440'];
    let left = 31;
    values.forEach((value, i) => {
      const width = value * 36.8;
      ctx.fillStyle = colors[i];
      ctx.fillRect(left, 87, width, 62);
      if (value) text(String(value), left + width / 2 - 5, 123, '#fff', 17);
      left += width;
      dot(42, 180 + i * 24, 5, colors[i]);
      text(['압박을 만든 인코트', '그 밖의 인코트', '서브 실책'][i], 57, 185 + i * 24, '#183954', 13);
    });
    text('총 10회', 334, 240, '#183954', 14);
  }

  function rotationOptions([stage]) {
    teamCourt(58, 232);
    const positions = stage === 1 ? [[103, 91, 'H'], [215, 91, 'M'], [316, 91, 'S']] :
      [[103, 90, 'H'], [215, 90, 'M'], [318, 90, 'O'], [324, 191, 'S']];
    positions.forEach(([x, y, name]) => player(name, x, y, name === 'S' ? '#387a63' : '#194e69'));
    const setAt = stage === 2 ? [253, 158] : [268, 119];
    if (stage !== 1) arrow([322, 171], setAt, '#387a63');
    dot(...setAt, 5, '#9b522e');
    const options = stage === 2 ? [[103, 111]] : stage === 1 ? [[103, 111], [215, 112], [281, 190]] :
      [[103, 112], [215, 111], [318, 110]];
    options.forEach(target => arrow(setAt, target, '#9b522e'));
    text(['전위 후보 셋', '전위 후보 둘 · 후위도 검토', '높은 바깥 공'][stage], 49, 261, '#183954', 15);
  }

  function blockRead([stage]) {
    teamCourt(104, 231);
    teamCourt(104, 51);
    for (const [x, name] of [[104, 'H'], [213, 'M'], [318, 'O']]) player(name, x, 72, '#476f62');
    player('B', 107, 128);
    player('B', 217, 128);
    const targets = [[211, 105], [150, 128], [222, 90]];
    const endpoint = targets[stage];
    arrow([219, 144], endpoint, '#9b522e');
    dot(stage === 1 ? 110 : stage === 2 ? 320 : 214, 94, 5, '#9b522e');
    text(['중앙 위협 읽기', '블록을 핀 쪽으로 닫기', '중앙 커밋 뒤 핀의 공간'][stage], 49, 258, '#183954', 15);
  }

  function rotationPlans([stage]) {
    teamCourt(54, 232);
    player('H', 110, 88);
    player('M', 215, 88);
    player('S', 315, stage === 2 ? 190 : 132, '#387a63');
    if (stage === 2) player('T', 236, 137, '#387a63');
    const route = stage === 0 ? [[315, 132], [215, 108]] : stage === 1 ? [[312, 151], [110, 109]] : [[315, 190], [236, 137], [110, 108]];
    route.slice(1).forEach((target, index) => arrow(route[index], target, '#9b522e'));
    if (stage !== 0) {
      player('C', 161, 151, '#526b7c');
      player('C', 122, 203, '#526b7c');
    }
    text(['목표 패스와 중앙 후보', '높은 바깥 공 · C는 커버', 'S 첫 터치 → T가 연결'][stage], 49, 262, '#183954', 15);
  }

  function rallyFrames([stage]) {
    teamCourt(116, 235);
    teamCourt(116, 45);
    player('R', 192, 193, '#216685');
    player('S', 249, 143, '#216685');
    player('H', 111, 145, '#216685');
    player('D', 147, 79, '#8c5638');
    const routes = [
      [[192, 176], [249, 154]],
      [[238, 143], [109, 144], [148, 94]],
      [[162, 88], [217, 173], [337, 78]]
    ];
    routes[stage].slice(1).forEach((target, i) => arrow(routes[stage][i], target, '#11706b'));
    if (stage === 2) dot(337, 78, 6, '#9b522e');
    text(['첫 패스 · 목표 도착', '첫 공격 · 랠리 계속', '최종 득점 · 사이드아웃 성공'][stage], 49, 262, '#183954', 15);
  }

  function metricBars(values, labels, colors, total, title) {
    const left = 103;
    const width = 287;
    text(title, 24, 39);
    values.forEach((value, index) => {
      const y = 78 + index * 57;
      text(labels[index], 25, y + 19, '#183954', 14);
      ctx.fillStyle = '#deebf1';
      ctx.fillRect(left, y, width, 24);
      ctx.fillStyle = colors[index];
      ctx.fillRect(left, y, value / total * width, 24);
      text(value + ' / ' + total, left, y + 43, '#183954', 14);
    });
  }

  function sideoutCompare([stage, won, total]) {
    metricBars([won, total - won], ['승리', '패배'], ['#216685', '#a7613f'], total,
      ['세트 1', '세트 2', '두 세트 합산'][stage]);
    text('사이드아웃률 ' + Math.round(won / total * 100) + '%', 24, 255, '#183954', 17);
  }

  function contextualAttack([stage, kills, errors, continues]) {
    const attempts = kills + errors + continues;
    metricBars([kills, errors, continues], ['킬', '실책', '계속'], ['#216685', '#a7613f', '#538169'], attempts,
      ['목표 패스', '네트에서 먼 패스', '두 조건 합산'][stage]);
    text('효율 ' + ((kills - errors) / attempts).toFixed(3), 253, 264, '#183954', 16);
  }

  function scoutRoutes([stage, left, middle, right]) {
    teamCourt(56, 230);
    player('S', 214, 157, '#39765f');
    const labels = [[105, '왼쪽', left], [213, '중앙', middle], [321, '오른쪽', right]];
    labels.forEach(([x, label, count]) => {
      line([[214, 139], [x, 96]], '#226884', 2 + count * 0.52);
      dot(x, 95, 5, '#226884');
      text(label + ' ' + count, x - 24, 81, '#183954', 13);
    });
    text(['어려운 패스', '목표 패스', '두 조건 합산'][stage] + ' · ' + (left + middle + right) + '회',
      50, 258, '#183954', 15);
  }

  function timeoutCourt([stage]) {
    teamCourt(115, 235);
    teamCourt(115, 45);
    player('H', 108, 83, '#8c5638');
    player('M', 213, 82, '#8c5638');
    player('B', 110, 139, '#216685');
    player('B', stage === 1 ? 153 : 220, 139, '#216685');
    if (stage < 2) {
      arrow([217, 173], [stage ? 155 : 190, 151], '#26766b');
      line([[127, 122], [stage ? 136 : 202, 122]], '#a45d3d', stage ? 2 : 4);
    } else {
      arrow([222, 169], [213, 153], '#26766b');
      arrow([223, 171], [315, 146], '#26766b');
    }
    text(['늦은 합류', '핀과 미들이 닫는 위치', '목표 패스라면 중앙과 반대쪽 읽기'][stage],
      49, 262, '#183954', 15);
  }

  function matchBeforeAfter([stage, closed, won, total]) {
    const left = 133;
    const width = 265;
    text(['조정 전', '조정 후', '전후 비교'][stage], 24, 42);
    for (const [index, [label, value, color]] of [['블록 닫힘', closed, '#216685'], ['랠리 승리', won, '#45806b']].entries()) {
      const y = 87 + index * 75;
      text(label, 24, y + 20, '#183954', 15);
      ctx.fillStyle = '#deebf1';
      ctx.fillRect(left, y, width, 29);
      ctx.fillStyle = color;
      ctx.fillRect(left, y, value / total * width, 29);
      if (stage === 2) {
        const old = left + 2 / total * width;
        line([[old, y - 7], [old, y + 35]], '#a05b39', 2.5);
      }
      text(value + ' / ' + total, left, y + 53, '#183954', 14);
    }
    if (stage === 2) text('갈색 선 · 조정 전 결과', 24, 251, '#783e25', 14);
  }

  function drawAnatomyDiagram([stage]) {
    ctx.fillStyle = '#eff8f7';
    ctx.fillRect(0, 0, 430, 280);
    if (lesson.theme === 'organelles-pathways') {
      ctx.fillStyle = '#d5eae8';
      ctx.beginPath();
      ctx.roundRect(24, 46, 382, 168, 52);
      ctx.fill();
      text('Cytoplasm', 44, 79);
      ['Rough ER', 'Golgi apparatus', 'Membrane'].forEach((label, index) => {
        const x = 78 + index * 132;
        dot(x, 135, 25, index === stage ? '#753f86' : '#88b8bb');
        if (index < 2) text('→', x + 53, 141);
        text(label, x - (index === 1 ? 57 : 40), 182, '#193c48', 14);
      });
      text(['Protein enters ER', 'Protein is sorted', 'Protein is released'][stage], 44, 248);
      return;
    }
    text('Lumen', 28, 41);
    text('Basement membrane', 28, 238);
    line([[28, 210], [402, 210]], '#315760', 4);
    const layers = stage === 2 ? [[188, 19], [162, 25], [145, 16]] : [[stage === 0 ? 180 : 116, stage === 0 ? 27 : 91]];
    layers.forEach(([y, height], row) => {
      for (let x = 32; x <= 352; x += 53) {
        ctx.beginPath();
        ctx.fillStyle = row % 2 ? '#bba0d5' : '#9ad5d0';
        ctx.roundRect(x, y, 48, height, 7);
        ctx.fill();
        dot(x + 24, y + height * .6, 4, '#425375');
        if (stage === 1) {
          for (let tip = x + 5; tip < x + 46; tip += 7) line([[tip, y], [tip, y - 9]], '#176578', 2);
        }
      }
    });
    text(['Simple squamous', 'Simple columnar · microvilli', 'Stratified squamous'][stage], 28, 269);
  }

  function drawAnatomyComparison(values) {
    const left = 139;
    const width = 248;
    const palette = ['#176578', '#753f86', '#81551f'];
    ctx.fillStyle = '#eff8f7';
    ctx.fillRect(0, 0, 430, 280);
    text(lesson.axis, 24, 31, '#193c48', 18);
    for (let tick = 0; tick <= 4; tick++) {
      const x = left + tick * width / 4;
      line([[x, 62], [x, 211]], '#bddbd8', 1);
      text(String(lesson.max * tick / 4), x - 6, 236, '#315760', 14);
    }
    values.forEach(([label, value], index) => {
      const y = values.length > 2 ? 67 + index * 47 : 85 + index * 74;
      const length = width * value / lesson.max;
      text(label, 20, y + 21, '#193c48', 16);
      ctx.fillStyle = palette[index];
      ctx.beginPath();
      if (length > 0) ctx.roundRect(left, y, length, 35, 8);
      ctx.fill();
      text(String(value), left + length + 7, y + 23, '#193c48', 16);
    });
  }

  const draw = {
    'rally-coding': rallyFrames,
    'metric-denominators': sideoutCompare,
    'attack-context': contextualAttack,
    'scout-pattern': scoutRoutes,
    'timeout-adjust': timeoutCourt,
    'match-review': matchBeforeAfter,
    'serve-target': serveTarget,
    'receive-adjust': receiveShift,
    'serve-receive-match': serveResults,
    'rotation-options': rotationOptions,
    'block-reading': blockRead,
    'rotation-match-plan': rotationPlans,
    'wind-wave-swell': seaWaves,
    'buoy-wave-report': buoyHeights,
    'marine-report': marineHistory,
    'final-first-brief': solpoStart,
    'final-revise': solpoRevision,
    'final-verify': solpoVerify,
    'snow-water': snowWater,
    'runoff-paths': runoffBalance,
    'stream-rise': streamChart,
    'lightning-thunder': thunderDelay,
    'storm-outflow': downdraftFlow,
    'radial-rotation': radialFlow,
    'warm-rain': cloudParticles,
    'ice-growth': cloudParticles,
    'hail-growth': cloudParticles,
    'surface-air-heat': surfaceAir,
    'urban-night': cityNight,
    'city-heat-audit': forecastRows,
    'station-exposure': stationExposure,
    sounding: soundingProfile,
    'observation-qc': forecastRows,
    'mixing-layer': mixingLayer,
    'particle-transport': forecastRows,
    'ozone-daily': dailyAirChart,
    'sea-breeze': coastalFlow,
    'rain-shadow': terrainFlow,
    'local-forecast': forecastRows,
    'tropical-structure': stormStructure,
    'track-cone': stormTrack,
    'surge-rain': waterLevel,
    'forecast-clock': forecastClock,
    'rain-arrival': movingRain,
    'point-area': forecastRows,
    'forecast-brief': eventForecastMap,
    'forecast-errors': forecastRows,
    'rain-table': forecastRows,
    'probability-score': forecastProbability,
    'forecast-audit': forecastRows,
    normals([normal, observed]) {
      compareBars([['Normal', normal], ['Observed', observed]], 0, 25, 'Air temperature (°C)');
      const difference = observed - normal;
      text('Observed − normal = ' + (difference >= 0 ? '+' : '−') + Math.abs(difference) + '°C', 20, 263);
    },
    'climate-graph'(values) {
      const months = values.map((_, index) => index + 1);
      const { x, y } = climateAxes([0, 25, 50, 75, 100], 'Monthly precipitation (mm)', months);
      ctx.fillStyle = '#216685';
      values.forEach((value, index) => ctx.fillRect(x(index) - 9, y(value), 18, y(0) - y(value)));
      text('Month', 394, 255, '#183954', 13);
    },
    'climate-trend'([start, end]) {
      const values = [-0.3, 0.1, -0.4, 0.2, -0.3, 0.1, -0.2, 0.4, 0.4, 0.8, 0.5, 0.2];
      const years = values.map((_, index) => index + 1);
      const { x, y } = climateAxes([-0.5, 0, 0.5, 1], 'Annual anomaly (°C)', years);
      const points = values.map((value, index) => [x(index), y(value)]);
      line(points, '#a3b7c2', 2);
      line(points.slice(start, end + 1), '#125b78', 3);
      points.forEach(([pointX, pointY], index) =>
        dot(pointX, pointY, 4, index >= start && index <= end ? '#125b78' : '#a3b7c2'));
      text('Year', 331, 255, '#183954', 13);
    },
    enso(values) {
      const colors = ['#216685', '#5e737d', '#8a4727'];
      const labels = ['Below', 'Near', 'Above'];
      let left = 28;
      values.forEach((value, index) => {
        const width = value * 3.74;
        ctx.fillStyle = colors[index];
        ctx.fillRect(left, 105, width, 70);
        ctx.save();
        ctx.textAlign = 'center';
        text(labels[index], left + width / 2, 133, '#fff', 15);
        text(value + '%', left + width / 2, 158, '#fff', 18);
        ctx.restore();
        left += width;
      });
      text('Seasonal temperature probabilities', 28, 73);
    },
    'winter-precip'(temperatures) {
      const x = temperature => 257 + temperature * 13;
      const y = index => 220 - index * 56;
      ctx.fillStyle = '#e5f2fa';
      ctx.fillRect(98, 46, 159, 174);
      ctx.fillStyle = '#f9e8d8';
      ctx.fillRect(257, 46, 117, 174);
      line([[x(0), 46], [x(0), 220]], '#496677', 2);
      line([[98, 220], [374, 220]], '#496677', 2);
      text('Height ↑', 20, 39, '#183954', 14);
      text('Surface', 38, 224, '#183954', 14);
      text('Cloud', 38, 57, '#183954', 14);
      for (const value of [-10, -5, 0, 5]) text(String(value), x(value) - 8, 240, '#183954', 13);
      text('Temperature (°C)', 317, 264, '#183954', 13);
      const points = temperatures.map((temperature, index) => [x(temperature), y(index)]);
      line(points, '#205779', 4);
      points.forEach(([pointX, pointY]) => dot(pointX, pointY, 5, '#205779'));
    },
    fog([temperature, dew, visibility]) {
      text('Temperature and dew point', 20, 40);
      compareBars([['Temperature', temperature], ['Dew point', dew]], 0, 15, 'Temperature (°C)');
      text('Observed visibility: ' + visibility + ' km', 20, 262, '#183954', 17);
    },
    gusts([average, gust]) {
      text('Same observation interval', 20, 40);
      compareBars([['Mean wind', average], ['Peak gust', gust]], 0, 75, 'Wind speed (km/h)');
    },
    'hazard-briefing'([hour, visibility, gust, precipitation]) {
      text(hour + ':00 · Example observations', 24, 43);
      for (const [index, [label, value]] of [['Visibility', visibility + ' km'], ['Precipitation', precipitation], ['Peak gust', gust + ' km/h']].entries()) {
        const y = 68 + index * 60;
        ctx.fillStyle = index % 2 ? '#f9e8d8' : '#e4f2f8';
        ctx.fillRect(24, y, 382, 47);
        text(label, 38, y + 30);
        text(value, 192, y + 30);
      }
    },
    setter([stage]) {
      teamCourt(48, 229);
      text('네트', 191, 34);
      player('H', 104, 93);
      player('H', 205, 93);
      if (stage) player('H', 311, 93);
      if (stage === 0) player('S', 310, 122, '#963e24');
      else if (stage === 1) player('S', 311, 190, '#963e24');
      else {
        player('S', 291, 141, '#963e24');
        arrow([323, 195], [302, 159], '#963e24');
      }
      text(stage === 0 ? '전위 후보 2명' : '전위 후보 3명', 48, 260);
      if (stage === 2) text('S는 후위 유지', 233, 260, '#963e24');
    },
    defense([stage]) {
      teamCourt(51, 229);
      text('상대 공격', 50, 32);
      const blockX = stage === 0 ? 91 : 160;
      const deepX = stage === 0 ? 297 : 106;
      player('B', blockX, 78, '#8b3c46');
      arrow([blockX, 97], [blockX + 5, 137], '#963e45');
      player('D', deepX, 190, '#1d666d');
      if (stage === 2) {
        player('D', 226, 123, '#1d666d');
        arrow([249, 169], [237, 140], '#1d666d');
      }
      text(stage === 0 ? '라인 블록 · 대각선 수비' : stage === 1 ? '대각선 블록 · 라인 수비' : '짧은 공과 깊은 공 분담', 45, 260);
    },
    transition([stage]) {
      teamCourt(49, 237);
      player('H', 92, 103);
      if (stage === 0) {
        player('H', 177, 89);
        player('S', 267, 115, '#903e24');
        player('D', 316, 193, '#1a6066');
        arrow([300, 181], [279, 131], '#903e24');
        arrow([250, 113], [193, 92], '#1a6066');
        arrow([245, 125], [115, 111], '#1a6066');
      } else if (stage === 1) {
        player('S', 308, 192, '#903e24');
        player('D', 219, 152, '#1a6066');
        arrow([238, 163], [289, 185], '#903e24');
        arrow([286, 183], [108, 111], '#1a6066');
      } else {
        player('S', 316, 186, '#903e24');
        player('T', 234, 108, '#277366');
        arrow([298, 176], [247, 125], '#903e24');
        arrow([213, 111], [113, 104], '#1a6066');
      }
      text(['여러 공격 후보','높은 바깥쪽 토스','T가 두 번째 공을 연결'][stage], 47, 266);
    },
    efficiency([kills, errors, continued, result]) {
      text('공격 기록 · 전체 10시도', 25, 39);
      const values = [['K 득점', kills, '#26786d'], ['E 실책', errors, '#9c3e2a'], ['C 계속', continued, '#275c86']];
      values.forEach(([label, number, color], index) => {
        const y = 88 + index * 44;
        text(label, 25, y, color);
        ctx.fillStyle = '#fff';
        ctx.fillRect(115, y - 17, 215, 21);
        ctx.fillStyle = color;
        ctx.fillRect(115, y - 17, number * 21.5, 21);
        text(String(number), 352, y, color);
      });
      text('효율 = (' + kills + ' − ' + errors + ') ÷ 10', 25, 233);
      text(result, 315, 234, '#194e69', 23);
    },
    rotation([stage]) {
      teamCourt(56, 244);
      text('네트', 190, 37);
      const names = stage === 0 ? ['A', 'B', 'C', 'D', 'E', 'F'] : ['D', 'A', 'B', 'E', 'F', 'C'];
      const slots = [4, 3, 2, 5, 6, 1];
      for (let index = 0; index < slots.length; index++) {
        const x = 108 + (index % 3) * 106;
        const y = index < 3 ? 103 : 194;
        text(String(slots[index]) + '번', x - 13, y - 21, '#385467', 14);
        player(names[index], x, y, names[index] === 'C' ? '#a34421' : '#194e69');
      }
      text(stage ? 'C · 다음 서버' : '상대 서브 · 우리 리시브', 49, 270);
    },
    receive([stage]) {
      teamCourt(43, 246);
      const pass = [215, 88];
      const targets = [[211, 144], [321, 226], [167, 186]];
      for (const [name, x] of [['P1', 105], ['P2', 215], ['P3', 324]]) player(name, x, 184);
      player('T', pass[0], pass[1], '#267366');
      const target = targets[stage];
      dot(target[0], target[1], 9, '#e18f38');
      arrow([target[0] + 9, target[1] - 8], [pass[0] + 12, pass[1] + 9], '#a04425');
      text('주황색 · 서브 도착 위치', 49, 273);
    },
    attack([stage]) {
      teamCourt(218, 45);
      text('상대 코트', 48, 31);
      player('B', stage === 0 ? 86 : stage === 1 ? 161 : 128, 196, '#883b3f');
      player('D', stage === 1 ? 308 : 137, 102, '#883b3f');
      if (stage < 2) player('D', stage === 0 ? 194 : 242, 110, '#883b3f');
      const hitter = stage === 2 ? [112, 260] : [98, 247];
      const target = stage === 0 ? [317, 70] : stage === 1 ? [74, 64] : [223, 64];
      player('A', hitter[0], hitter[1]);
      arrow([hitter[0] + 9, hitter[1] - 8], target, '#1e7373');
      text(stage === 0 ? '크로스 후보' : stage === 1 ? '라인 후보' : '깊은 중앙 후보', 231, 256);
    },
    rallies([stage]) {
      if (stage === 2) {
        text('우리의 사이드아웃률', 28, 43);
        for (const [label, y] of [['3 / 5  =  60%', 115], ['6 / 10 =  60%', 208]]) {
          ctx.fillStyle = '#fff';
          ctx.fillRect(28, y + 12, 365, 22);
          ctx.fillStyle = '#23777c';
          ctx.fillRect(28, y + 12, 219, 22);
          text(label, 28, y);
        }
        return;
      }
      const records = [['우리','승'],['상대','승'],['상대','패'],['우리','패'],
        ['상대','승'],['상대','패'],['우리','패'],['상대','승']];
      text('서브 팀 / 우리 팀 결과', 28, 33);
      records.forEach(([server, result], index) => {
        if (stage && server === '우리') return;
        const x = 30 + index % 4 * 98;
        const y = 61 + Math.floor(index / 4) * 95;
        ctx.fillStyle = result === '승' ? '#c3e5d8' : '#e8d1d0';
        ctx.fillRect(x, y, 89, 70);
        text(String(index + 1) + ' · ' + server, x + 8, y + 26, '#183954', 14);
        text(result, x + 10, y + 53, '#183954', 16);
      });
      text(stage ? '상대 서브 5번 · 우리 팀 3승' : '전체 8랠리', 28, 268);
    },
    circulation([cell]) {
      const x = [42, 156, 270, 384];
      const names = ['Hadley', 'Ferrel', 'Polar'];
      text('Mean Northern Hemisphere circulation', 24, 35);
      line([[42, 214], [385, 214]], '#42677e');
      for (let index = 0; index < 3; index++) {
        const left = x[index] + 10;
        const right = x[index + 1] - 10;
        const color = index === cell ? '#186b80' : '#7595a4';
        const rise = index === 1 ? right : left;
        const sink = index === 1 ? left : right;
        arrow([rise, 166], [rise, 107], color);
        arrow([rise, 91], [sink, 91], color);
        arrow([sink, 108], [sink, 167], color);
        arrow([sink, 181], [rise, 181], color);
        text(names[index], left, 65, color, 15);
      }
      for (let index = 0; index < x.length; index++) text(index * 30 + '°', x[index] - 6, 244);
    },
    jet([shape]) {
      const center = shape === 1 ? 201 : shape === 2 ? 71 : 134;
      text('North ↑', 25, 34);
      text('W', 31, 247);
      text('E', 374, 247);
      ctx.strokeStyle = '#aad1e8';
      ctx.lineWidth = 2;
      for (const y of [75, 133, 191]) line([[36, y], [391, y]], '#aac9dc', 1);
      ctx.beginPath();
      ctx.moveTo(38, 134);
      ctx.bezierCurveTo(110, 134, 110, center, 216, center);
      ctx.bezierCurveTo(316, center, 321, 134, 365, 134);
      ctx.strokeStyle = '#286287';
      ctx.lineWidth = 9;
      ctx.stroke();
      arrow([351, 134], [391, 134], '#286287');
      text(shape === 1 ? 'Trough' : shape === 2 ? 'Ridge' : 'West to east', 118, 255);
    },
    cyclone([stage]) {
      text('North ↑', 27, 37);
      text('L', 209, 91, '#9e352c', 34);
      if (stage === 0) {
        line([[30, 179], [105, 165], [178, 105], [239, 101], [310, 147], [400, 161]], '#65788b', 5);
        text('Frontal wave', 139, 218);
        return;
      }
      const junction = stage === 2 ? [272, 126] : [225, 103];
      line([[69, 220], [125, 184], [180, 152], junction], '#19629b', 5);
      line([junction, [337, 146], [405, 154]], '#ab3736', 5);
      for (const [x, y] of [[104, 197], [156, 168], [199, 145]]) {
        filled([[x - 6, y + 4], [x + 15, y + 8], [x + 7, y - 4]], '#19629b');
      }
      for (const [x, y] of [[317, 140], [361, 148], [391, 152]]) {
        ctx.fillStyle = '#ab3736';
        ctx.beginPath();
        ctx.arc(x, y, 9, Math.PI, 2 * Math.PI);
        ctx.fill();
      }
      if (stage === 2) {
        line([[226, 97], [248, 105], junction], '#704187', 5);
        filled([[231, 99], [242, 91], [245, 106]], '#704187');
        ctx.fillStyle = '#704187';
        ctx.beginPath();
        ctx.arc(256, 113, 8, Math.PI, 2 * Math.PI);
        ctx.fill();
        text('Occluded front', 278, 79, '#704187');
      }
      text('Warm air', 251, 222, '#963b2c');
    },
    case([stage]) {
      text('W', 25, 36);
      text('E →', 357, 36);
      const station = 325;
      dot(station, 135, 13, '#fff');
      text('A', station - 6, 141);
      if (stage === 0) {
        line([[164, 75], [125, 214]], '#185e9e', 5);
        for (const [x, y] of [[158, 99], [144, 147], [133, 185]]) {
          filled([[x, y - 8], [x + 19, y + 3], [x - 4, y + 10]], '#185e9e');
        }
        text('Cold front', 49, 246, '#185e9e');
        return;
      }
      if (stage === 1) {
        for (const [center, color] of [[108, '#c6dbad'], [199, '#79b777']]) {
          ctx.beginPath();
          ctx.fillStyle = color;
          ctx.ellipse(center, 125, 44, 31, -.22, 0, 2 * Math.PI);
          ctx.fill();
        }
        arrow([111, 187], [231, 187], '#306247');
        text('14:00 → 14:20', 94, 224);
        text('A  0.0 mm', 277, 224);
        return;
      }
      text('A · 15:00–18:00', 28, 124, '#185675', 24);
      text('60%', 28, 203, '#185675', 46);
      text('Chance of measurable rain', 136, 201);
    },
    radar([stage]) {
      text('North ↑    East →', 25, 36);
      text(stage === 0 ? '14:00' : '14:20', 325, 36);
      const center = stage === 0 ? 147 : 288;
      for (const [radius, color] of [[74, '#a9d39e'], [53, '#74ae69'], [29, '#eda75d']]) {
        ctx.beginPath();
        ctx.fillStyle = color;
        ctx.ellipse(center, 137, radius, radius * .66, -.3, 0, 2 * Math.PI);
        ctx.fill();
      }
      for (const [name, x] of [['A', 131], ['B', 316]]) {
        dot(x, 160, 12, '#fff');
        text(name, x - 6, 167);
      }
      if (stage === 2) {
        line([[316, 176], [316, 200]], '#355d76', 2);
        text('Gauge B: 0.0 mm', 200, 224);
      }
      text('Green: lower · Orange: higher', 25, 257, '#31536b', 15);
    },
    satellite([stage]) {
      ctx.fillStyle = stage ? '#283c59' : '#487c92';
      ctx.fillRect(0, 0, 430, 280);
      filled([[194, 219], [276, 124], [321, 165], [350, 128], [419, 219]], '#364e5e');
      filled([[247, 158], [276, 124], [303, 148], [284, 147], [266, 161]], stage ? '#e7b665' : '#fff');
      for (const [x, y, radius] of [[99, 127, 42], [150, 95, 41], [182, 126, 38], [66, 144, 29]]) {
        dot(x, y, radius, stage ? '#a2d9fb' : '#fff');
      }
      text(stage === 0 ? 'Day · Visible' : stage === 1 ? 'Day · Infrared' : 'Night · Infrared', 24, 34, '#fff');
      text(stage ? 'Cloud −45°C' : 'Cloud', 77, 203, '#fff');
      text(stage ? 'Surface −5°C' : 'Snowy mountain', 276, 254, '#fff');
    },
    models([values]) {
      text('Tomorrow daytime temperature (°C)', 24, 37);
      const x = value => 43 + (value - 8) * 24;
      line([[43, 154], [380, 154]], '#52778d');
      for (const tick of [8, 10, 12, 14, 16, 18, 20, 22]) {
        line([[x(tick), 147], [x(tick), 162]], '#52778d', 2);
        text(String(tick), x(tick) - 9, 183, '#34556d', 13);
      }
      const first = Math.min(...values);
      const last = Math.max(...values);
      if (values.length > 1) line([[x(first), 102], [x(last), 102]], '#57858c', 3);
      for (const value of values) dot(x(value), 102, 8, '#1a626d');
      text('Mean 15°C', 28, 232);
      if (values.length > 1) text('Range ' + (last - first) + '°C', 197, 232);
    },
    probability([placeTime, probability, threshold]) {
      text(placeTime, 28, 50);
      text(probability + '%', 28, 112, '#185675', 44);
      ctx.fillStyle = '#fff';
      ctx.fillRect(29, 143, 364, 35);
      ctx.fillStyle = '#287783';
      ctx.fillRect(29, 143, 364 * probability / 100, 35);
      text(threshold + ' · 0.01 in or more', 28, 234);
    },
    heating([incoming, outgoing]) {
      text('Energy over equal time intervals', 25, 44);
      const bar = (label, amount, y, color) => {
        text(label, 25, y, color);
        ctx.fillStyle = '#fff';
        ctx.fillRect(116, y - 19, 240, 24);
        ctx.fillStyle = color;
        ctx.fillRect(116, y - 19, amount * 30, 24);
        text(String(amount), 368, y, color);
      };
      bar('Incoming', incoming, 107, '#963b20');
      bar('Outgoing', outgoing, 160, '#1d6089');
      const net = incoming - outgoing;
      text('Net gain ' + (net > 0 ? '+' : '') + net, 25, 216);
      text(net > 0 ? 'Surface warming' : 'Surface cooling', 233, 216);
    },
    stability([parcel, ambient, motion]) {
      text('Same altitude · same pressure', 25, 39);
      line([[27, 135], [401, 135]], '#66869c', 2);
      dot(129, 130, 44, '#f7e2c8');
      dot(308, 130, 44, '#c4e1f2');
      text(parcel + '°C', 108, 137, '#883a23');
      text(ambient + '°C', 286, 137, '#164c70');
      text('Air parcel', 78, 214);
      text('Surrounding air', 270, 214);
      if (motion === '↑') arrow([72, 166], [72, 83], '#9c3d22');
      else if (motion === '↓') arrow([72, 83], [72, 166], '#205d89');
      else text('Zero buoyancy', 169, 74);
    },
    lift([setting]) {
      filled([[0, 224], [430, 224], [430, 280], [0, 280]], '#b4d9c1');
      text('Surface', 25, 256);
      if (setting === 0) {
        dot(339, 61, 31, '#f6bf64');
        arrow([208, 215], [208, 82], '#aa4123');
        text('Heated air', 231, 141, '#8a3219');
      } else if (setting === 1) {
        filled([[71, 224], [243, 88], [358, 224]], '#82a890');
        arrow([106, 190], [220, 96], '#aa4123');
        text('Windward slope', 29, 143);
      } else {
        filled([[30, 218], [30, 148], [262, 218]], '#91c0e3');
        text('Cold air', 41, 207, '#19577e');
        arrow([292, 190], [191, 115], '#aa4123');
        text('Warm air', 276, 109, '#8a3219');
      }
    },
    thunderstorms([stage]) {
      const base = 151;
      for (const [x, y, r] of [[144, base, 33], [202, 107, stage === 1 ? 61 : 46], [266, 124, 41], [310, 146, 32]]) {
        dot(x, y, r, stage === 2 ? '#c0d1df' : '#fcfdff');
      }
      line([[28, 232], [401, 232]], '#467455', 4);
      if (stage < 2) {
        arrow([143, 210], [143, 98], '#aa4123');
        text('Updraft', 83, 199, '#8d311a');
      }
      if (stage > 0) {
        arrow([268, 109], [268, 216], '#205d89');
        text('Downdraft', 291, 199, '#205d89');
        for (const x of [306, 335, 364]) line([[x, 168], [x - 11, 208]], '#558ab1', 3);
      }
      text('Surface', 25, 258);
    },
    humidity([temperature, dew, humidity]) {
      text('Temperature and dew point · °C', 29, 39);
      const x = value => 43 + value / 30 * 350;
      line([[43, 105], [393, 105]], '#698aa1');
      for (const tick of [0, 10, 20, 30]) {
        line([[x(tick), 100], [x(tick), 112]], '#698aa1');
        text(String(tick), x(tick) - 6, 134, '#32546e', 13);
      }
      dot(x(dew), 105, 9, '#19668b');
      dot(x(temperature), 105, 5, '#ab4222');
      text('● Dew point ' + dew + '°C', 30, 170, '#19668b');
      text('● Air temperature ' + temperature + '°C', 222, 170, '#993c22');
      text('Relative humidity ≈ ' + humidity + '%', 30, 213);
      ctx.fillStyle = '#fff';
      ctx.fillRect(31, 232, 365, 20);
      ctx.fillStyle = '#247e8e';
      ctx.fillRect(31, 232, 365 * humidity / 100, 20);
    },
    clouds([cloud, raining]) {
      text('Higher altitude · lower pressure', 28, 36);
      if (cloud) {
        for (const [x, y, r] of [[185, 86, 24], [216, 68, 32], [247, 89, 27], [272, 88, 19]]) dot(x, y, r, '#fbfdff');
        text('Cloud droplets', 184, 96, '#30506a');
      }
      if (raining) {
        for (const offset of [0, 26, 52, 78]) {
          line([[180 + offset, 126], [171 + offset, 152]], '#1479a6', 4);
          line([[164 + offset, 176], [152 + offset, 220]], '#1479a6', 4);
        }
        text('Large raindrops', 286, 175, '#195674');
      }
      arrow([110, 216], [165, 116], '#a84222');
      text('Rising air', 30, 190, '#87351c');
      filled([[0, 236], [430, 236], [430, 280], [0, 280]], '#b7dfca');
      text('Surface', 28, 266);
    },
    fronts([type]) {
      if (type === 'stationary') {
        text('Front symbols · plan view', 28, 43);
        line([[50, 127], [380, 127]], '#674270', 4);
        for (const x of [93, 196, 299]) {
          filled([[x - 12, 127], [x, 109], [x + 12, 127]], '#185b95');
          ctx.fillStyle = '#a63235';
          ctx.beginPath();
          ctx.arc(x + 43, 127, 12, 0, Math.PI);
          ctx.fill();
        }
        text('The air-mass boundary barely moves', 38, 204);
        return;
      }
      const cold = type === 'cold';
      const boundary = cold ? [[115, 52], [225, 219]] : [[115, 91], [319, 219]];
      filled([...boundary, cold ? [20, 219] : [410, 219], cold ? [20, 52] : [410, 91]], '#afd6f3');
      line(boundary, cold ? '#185b95' : '#a63235', 4);
      line([[20, 220], [410, 220]], '#386548', 5);
      text('Cold air', cold ? 37 : 323, 200, '#174b75');
      text('Warm air', cold ? 257 : 31, cold ? 102 : 92, '#973620');
      arrow(cold ? [268, 177] : [219, 160], cold ? [203, 83] : [121, 67], '#a84222');
      arrow([192, 245], [315, 245], cold ? '#185b95' : '#a63235');
      text('Front movement', 90, 252);
    },
    map([layer]) {
      text('North ↑', 22, 33);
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
      text('Sea-level pressure · hPa', 19, 270, '#2c5369', 13);
      if (layer >= 1) {
        line([[252, 88], [207, 219]], '#175f9d', 4);
        for (const [x, y] of [[243, 110], [228, 154], [214, 198]]) {
          filled([[x+3, y-9], [x+20, y+4], [x-4, y+10]], '#175f9d');
        }
        text('East →', 223, 263, '#175f9d', 14);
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
    if (neuroPage && lesson.theme === 'neurons-reflex') {
      drawNeuroPath(ctx, state.values);
    } else if (neuroPage && lesson.theme === 'experimental-evidence') {
      drawExperimentalEvidence(ctx, state.values);
    } else if (neuroPage && lesson.theme === 'memory-plasticity') {
      drawMemoryPlasticity(ctx, state.values);
    } else if (neuroPage && lesson.theme === 'motor-feedback') {
      drawMotorFeedback(ctx, state.values);
    } else if (neuroPage && lesson.theme === 'sensory-coding') {
      drawTouchCoding(ctx, state.values);
    } else if (neuroPage && lesson.theme === 'chemical-synapse') {
      drawSynapse(ctx, state.values);
    } else if (neuroPage && lesson.theme === 'action-potential') {
      drawActionPotential(ctx, state.values);
    } else if (astronomyPage && lesson.theme === 'eclipse-nodes-seasons') {
      drawEclipseAlignment(ctx, selected);
    } else if (astronomyPage && lesson.theme === 'vancouver-seasonal-stars') {
      drawSeasonalSky(ctx, selected);
    } else if (astronomyPage && lesson.theme === 'twilight-latitude') {
      drawTwilightWindow(ctx, selected);
    } else if (astronomyPage && lesson.theme === 'moonrise-clock') {
      drawLunarWindow(ctx, selected);
    } else if (astronomyPage && lesson.theme === 'observing-case') {
      [drawStarSpectrum, drawHRDiagram, drawTransitCurve][selected](ctx, state.values);
    } else if (astronomyPage && lesson.theme === 'galaxies-expansion') {
      drawExpansionDiagram(ctx, state.values);
    } else if (astronomyPage && lesson.theme === 'stellar-evolution') {
      drawStellarEvolution(ctx, state.values);
    } else if (astronomyPage && lesson.theme === 'hr-diagram') {
      drawHRDiagram(ctx, state.values);
    } else if (astronomyPage && ['exoplanet-transit', 'exoplanet-evidence'].includes(lesson.theme)) {
      drawTransitCurve(ctx, state.values);
    } else if (astronomyPage && lesson.theme === 'stellar-spectrum-evidence') {
      drawSpectralShift(ctx, state.values);
    } else if (astronomyPage && lesson.theme === 'starlight-spectra') {
      drawStarSpectrum(ctx, state.values);
    } else if (anatomyPage && lesson.max === 0 && unitId === 'bio-nervous') {
      drawNervousDiagram(lesson.theme, state.values, ctx, text, line, dot);
    } else if (anatomyPage && lesson.max === 0 && unitId === 'bio-digestion') {
      drawDigestiveDiagram(lesson.theme, state.values, ctx, text, line, dot);
    } else if (anatomyPage && lesson.max === 0 && unitId === 'bio-cardio') {
      drawCardiovascularDiagram(state.values, ctx, text, line, dot);
    } else if (anatomyPage && lesson.max === 0 && unitId === 'bio-respiratory') {
      drawRespiratoryDiagram(state.values, ctx, text, line, dot);
    } else if (anatomyPage && lesson.max === 0 && unitId === 'bio-immune') {
      drawLymphaticDiagram(state.values, ctx, text, line, dot);
    } else if (anatomyPage && lesson.max === 0 && unitId === 'bio-urinary') {
      drawUrinaryDiagram(state.values, ctx, text, line, dot);
    } else if (anatomyPage && lesson.max === 0 && unitId === 'bio-reproductive') {
      drawReproductiveDiagram(lesson.theme, state.values, ctx, text, line, dot);
    } else if (anatomyPage && lesson.max === 0) drawAnatomyDiagram(state.values);
    else if (anatomyPage || apBiologyPage || atmosphericPhysicsPage || astronomyPage) drawAnatomyComparison(state.values);
    else draw[lesson.theme](state.values);
  }
  if (lesson.states.length) {
    new ResizeObserver(renderScenario).observe(canvas);
    renderScenario();
  } else {
    element('astronomy-lab').hidden = true;
  }

  document.addEventListener('DOMContentLoaded', () => {
    let pending;
    let selection = 0;
    const unitStatus = element('unit-status');
    const formats = new Map(course.map(item => [item.id, RecordData.forLesson(item.id,
      item.questions?.map(question => question.points) || [2, 3, 3], typeof studyQuiz === 'function' ? studyQuiz(item.id)?.map(question => question[1].length) : undefined)]));

    function readSaved() {
      return course.flatMap(item => {
        const raw = localStorage.getItem(storageKey(item));
        return raw === null ? [] : [formats.get(item.id).parse(raw)];
      });
    }
    function progress() {
      try {
        const finished = readSaved().filter(item => item.completed).length;
        element('unit-progress').textContent = finished + ' / ' + course.length + copy(' 레슨 완료', ' lessons complete');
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
    document.addEventListener('hub:record', progress);
    window.addEventListener('storage', progress);
    element('unit-export').onclick = () => {
      try {
        const records = readSaved();
        if (!records.length) throw new Error('이 브라우저에 저장된 단원 기록이 아직 없어요.');
        const archive = { format: 'learning-hub-unit', version: 1, unit: unitId, records };
        const url = URL.createObjectURL(new Blob([JSON.stringify(archive, null, 2)], { type: 'application/json' }));
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = neuroPage || astronomyPage || atmosphericPhysicsPage || apBiologyPage || anatomyPage || volleyballPage ? 'learning-hub-' + unitId + '.json' :
          'learning-hub-met-101-' + (unitId === 'surface-weather' ? 'unit' : unitId) + '.json';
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
        if (backup?.format !== 'learning-hub-unit' || backup.version !== 1 || (backup.unit ?? 'surface-weather') !== unitId || !Array.isArray(backup.records) ||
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
