'use strict';

const lesson = {
  id: 'met-101-wind',
  questions: [
    { prompt: 'What is an isobar? What is the pressure at two locations on the 1012 hPa line?', points: 2,
      answer: 'An isobar connects points with the same pressure. Both are at 1012 hPa.',
      rubric: '1 point for the definition, 1 for both readings.' },
    { prompt: 'For a 4 hPa difference, calculate the gradient per 100 km for separation distances of 200 km and 50 km. Where are stronger winds more likely?', points: 3,
      answer: 'The gradients are 2 and 8 hPa per 100 km. All else equal, stronger winds are more likely in the 50 km case.',
      rubric: '1 point per calculation and 1 for the 50 km case.' },
    { prompt: 'Explain why the lowest pressure does not always mean the strongest wind, and why wind does not travel straight into a low.', points: 3,
      answer: 'Local pressure gradient matters more than a single pressure reading. The Coriolis effect and friction affect actual wind direction.',
      rubric: '1 point for rejecting the single reading, 1 for the local gradient, and 1 for explaining the direction.' }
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
    caption.textContent = 'High pressure → Low pressure';
    map.replaceChildren(drawing, arrow, caption);
    map.setAttribute('aria-label', `Isobars at 1020, 1016, 1012 and 1008 hPa, spaced ${distance} km apart. Gradient: ${gradient} hPa per 100 km.`);
    result.textContent = `4 hPa ÷ ${distance} km × 100 km = ${gradient} hPa per 100 km. ${distance === 50 ? 'All else equal, stronger winds are more likely.' : 'Pressure changes more gradually than in the 50 km example.'}`;
  }
  buttons.forEach(button => button.addEventListener('click', () => render(Number(button.dataset.gap))));
  render(200);
});
