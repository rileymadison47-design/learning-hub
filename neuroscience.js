'use strict';

const neuroId = 'neu-101-neurons-reflex';
const neuroPath = ['피부', 'Sensory neuron', 'Spinal cord', 'Motor neuron', 'Muscle'];
const neuroUnits = [{
  id: 'neu-101-foundations', title: '1단원 · Neurons, Glia와 신경계',
  lessons: [{
    id: neuroId, theme: 'neurons-reflex', title: '뜨거운 컵에서 손은 어떻게 먼저 움직일까?',
    heading: '손을 떼는 신호의 경로',
    intro: '손끝에서 시작한 신호가 spinal cord를 거쳐 muscle에 도착하는 과정을 한 장면씩 살펴봐요.',
    opening: '한눈에 보기 · 감각을 받아들이는 길, 움직임을 내보내는 길, 통증을 느끼는 길을 구분해요.',
    notes: [], labTitle: '손을 떼는 반사 회로',
    instructions: '버튼을 눌러 어느 부분이 신호를 전달하고 무엇이 움직이는지 확인해요.',
    axis: '신호 경로', max: 5,
    states: [
      {label:'감지', detail:'피부의 nociceptor가 강한 열 자극에 반응해 sensory neuron의 신호가 spinal cord로 이동해요.', values:[1]},
      {label:'척수 회로', detail:'Spinal cord의 interneurons가 입력을 받아 일부 motor neurons를 활성화하고 다른 motor neurons의 활동을 억제할 수 있어요.', values:[2]},
      {label:'손을 뗌', detail:'Motor neuron 신호가 muscle에 도착해 손이 물러나요. 별도의 상행 신호는 brain으로도 전달돼요.', values:[4]}
    ],
    caption: '선택한 단계까지의 반사 경로를 강조한 그림이에요. Brain으로 올라가는 감각 경로는 본문에서 따로 다뤄요.',
    sources: [
      ['OpenStax · Motor Responses','https://openstax.org/books/anatomy-and-physiology-2e/pages/14-3-motor-responses'],
      ['OpenStax · Nervous Tissue','https://openstax.org/books/anatomy-and-physiology-2e/pages/12-2-nervous-tissue']
    ],
    takeaway: ['기억할 것','Sensory neuron은 정보를 안으로, motor neuron은 신호를 muscle로 보내요. Spinal cord는 그 사이에서 반사를 조절할 수 있어요.'],
    questions: []
  }]
}];

