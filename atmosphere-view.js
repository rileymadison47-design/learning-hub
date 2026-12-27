'use strict';

{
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
    const range = index === 4 ? 'About 600 km and above' : `About ${layer.min}–${layer.max} km`;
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
    altitude.setAttribute('aria-valuetext', `${km} kilometres, ${layer.name}`);
    layerButtons.forEach((button, index) => button.setAttribute('aria-pressed', String(index === selected)));
    const heading = document.createElement('h4');
    heading.textContent = `${layer.name}`;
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
    ctx.fillText('Colder', 10, height - 7);
    ctx.textAlign = 'right';
    ctx.fillText('Warmer →', width - 8, height - 7);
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

}
