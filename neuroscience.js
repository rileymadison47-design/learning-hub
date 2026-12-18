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

const spikeId = 'neu-101-action-potential';
neuroUnits.push({
  id:'neu-101-membrane', title:'2단원 · Membrane Potential과 Action Potential',
  lessons:[{
    id:spikeId, theme:'action-potential', title:'뉴런은 어떻게 전기 신호를 만들까?',
    heading:'Resting Membrane Potential에서 Action Potential까지',
    intro:'뉴런의 전압은 평소에도 0이 아니에요. 전압 그래프를 따라가며 어떤 ion이 어느 방향으로 움직일 때 신호가 생기고 끝나는지 살펴봐요.',
    opening:'', notes:[], labTitle:'한 지점에서 기록한 Action Potential',
    instructions:'각 단계의 점을 선택하고 전압이 올라가거나 내려가는 구간을 비교해 보세요.',
    axis:'Membrane Potential (mV)', max:100,
    states:[
      {label:'Resting state', detail:'약 −70 mV. K⁺ leak channels를 통한 이동과 다른 ion 이동이 resting voltage를 정하는 데 기여해요.', values:[0]},
      {label:'Depolarization', detail:'Threshold를 넘으면 voltage-gated Na⁺ channels가 빠르게 열리고, Na⁺가 들어오면서 전압이 올라가요.', values:[3]},
      {label:'Repolarization', detail:'Na⁺ channels가 inactivate되고 K⁺가 열린 voltage-gated K⁺ channels를 통해 나가면서 전압이 내려가요.', values:[5]},
      {label:'Hyperpolarization', detail:'K⁺ channels가 늦게 닫혀 전압이 한동안 resting level보다 낮아졌다가 돌아와요.', values:[6]}
    ],
    caption:'전압과 시간은 이해를 위한 예시예요. 실제 resting voltage와 threshold는 뉴런과 조건에 따라 달라요.',
    sources:[['OpenStax · The Action Potential','https://openstax.org/books/anatomy-and-physiology-2e/pages/12-4-the-action-potential']],
    takeaway:['기억할 것','Ion gradients는 신호를 낼 조건을 마련하고, voltage-gated channels의 순차적인 변화가 빠른 spike를 만들어요.'],
    questions:[]
  }]
});

function drawActionPotential(ctx, [selected]) {
  const samples = [[0,-70],[0.7,-70],[1.1,-55],[1.45,-8],[1.7,30],[2.15,-28],[2.65,-79],[3.2,-76],[4,-70]];
  const x = time => 58 + time * 86;
  const y = voltage => 48 + (35 - voltage) * 1.52;

  ctx.fillStyle = '#11223a';
  ctx.fillRect(0, 0, 430, 280);
  ctx.font = '13px system-ui';
  for (const voltage of [30, 0, -55, -70, -90]) {
    ctx.fillStyle = voltage === -55 ? '#ba8d61' : '#3a526e';
    ctx.fillRect(x(0), y(voltage), 344, 1);
    ctx.fillStyle = '#e7eef8';
    ctx.fillText(String(voltage), 18, y(voltage) + 5);
  }
  ctx.fillText('Membrane Potential (mV)', 19, 31);
  ctx.fillText('−55 mV · example threshold', 205, y(-55) - 7);
  ctx.textAlign = 'center';
  for (const time of [0, 1, 2, 3, 4]) ctx.fillText(String(time), x(time), 258);
  ctx.fillText('Time (ms)', 230, 275);
  ctx.strokeStyle = '#87e1d1';
  ctx.lineWidth = 3;
  ctx.beginPath();
  samples.forEach(([time, voltage], index) => {
    if (index === 0) ctx.moveTo(x(time), y(voltage));
    else ctx.lineTo(x(time), y(voltage));
  });
  ctx.stroke();
  const [time, voltage] = samples[selected];
  ctx.fillStyle = '#ffd08a';
  ctx.beginPath();
  ctx.arc(x(time), y(voltage), 7, 0, 2 * Math.PI);
  ctx.fill();
}

