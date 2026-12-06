'use strict';

const lesson = {
  id: 'met-101-wind',
  questions: [
    { prompt: '등압선의 의미를 쓰고, 1012 hPa라고 적힌 선 위의 두 지점에서 기압이 각각 얼마인지 적어 보세요.', points: 2,
      answer: '등압선은 기압이 같은 지점들을 이어요. 두 지점 모두 1012 hPa입니다.',
      rubric: '선의 의미 1점. 두 지점 모두 1012 hPa라는 답 1점.' },
    { prompt: '기압 차가 4 hPa일 때, 200 km 지도와 50 km 지도에서 각각 100 km당 기압이 얼마나 바뀌나요? 어느 쪽이 더 강한 바람이 불기 쉬운가요?', points: 3,
      answer: '200 km 지도는 100 km당 2 hPa, 50 km 지도는 100 km당 8 hPa입니다. 다른 조건이 비슷하면 50 km 지도에서 바람이 더 강하기 쉬워요.',
      rubric: '각 계산 1점씩. 50 km 지도를 고르면 1점.' },
    { prompt: '친구가 “기압이 낮은 곳은 어디든 바람이 가장 세고, 바람은 저기압 중심으로 똑바로 분다”고 합니다. 두 주장에 각각 이유를 들어 답해 보세요.', points: 3,
      answer: '바람이 강할 가능성은 기압 값 하나보다 기압이 거리당 얼마나 변하는지를 보면 알 수 있어요. 실제 바람은 코리올리 효과와 지표 마찰도 받으므로 저기압 주위를 돌며 중심 쪽으로 비스듬히 불 수 있습니다.',
      rubric: '절대 기압만으로 판단할 수 없다고 하면 1점. 등압선 간격 또는 거리당 기압 차 설명 1점. 코리올리 효과나 마찰을 언급하고 직선 경로라는 주장을 바로잡으면 1점.' }
  ]
};

document.addEventListener('DOMContentLoaded', () => {
  const buttons = Array.from(document.querySelectorAll('[data-gap]'));
  const map = document.getElementById('wind-map');
  const result = document.getElementById('wind-result');
  function render(distance) {
    const gradient = 400 / distance;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.gap) === distance)));
    const drawing = document.createElement('div');
    drawing.className = 'wind-contours';
    drawing.style.setProperty('--map-span', distance === 50 ? '46%' : '88%');
    for (const pressure of [1020, 1016, 1012, 1008]) {
      const contour = document.createElement('span');
      contour.textContent = pressure;
      drawing.append(contour);
    }
    const arrow = document.createElement('div');
    arrow.className = 'wind-arrow';
    arrow.style.width = distance === 50 ? '64%' : '30%';
    const caption = document.createElement('div');
    caption.className = 'wind-map-caption';
    caption.textContent = '높은 기압 → 낮은 기압';
    map.replaceChildren(drawing, arrow, caption);
    map.setAttribute('aria-label', `등압선 1020, 1016, 1012, 1008 hPa. 간격 ${distance} km. 기압 경도는 100 km당 ${gradient} hPa.`);
    result.textContent = `4 hPa ÷ ${distance} km × 100 km = 100 km당 ${gradient} hPa. ${distance === 50 ? '다른 조건이 비슷하면 바람이 더 강하기 쉬워요.' : '50 km 지도보다 기압이 완만하게 바뀌어요.'}`;
  }
  buttons.forEach(button => button.addEventListener('click', () => render(Number(button.dataset.gap))));
  render(200);
});
