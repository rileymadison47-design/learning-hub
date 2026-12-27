'use strict';

const lesson = {
  id: 'met-101-atmosphere',
  layers: [
    { name: 'Troposphere', english: 'Troposphere', min: 0, max: 12, typical: 5, trend: 'Generally falls ↓', detail: 'Most clouds, rain and snow occur here. The height of the tropopause varies by latitude and season.' },
    { name: 'Stratosphere', english: 'Stratosphere', min: 12, max: 50, typical: 30, trend: 'Generally rises ↑', detail: 'Ozone absorbs ultraviolet radiation, helping shape the temperature profile.' },
    { name: 'Mesosphere', english: 'Mesosphere', min: 50, max: 85, typical: 70, trend: 'Generally falls ↓', detail: 'Temperature falls with altitude again. Many meteors glow at these heights.' },
    { name: 'Thermosphere', english: 'Thermosphere', min: 85, max: 600, typical: 150, trend: 'Generally rises ↑', detail: 'Thin gas absorbs high-energy solar radiation. Auroras often occur at these altitudes.' },
    { name: 'Exosphere', english: 'Exosphere', min: 600, max: 650, typical: 625, trend: 'Temperature not shown', detail: 'Particles rarely collide. This layer gradually merges into space; 650 km is the slider limit.' }
  ],
  questions: [
    { prompt: 'Which layer contains most rain clouds? Describe how a cloud can form there.', points: 2,
      answer: 'In the troposphere, moist air rises, expands, cools and can condense into droplets.',
      rubric: '1 point for troposphere and 1 for the process.' },
    { prompt: 'Move from 5 to 10 km and from 20 to 40 km. How does temperature change in each interval? What causes the second trend?', points: 3,
      answer: 'It falls in the first interval and rises in the second. Ozone absorbs UV radiation in the stratosphere.',
      rubric: '1 point each for cooling, warming and ozone absorbing UV.' },
    { prompt: 'Choose a counterexample to temperature always falling with altitude. Give a layer and altitude range.', points: 3,
      answer: 'Temperature generally rises in the stratosphere at roughly 12–50 km. The thermosphere is another example.',
      rubric: '1 point each for a valid layer, example altitude and warming trend.' }
  ]
};