function drawNeuroPath(ctx, [step]) {
  ctx.fillStyle = '#17273e';
  ctx.fillRect(0,0,430,280);
  ctx.textAlign = 'center';
  ctx.font = 'bold 17px system-ui';
  ctx.fillStyle = '#eff6ff';
  ctx.fillText('Withdrawal reflex',215,58);
  neuroPath.forEach((name,index) => {
    const x = 44 + index * 85;
    if (index > 0) {
      ctx.fillStyle = index <= step ? '#7bdccb' : '#6883a3';
      ctx.fillRect(x - 73,135,61,3);
    }
    ctx.fillStyle = index <= step ? '#7bdccb' : '#6883a3';
    ctx.beginPath();
    ctx.arc(x,136,index === step ? 12 : 8,0,Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#eff6ff';
    ctx.font = '11px system-ui';
    ctx.fillText(name,x,176);
  });
  ctx.font = '13px system-ui';
  ctx.fillText('감각 입력 → 처리 → 움직임',215,220);
}

addStudy(neuroId,['Neuron과 glia의 역할을 구분하고 withdrawal reflex의 경로를 설명한다.'],[
 ['1. 뜨거운 컵을 잡는 순간','피부에 있는 nociceptor는 조직을 손상시킬 수 있는 자극에 반응하는 감각 말단이에요. 강한 열이 신호로 바뀌면 sensory neuron을 따라 spinal cord로 전달돼요. “뜨겁다”는 느낌과 muscle에 내려가는 움직임 신호는 서로 다른 과정이에요.'],
 ['2. Neuron의 세 부분','일반적인 neuron에서 dendrites는 다른 세포의 입력을 받고, cell body에는 nucleus와 세포 유지에 필요한 구조가 있어요. Axon은 신호를 멀리 보내는 긴 부분이고, axon terminal은 다음 세포와 만나는 쪽이에요.',
  '이 모양은 기본 모형이에요. 예를 들어 피부에서 spinal cord로 이어지는 sensory neuron은 가지 배치가 교과서의 전형적인 운동 neuron 그림과 다를 수 있어요.'],
 ['3. Glia도 신호 전달에 기여해요','Glial cells는 neuron 주변 환경을 유지하고 신호가 잘 전달되도록 도와요. Oligodendrocytes는 CNS에서, Schwann cells는 PNS에서 일부 axons를 myelin으로 감싸요. Myelin은 신호가 먼 거리를 빠르게 전달되는 데 도움을 줘요.',
  'Astrocytes는 neuron 주변의 화학 환경을 조절하는 데 관여하고, microglia는 손상이나 감염에 대한 방어에 참여해요. Glia마다 역할이 다르다는 점만 먼저 기억해요.'],
 ['4. Spinal cord도 처리하는 곳이에요','Brain과 spinal cord는 central nervous system(CNS), 그 바깥의 nerves 등은 peripheral nervous system(PNS)에 속해요. 손끝에서 spinal cord로 들어오는 경로는 sensory input, spinal cord에서 muscle로 나가는 경로는 motor output이에요.',
  'Spinal cord의 interneurons가 손을 당기는 muscle 쪽 motor neurons를 활성화하고 반대로 당기는 muscle 쪽의 활동을 줄일 수 있어요. 동시에 감각 정보가 brain으로 올라갈 수 있어요. 반사를 시작하려고 의식적인 결정을 먼저 내릴 필요는 없어요.'],
 ['5. 한 경로의 문제가 어디에 나타날까요?','그림을 거꾸로 읽어 보세요. 감각 입력이 spinal cord에 도착했어도 motor output이 전달되지 않으면 그 회로가 muscle을 당길 수 없어요. 어떤 단계가 작동했는지는 실제로 관측한 신호와 움직임을 각각 확인해야 해요.']
],['컵을 놓는 과정을 말해 보기','손끝의 자극에서 손을 당기는 muscle까지 신호가 지나는 경로를 말해 보세요. 이 움직임과 통증을 느끼는 과정은 어디서 갈라질까요?','Sensory neuron → spinal cord의 회로 → motor neuron → muscle 순서예요. 통증을 의식하는 데 필요한 감각 정보는 별도의 상행 경로를 통해 brain에 전달돼요.'],[
 ['강한 열 자극을 감지할 수 있는 감각 말단은?','Nociceptor',['Motor axon terminal','Myelin','Microglia'],'손끝의 자극이 신호로 바뀌는 곳이에요.'],
 ['Sensory neuron의 신호는 어느 쪽으로 가나요?','Spinal cord 쪽으로',['항상 muscle 쪽으로','항상 피부 바깥으로','반드시 motor neuron에서 출발'],'입력 경로예요.'],
 ['CNS에 속하는 것은?','Brain과 spinal cord',['피부의 모든 nerves','Muscle과 tendons','서로 다른 모든 장기'],'몸 중심의 두 구조를 묶어요.'],
 ['신호를 멀리 전달하는 neuron 부분은?','Axon',['Nucleus','Myelin 자체','Dendrite만'],'Axon은 신호를 보내는 긴 부분이에요.'],
 ['PNS에서 myelin을 만드는 대표 glia는?','Schwann cell',['Oligodendrocyte','Microglia','Motor neuron'],'Oligodendrocytes는 CNS에서 이 역할을 해요.'],
 ['반사 중 spinal cord에서 입력과 출력을 이어 주는 세포는?','Interneuron',['피부 표면 세포만','Muscle fiber','혈구'],'Spinal cord가 회로로 신호를 처리해요.'],
 ['Muscle에 움직임을 전달하는 것은?','Motor neuron',['Nociceptor만','Astrocyte','시각 수용기'],'운동 출력이 muscle에 도착해요.'],
 ['반사와 통증 인식의 관계는?','반사 회로가 작동하는 동안 감각 신호도 brain으로 올라갈 수 있어요.',['통증을 말로 설명해야 손을 뗄 수 있어요.','Brain으로 올라가는 신호가 항상 없어요.','반사에 spinal cord가 관여하지 않아요.'],'움직임과 의식적인 감각은 구별돼요.']
]);