addStudy(spikeId,['Resting Membrane Potential을 만드는 조건을 설명하고, Action Potential 그래프에서 ion 이동과 전달 원리를 읽는다.'],[
 ['1. −70 mV에서 무엇을 재고 있을까?','Membrane Potential은 세포 안쪽 전압에서 바깥쪽 전압을 뺀 값이에요. −70 mV라면 바깥을 기준으로 안쪽이 70 mV 낮아요. 뉴런이 신호를 내지 않을 때도 이 차이가 유지되며, 그 상태의 전압을 Resting Membrane Potential이라고 해요.',
  '뉴런 안팎에는 Na⁺, K⁺처럼 전하를 띤 ion이 있어요. 지질막을 지나려면 주로 ion channel이나 transporter가 필요해요. 막 표면 가까이에서 아주 적은 양의 전하만 재배치되어도 전압이 변하므로, 신호 하나마다 세포 전체의 ion 농도가 뒤집히지는 않아요.'],
 ['2. 농도 차이와 열린 통로가 시작점을 만든다','보통 Na⁺는 바깥에 많고 K⁺는 안에 많아요. Na⁺/K⁺ pump는 ATP를 써서 Na⁺ 3개를 밖으로, K⁺ 2개를 안으로 옮겨 이 농도 차이를 유지해요. 평소에는 막이 K⁺에 비교적 잘 통하고, K⁺ leak channels를 통해 K⁺가 바깥으로 움직일 수 있어요.',
  'K⁺가 나가면 안쪽이 더 음전하 쪽으로 기울고, 그 전기적 힘은 양전하인 K⁺를 다시 안으로 당겨요. 농도에 따른 힘과 전기적 힘을 합쳐 electrochemical driving force라고 생각하면 돼요. 실제 resting voltage는 K⁺뿐 아니라 막을 통과할 수 있는 다른 ion의 영향도 받아요.'],
 ['3. 입력과 Threshold 사이에는 무슨 일이 생길까?','어떤 자극이나 synaptic input이 안쪽 전압을 덜 음수로 만들면 depolarization이에요. 이런 국소 전압 변화의 크기는 입력에 따라 달라지고, 보통 멀리 갈수록 약해져요. 여러 입력이 가까운 시각에 들어오면 합쳐질 수 있어요.',
  '그래프에서 −70 mV에서 출발해 −60 mV까지만 올라왔다면, 예시 threshold인 약 −55 mV에는 아직 못 미쳤어요. Axon initial segment에서 충분히 depolarize되면 voltage-gated Na⁺ channels가 열려 Na⁺가 들어오고, 이 변화가 채널을 더 열어요. 이 양성 되먹임으로 빠른 상승이 시작돼요.'],
 ['4. 올라간 전압은 어떻게 다시 내려올까?','상승 구간에서는 열린 Na⁺ channels를 통해 Na⁺가 들어와요. 잠시 뒤 많은 Na⁺ channels가 inactivation 상태가 되어 전류가 줄고, 더 늦게 열린 voltage-gated K⁺ channels를 통해 K⁺가 밖으로 나가요. 전압이 resting level 쪽으로 내려가는 구간이 repolarization이에요.',
  'K⁺ channels가 바로 닫히지 않으면 전압이 잠깐 resting level보다 낮아져 hyperpolarization이 나타나요. 빠른 하강을 설명할 때는 K⁺ 유출과 Na⁺ channel inactivation을 먼저 떠올려요. Na⁺/K⁺ pump는 여러 신호에 걸쳐 ion 농도 차이를 유지하는 역할을 해요.'],
 ['5. 다음 신호를 바로 만들기 어려운 이유','Absolute refractory period에는 Na⁺ channels 상당수가 inactivation 상태라 자극을 줘도 그 지점에서 두 번째 Action Potential을 만들 수 없어요. 이후 relative refractory period에는 일부 채널이 회복됐지만 K⁺ 전도가 여전히 높을 수 있어 평소보다 더 강한 입력이 필요할 수 있어요.',
  '한 지점의 전압 변화는 옆 막을 depolarize하고, 그곳에서 새 Action Potential이 생겨요. 바로 뒤쪽 막은 아직 refractory 상태라 정상적으로 시작한 신호가 진행 방향으로 이어지는 데 도움이 돼요. Myelin이 있는 axon에서는 전류가 감싼 구간을 지나고, Nodes of Ranvier에서 spike가 다시 생겨 전달이 빨라져요.'],
 ['6. 작은 입력과 큰 입력의 결과를 비교하기','Action Potential은 한 지점과 비슷한 조건에서 threshold에 도달하면 거의 일정한 크기의 spike를 만들어요. 더 강한 자극의 정보는 흔히 spike가 더 크게 솟는 방식보다 일정 시간에 spike가 더 자주 나오는 방식으로 표현돼요.',
  '그래프를 읽을 때는 높이 하나보다 변화 방향과 시간을 같이 봐요. 상승 단계에서는 Na⁺ 유입, 하강 단계에서는 K⁺ 유출과 Na⁺ channel inactivation을 연결해 설명해 보세요. 다음 spike가 생길 수 있는지 묻는 문제에서는 앞 신호 뒤 얼마나 시간이 지났는지도 확인해요.']
],['그래프를 보며 다음 신호 예측하기','입력 A는 전압을 −62 mV까지 올리고 입력 B는 −52 mV까지 올릴 만큼 강해요. 예시 threshold가 −55 mV라면 어떤 입력이 Action Potential을 만들까요? 첫 spike 직후 Na⁺ channels가 아직 inactivate되어 있다면 같은 입력을 한 번 더 줬을 때는요?','A는 threshold에 못 미쳐요. B는 threshold를 넘어 spike를 일으킬 수 있어요. 다만 막이 absolute refractory period에 있다면, Na⁺ channels가 회복되기 전에는 같은 지점에서 두 번째 spike가 생기지 않아요.'],[
 ['−70 mV는 무엇을 뜻하나요?','안쪽 전압이 바깥쪽보다 70 mV 낮아요.',['안쪽 전압이 70 mV 높아요.','Na⁺가 70개 들어 있어요.','막 안팎의 전압이 같아요.'],'바깥 전압을 기준으로 안쪽을 읽어요.'],
 ['Na⁺/K⁺ pump는 어떤 역할을 하나요?','ATP를 써서 ion gradients를 유지해요.',['모든 spike의 빠른 상승을 직접 만들어요.','Na⁺와 K⁺를 모두 안에만 모아요.','전압을 매번 0으로 만들어요.'],'Na⁺는 밖으로, K⁺는 안으로 옮겨요.'],
 ['K⁺ leak channels가 열려 있을 때 바깥으로 향하는 농도 효과는?','K⁺가 안쪽에 더 많아서 밖으로 퍼지려 해요.',['K⁺가 바깥에 더 많아서 밖으로 가요.','K⁺에 전하가 없어요.','농도 차이가 없어요.'],'전기적 힘은 이 농도 효과와 다른 방향일 수 있어요.'],
 ['Threshold가 −55 mV인데 −60 mV까지 올라왔다면?','이 모형에서는 threshold에 못 미쳐요.',['무조건 Action Potential이 생겨요.','+30 mV에 도달했어요.','K⁺ 농도가 뒤집혔어요.'],'−60 mV는 −55 mV보다 낮아요.'],
 ['빠른 depolarization에서 주로 일어나는 이동은?','Na⁺가 세포 안으로 들어와요.',['Na⁺가 세포 밖으로 나가요.','K⁺만 빠르게 안으로 들어와요.','모든 ion 이동이 멈춰요.'],'Voltage-gated Na⁺ channels가 열려요.'],
 ['Repolarization을 설명하는 조합은?','Na⁺ channel inactivation과 K⁺ 유출',['Na⁺ 유입 증가와 K⁺ 유출 정지','ATP가 전압 전체를 직접 되돌림','K⁺ 유입과 Na⁺ channel 활성화'],'두 변화가 전압을 낮추는 방향으로 작용해요.'],
 ['Absolute refractory period에 두 번째 spike가 어려운 이유는?','필요한 Na⁺ channels가 아직 회복되지 않았어요.',['Na⁺가 세포에서 모두 없어졌어요.','K⁺가 영구히 막혀요.','Myelin이 모두 사라졌어요.'],'Inactivated 채널은 활성화할 수 있는 상태로 돌아와야 해요.'],
 ['더 강한 지속 자극을 전달하는 흔한 방식은?','일정 시간에 spike가 더 자주 생겨요.',['각 spike의 높이가 자극 크기만큼 계속 커져요.','모든 spike가 영구히 멈춰요.','신호가 항상 반대로 전달돼요.'],'Spike의 높이와 발생 빈도를 구분해요.']
]);
