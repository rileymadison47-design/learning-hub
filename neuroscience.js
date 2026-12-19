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

const synapseId = 'neu-101-chemical-synapse';
neuroUnits.push({
  id:'neu-101-synapse', title:'3단원 · Synapse와 Neurotransmission',
  lessons:[{
    id:synapseId, theme:'chemical-synapse', title:'뉴런 사이의 틈을 신호는 어떻게 건널까?',
    heading:'Action Potential에서 Postsynaptic Response까지',
    intro:'Action Potential이 axon 끝에 도착하면 다음 세포에서는 어떤 일이 생길까요? Chemical synapse를 따라가며 신호가 건너가고, 다른 입력과 합쳐지고, 끝나는 과정을 살펴봐요.',
    opening:'', notes:[], labTitle:'Chemical Synapse · 한 신호의 네 단계',
    instructions:'버튼을 눌러 Ca²⁺가 들어오는 곳, neurotransmitter가 이동하는 곳, receptor가 반응하는 곳을 차례로 확인해요.',
    axis:'Presynaptic terminal에서 postsynaptic cell까지', max:4,
    states:[
      {label:'1. Ca²⁺ entry', detail:'Action Potential이 presynaptic terminal을 depolarize하면 voltage-gated Ca²⁺ channels가 열려 Ca²⁺가 terminal 안으로 들어와요.', values:[0]},
      {label:'2. Vesicle fusion', detail:'Ca²⁺가 증가하면 synaptic vesicles가 presynaptic membrane과 융합해 neurotransmitter를 synaptic cleft로 내보내요.', values:[1]},
      {label:'3. Receptor binding', detail:'Neurotransmitter가 postsynaptic receptor에 결합해 다음 세포의 반응을 바꿔요. 그림은 ion channel이 열리는 예예요.', values:[2]},
      {label:'4. Clearance', detail:'이 예에서는 transporter가 neurotransmitter를 terminal로 다시 가져가요. 다른 synapses에서는 효소 분해나 확산도 중요해요.', values:[3]}
    ],
    caption:'한 chemical synapse를 단순화한 그림이에요. 화살표는 선택한 단계에서 이동하는 방향을 보여 줘요.',
    sources:[['OpenStax · Communication Between Neurons','https://openstax.org/books/anatomy-and-physiology-2e/pages/12-5-communication-between-neurons']],
    takeaway:['기억할 것','Chemical synapse에서는 Ca²⁺가 release를 촉발하고, 다음 세포의 receptor가 그 신호에 대한 반응을 정해요.'],
    questions:[]
  }]
});

function drawSynapse(ctx, [step]) {
  ctx.fillStyle = '#11223a';
  ctx.fillRect(0, 0, 430, 280);
  ctx.fillStyle = '#254768';
  ctx.fillRect(40, 36, 350, 91);
  ctx.fillStyle = '#27565d';
  ctx.fillRect(40, 196, 350, 57);
  ctx.fillStyle = '#ecf5ff';
  ctx.font = '14px system-ui';
  ctx.fillText('Presynaptic terminal', 51, 58);
  ctx.fillText('Synaptic cleft', 51, 162);
  ctx.fillText('Postsynaptic cell', 51, 231);

  ctx.fillStyle = '#8cbcff';
  ctx.fillRect(141, 119, 21, 16);
  ctx.fillStyle = '#8de4d4';
  ctx.fillRect(246, 189, 23, 16);
  ctx.fillStyle = '#f7c38c';
  ctx.fillRect(322, 119, 21, 16);

  ctx.strokeStyle = '#aac0d9';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(238, step === 1 ? 113 : 91, 13, 0, 2 * Math.PI);
  ctx.stroke();

  const motions = [
    [151, 150, 91, 'Ca²⁺'],
    [238, 125, 173, 'Release'],
    [258, 166, 194, 'Binding'],
    [333, 168, 104, 'Reuptake']
  ];
  const [x, start, end, label] = motions[step];
  ctx.strokeStyle = '#ffd176';
  ctx.fillStyle = '#ffd176';
  ctx.lineWidth = 3;
  const head = end - Math.sign(end - start) * 9;
  ctx.beginPath();
  ctx.moveTo(x, start);
  ctx.lineTo(x, end);
  ctx.lineTo(x - 5, head);
  ctx.moveTo(x, end);
  ctx.lineTo(x + 5, head);
  ctx.stroke();
  ctx.fillText(label, step === 3 ? x - 84 : x + 10, (start + end) / 2);
}

addStudy(synapseId,['Chemical synapse의 순서를 설명하고, 여러 postsynaptic inputs가 다음 Action Potential에 미치는 영향을 예측한다.'],[
 ['1. 한 뉴런의 끝과 다음 세포의 시작','신호를 보내는 쪽을 presynaptic cell, 받는 쪽을 postsynaptic cell이라고 해요. Chemical synapse에는 두 세포의 막 사이에 아주 좁은 synaptic cleft가 있어요. 이 틈을 건너는 것은 presynaptic Action Potential 자체가 아니라 세포가 내보낸 neurotransmitter예요.',
  '받는 세포는 뉴런일 수도 있고 muscle cell일 수도 있어요. Electrical synapse에서는 gap junction으로 두 세포가 연결되어 전류가 직접 흐를 수 있어요. 이 레슨의 그림과 실습은 chemical synapse를 다뤄요.'],
 ['2. Ca²⁺가 전기 신호를 release로 바꾼다','Action Potential이 axon terminal에 도착하면 막 전압이 변하고 voltage-gated Ca²⁺ channels가 열려요. Ca²⁺가 terminal 안으로 들어오면 neurotransmitter를 담고 있던 synaptic vesicles가 막에 융합할 가능성이 높아져요. Vesicle 속 물질이 cleft에 풀려 나오는 과정을 exocytosis라고 해요.',
  '2단원의 Na⁺는 axon에서 spike가 빠르게 올라가는 과정과 연결하고, 이 단원의 terminal에 들어오는 Ca²⁺는 transmitter release와 연결해요. 예를 들어 Ca²⁺ 유입이 크게 줄면 terminal에 spike가 도착해도 방출이 줄 수 있어요.'],
 ['3. 같은 neurotransmitter라도 receptor에 따라 반응이 달라진다','Neurotransmitter는 틈을 확산해 postsynaptic receptor에 결합해요. Ionotropic receptor는 결합에 반응하는 ion channel이어서 빠르게 전류를 바꿀 수 있어요. Metabotropic receptor는 세포 안 신호 전달을 거쳐 ion channels나 다른 세포 기능에 영향을 주며, 반응이 더 느리게 시작하거나 더 오래 갈 수 있어요.',
  '예를 들어 acetylcholine은 skeletal muscle의 nicotinic receptor에서 빠르게 ion channel을 열어요. 다른 조직에 있는 muscarinic receptor에는 세포 내부 신호 전달을 통해 작용해요. 이름이 같은 neurotransmitter라도 어떤 receptor가 받는지 확인해야 반응을 예측할 수 있어요.'],
 ['4. EPSP와 IPSP를 동시에 받으면','EPSP는 excitatory postsynaptic potential이에요. 예를 들어 양이온이 들어와 막이 덜 음수가 되면 threshold에 가까워져요. IPSP는 inhibitory postsynaptic potential이에요. 막 전압을 더 낮추는 경우도 있고, 막을 통과하는 전류가 쉬워져 동시에 들어온 excitatory input의 효과를 줄이는 경우도 있어요.',
  '두 입력을 받았다고 꼭 spike가 생기지는 않아요. Axon initial segment 쪽에 전달된 여러 입력의 순 효과가 threshold에 닿아야 해요. EPSP 한 번의 크기와 전체 Action Potential의 크기는 서로 다른 값이에요.'],
 ['5. 가까이 들어온 입력은 합쳐질 수 있다','한 synapse에서 EPSP가 짧은 간격으로 반복되면 앞 반응이 사라지기 전에 뒤 반응이 겹쳐요. 이를 temporal summation이라고 해요. 여러 synapses에서 비슷한 시각에 들어온 입력이 합쳐지는 것은 spatial summation이에요.',
  '단순 예제에서 resting voltage가 −70 mV, threshold가 −55 mV예요. axon initial segment에서 +8 mV 효과 두 개가 완전히 겹친다면 −54 mV까지 올라가요. 같은 순간 −4 mV 효과도 더하는 단순 모형에서는 −58 mV예요. 실제 뉴런에서는 입력 위치, 간격, channel 상태 때문에 결과가 단순 덧셈과 다를 수 있어요.'],
 ['6. 신호를 멈춰야 다음 신호가 구별된다','Synaptic cleft의 neurotransmitter는 transporter에 의해 presynaptic cell이나 주변 glia로 들어갈 수 있어요. 이를 reuptake라고 해요. 일부는 효소에 의해 분해되거나 cleft 밖으로 확산돼요. 예를 들어 acetylcholinesterase는 acetylcholine을 분해해 신호를 끝내는 데 기여해요.',
  '신호의 어느 단계가 달라졌는지 알아보려면 presynaptic spike, release, postsynaptic response를 따로 생각해요. Spike와 release가 평소와 같지만 postsynaptic response가 작다면 receptor나 다음 세포의 조건을 살펴볼 수 있어요. 반응이 더 오래 지속된다면 clearance가 달라졌는지도 후보로 남겨요.']
],['같은 spike인데 다음 세포의 반응이 작아졌다면','Axon terminal에서 Action Potential은 그대로 기록되지만 Ca²⁺ 유입이 줄었어요. Neurotransmitter release와 postsynaptic response는 어떻게 변할까요? 어떤 기록을 더 보면 설명을 확인할 수 있나요?','Ca²⁺ 유입이 줄면 vesicle fusion과 transmitter release가 줄 가능성이 있어요. Receptor 조건이 같다면 postsynaptic response도 작아질 수 있어요. Cleft로 방출된 양을 비교하고, 다음 세포가 같은 양의 neurotransmitter를 받았을 때도 평소처럼 반응하는지 확인하면 release와 receptor 효과를 구분할 수 있어요.'],[
 ['Chemical synapse의 cleft를 건너는 것은?','Neurotransmitter',['Axon 전체','Synaptic vesicle 전체','Presynaptic Action Potential 자체'],'방출된 물질이 cleft를 확산해요.'],
 ['Terminal에서 vesicle fusion을 촉발하는 변화는?','Ca²⁺ 유입 증가',['K⁺ 농도가 영구히 같아짐','Postsynaptic nucleus 이동','Myelin 용해'],'Voltage-gated Ca²⁺ channels가 terminal에서 열려요.'],
 ['Ionotropic receptor의 빠른 효과는?','Neurotransmitter 결합으로 ion channel이 열리거나 조절돼요.',['DNA가 늘어나요.','Axon 길이가 늘어나요.','모든 반응이 수 시간 뒤 시작돼요.'],'Receptor 자체가 ligand-gated ion channel이에요.'],
 ['같은 neurotransmitter가 서로 다른 효과를 내는 이유는?','Receptor와 받는 세포의 조건이 다를 수 있어요.',['같은 물질은 항상 똑같은 세포 반응을 내요.','Cleft가 없어져요.','Neurotransmitter가 곧 Action Potential이에요.'],'신호를 받은 쪽의 receptor를 확인해요.'],
 ['한 synapse의 짧은 간격 입력이 겹치면?','Temporal summation',['Spatial summation만','Reuptake','Action Potential의 역전'],'앞 반응이 사라지기 전에 뒤 반응이 겹쳐요.'],
 ['−70 mV에서 +8, +8, −4 mV가 단순히 더해지면?','−58 mV로 예시 threshold −55 mV에 못 미쳐요.',['−54 mV로 threshold를 넘어요.','−82 mV가 돼요.','−55 mV에 정확히 도달해요.'],'두 excitatory 효과의 합은 +16 mV이고 inhibitory 효과를 더하면 +12 mV예요.'],
 ['Reuptake는 어떤 과정인가요?','Transporter가 방출된 neurotransmitter를 세포 쪽으로 가져와요.',['Vesicle이 cleft 전체를 가로질러요.','Presynaptic spike가 강해져요.','Receptor가 DNA를 복제해요.'],'Cleft에서 transmitter가 제거되는 경로 중 하나예요.'],
 ['Spike와 release는 같은데 postsynaptic response만 작아졌다면?','Postsynaptic receptor와 세포 상태를 점검해요.',['Spike가 도착하지 않았다고 결론 내요.','Ca²⁺ 유입이 반드시 0이라고 결론 내요.','모든 chemical synapse가 electrical synapse로 바뀌었어요.'],'이미 정상인 단계와 달라진 단계를 구분해요.']
]);

const sensoryId = 'neu-101-sensory-coding';
const touchPatterns = [
  {spikes:[0.3,0.65,1.05,1.45,1.85], stronger:false},
  {spikes:[0.24,0.41,0.58,0.75,0.92,1.09,1.26,1.43,1.60,1.77,1.94], stronger:true},
  {spikes:[0.24,0.35,0.48,1.95,2.03,2.14], stronger:true}
];
neuroUnits.push({
  id:'neu-101-sensory', title:'4단원 · Sensory Coding',
  lessons:[{
    id:sensoryId, theme:'sensory-coding', title:'피부를 누르는 힘은 어떻게 신경 신호가 될까?',
    heading:'Sensory Transduction에서 Spike Pattern까지',
    intro:'같은 손끝을 약하게 누를 때, 세게 누를 때, 세게 누른 채로 가만히 있을 때의 기록을 비교해요.',
    opening:'', notes:[], labTitle:'압력과 Spike Train 비교',
    instructions:'세 장면에서 압력이 유지되는 동안 spike의 크기, 개수, 타이밍을 각각 비교해 보세요.',
    axis:'Time (s)', max:3,
    states:[
      {label:'Weak pressure', detail:'압력을 유지하는 동안 spike가 드문드문 이어져요. 이 예에서는 5개예요.', values:[0]},
      {label:'Stronger pressure', detail:'같은 관측 시간에 spike 11개가 생겨요. 그래프에서 개별 spike 높이는 같아요.', values:[1]},
      {label:'Rapidly adapting response', detail:'같은 강한 압력에서 다른 sensory neuron의 예예요. 누르기 시작할 때와 뗄 때 spike가 몰려요.', values:[2]}
    ],
    caption:'가상 기록이에요. 위쪽은 피부에 준 압력, 아래쪽은 한 sensory neuron의 spike timing이에요. 실제 개수는 세포와 자극에 따라 달라요.',
    sources:[['OpenStax · Sensory Processes','https://openstax.org/books/biology-2e/pages/36-1-sensory-processes'],['OpenStax · Sensory Perception','https://openstax.org/books/anatomy-and-physiology-2e/pages/14-1-sensory-perception']],
    takeaway:['기억할 것','Sensory system은 어떤 경로가 활성화됐는지, 어떤 세포가 함께 반응했는지, spike가 언제 얼마나 자주 생겼는지를 이용해 자극의 특징을 전달해요.'],
    questions:[]
  }]
});

function drawTouchCoding(ctx, [selected]) {
  const {spikes, stronger} = touchPatterns[selected];
  const x = seconds => 50 + seconds * 145;
  const baseline = 113;
  const pressure = stronger ? 75 : 96;
  ctx.fillStyle = '#11223a';
  ctx.fillRect(0, 0, 430, 280);
  ctx.fillStyle = '#e7eef8';
  ctx.font = '15px system-ui';
  ctx.fillText('Pressure', 50, 43);
  ctx.fillText('Spike train', 50, 160);

  ctx.strokeStyle = '#87e1d1';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x(0), baseline);
  ctx.lineTo(x(0.2), baseline);
  ctx.lineTo(x(0.2), pressure);
  ctx.lineTo(x(1.95), pressure);
  ctx.lineTo(x(1.95), baseline);
  ctx.lineTo(x(2.4), baseline);
  ctx.stroke();

  ctx.strokeStyle = '#627997';
  ctx.beginPath();
  ctx.moveTo(x(0), 209);
  ctx.lineTo(x(2.4), 209);
  ctx.stroke();
  ctx.fillStyle = '#ffd176';
  for (const time of spikes) ctx.fillRect(x(time) - 1, 178, 3, 31);
  ctx.fillStyle = '#e7eef8';
  ctx.textAlign = 'center';
  for (const time of [0,0.5,1,1.5,2]) ctx.fillText(String(time), x(time), 240);
  ctx.fillText('Time (s)', 224, 263);
}

addStudy(sensoryId,['Sensory Transduction을 설명하고, sensory signals에서 자극의 종류·세기·위치·시간에 관한 단서를 읽는다.'],[
 ['1. 손끝을 누르면 어디서 전압이 바뀔까?','Stimulus는 감각을 일으킬 수 있는 변화예요. 손끝을 누르면 피부와 nerve ending이 변형돼요. 어떤 mechanoreceptor에서는 이 변형에 반응해 ion channels가 열리고 막을 가로지르는 전류가 바뀌어요. 물리적 자극을 세포의 전기적 변화로 바꾸는 과정을 Sensory Transduction이라고 해요.',
  '처음 생기는 작은 전압 변화를 여기서는 receptor potential이라고 불러요. 이 변화는 자극에 따라 크기가 달라질 수 있어요. 피부의 nerve ending처럼 sensory neuron이 자극을 직접 받는 경우, 가까운 spike 생성 지점에서 threshold를 넘으면 Action Potential이 이어져요. 별도의 receptor cell이 자극을 감지하고 신호를 sensory neuron에 넘기는 감각도 있어요.'],
 ['2. 얼마나 셌는지 · Firing Rate와 Recruitment','2단원에서 한 뉴런의 spike는 비슷한 조건에서 거의 일정한 크기였어요. 감각 자극이 강해지면 한 뉴런에서 일정 시간에 spike가 더 자주 생길 수 있어요. 이것이 firing rate예요. 예를 들어 0.5초 동안 10개라면 그 구간의 평균은 20 spikes/s예요. 같은 관측 길이로 세거나 초당 값으로 바꿔 비교해요.',
  '더 강하게 누르면 이미 반응하던 뉴런의 firing rate가 올라가고, 조건에 따라 이전에는 threshold를 넘지 못했던 다른 뉴런도 반응하기 시작해요. 이를 recruitment라고 해요. 따라서 한 뉴런의 활동과 여러 뉴런의 활동을 살펴보면 세기에 관한 서로 다른 단서를 얻을 수 있어요.'],
 ['3. 어떤 종류의 자극인지 · Sensory Modality','촉각과 온도처럼 감각의 종류를 sensory modality라고 해요. Mechanoreceptors는 변형에, thermoreceptors는 온도 변화에 민감한 예예요. 신호가 어디로 가는지도 중요해요. 여러 감각의 axon에서 Action Potential이 비슷한 모양이더라도 연결된 회로에 따라 전달되는 정보가 달라요.',
  '가령 피부에 닿는 압력과 따뜻함이 동시에 느껴지면 한 종류의 채널이 두 경험을 모두 전달한다고 볼 필요가 없어요. 서로 다른 receptor와 경로가 함께 활동할 수 있어요. 어떤 modality가 들어왔는지는 spike 높이보다 어느 경로가 활성화되었는지에서 단서를 얻어요.'],
 ['4. 어디를 눌렀는지 · Receptive Field','한 sensory neuron의 receptive field는 자극했을 때 그 뉴런의 반응을 바꿀 수 있는 영역이에요. 여러 receptive fields가 겹쳐 있는 피부에서는 어느 뉴런이 가장 활발하고 주변 뉴런은 얼마나 반응하는지 비교해 자극 위치를 더 잘 구분할 수 있어요.',
  '손끝과 팔뚝에 같은 간격으로 두 점을 대어 보면 손끝에서 두 점을 구별하기 쉬운 경우가 많아요. 손끝은 작은 receptive fields와 높은 receptor 밀도가 위치 구분에 도움을 줘요. 실제 판별에는 여러 뉴런의 반응 패턴과 CNS의 처리도 관여해요.'],
 ['5. 얼마나 오래 눌렀는지 · Adaptation','일정한 압력을 주어도 시간이 지나며 sensory neuron의 반응이 줄 수 있어요. 이를 sensory adaptation이라고 해요. Rapidly adapting response는 압력을 시작하거나 뗄 때처럼 변화가 생기는 순간을 잘 보여 줘요. Slowly adapting response는 압력을 유지하는 동안에도 spike가 이어져 계속 닿아 있다는 단서를 줘요.',
  '그래프에서 두 번째와 세 번째 장면은 입력 압력이 같아요. 두 번째에서는 spike가 유지되는 반면, 세 번째에서는 시작과 끝에 몰려요. 따라서 중간 1초만 보면 세 번째 뉴런이 자극을 거의 받지 않은 것처럼 보이지만, 전체 기록을 보면 변화 순간에 반응한 것을 알 수 있어요.'],
 ['6. 짧은 기록에서 무엇까지 말할 수 있을까?','두 기록의 firing rate를 비교하기 전에 같은 뉴런에서 잰 것인지, 관측 길이와 자극 지속 시간이 같은지 확인해요. 자극 직후 0.2초와 자극을 유지한 1초는 서로 다른 정보를 담아요. Spike가 줄었다면 자극이 약해졌을 수도 있고, 같은 자극에 adaptation이 생겼을 수도 있어요.',
  '자극 세기 때문인지 알아보려면 같은 위치에서 두 세기를 각각 짧게 주고 같은 길이의 시간창에서 비교해요. Adaptation을 알아보려면 한 세기를 일정하게 유지하면서 시작 구간과 나중 구간을 비교해요. 어떤 조건을 바꿨고 어떤 값을 쟀는지 한 문장으로 구분하면 결론이 명확해져요.']
],['압력은 그대로인데 spike가 줄어들었다면','압력을 2초간 일정하게 유지했어요. 기록 A는 처음과 끝에 spike가 몰리고, 기록 B는 중간에도 spike가 계속 나와요. 어떤 기록이 변화 순간에 더 민감한가요? A의 중간에 spike가 드물다는 이유만으로 실제 압력이 약했다고 말할 수 있을까요?','A는 변화 순간에 더 민감한 rapidly adapting response와 맞아요. B는 자극이 유지된다는 정보를 더 오래 전달해요. A의 중간 spike 수만으로 압력이 약했다고 판단하기 어려워요. 압력 기록과 함께 보고 시작·유지·종료 구간을 구분해야 해요.'],[
 ['Sensory Transduction의 예는?','피부 변형으로 ion channel이 열리고 전압이 달라져요.',['Spike 모양이 다른 뉴런으로 그대로 복사돼요.','뼈가 muscle을 직접 자극해요.','손끝의 위치가 움직이지 않아요.'],'물리적 자극이 세포의 전기적 변화로 바뀌어요.'],
 ['같은 뉴런에서 더 강한 압력이 주로 바꿀 수 있는 것은?','일정 시간 동안 생기는 spike의 개수',['모든 spike의 높이가 압력과 같은 비율로 증가','뉴런의 연결 위치가 즉시 바뀜','모든 spike의 종류가 달라짐'],'단계별 그래프에서 개별 spike 높이는 같아요.'],
 ['0.5초 동안 10개의 spike가 생기면 평균 firing rate는?','20 spikes/s',['5 spikes/s','10 spikes/s','0.5 spikes/s'],'10을 0.5초로 나눠요.'],
 ['Recruitment를 보여 주는 것은?','더 강한 압력에서 반응하는 뉴런 수가 늘어요.',['같은 뉴런의 spike 높이만 커져요.','한 뉴런의 모든 spike가 사라져요.','휴식 중 막전위가 항상 0이에요.'],'새로운 뉴런이 반응에 참여해요.'],
 ['촉각과 온도를 구분하는 데 중요한 단서는?','어느 receptor와 sensory pathway가 활성화됐는지',['Spike 높이가 항상 몇 배 다른지','같은 장비로 재었는지','손끝을 누른 시간만'],'감각 경로는 서로 다른 종류의 입력을 전달해요.'],
 ['Receptive field란 무엇인가요?','자극하면 해당 뉴런의 반응이 바뀔 수 있는 영역',['Spike 하나의 지속 시간','두 뉴런 사이의 틈','자극에 필요한 최소 압력 값'],'공간의 어디를 자극했는지와 관련 있어요.'],
 ['압력의 시작과 끝에만 spike가 몰리는 반응은?','Rapidly adapting response',['꾸준한 slowly adapting response','항상 매우 약한 압력','Reuptake'],'자극이 변하는 순간에 반응이 두드러져요.'],
 ['압력이 계속되는 중 spike가 줄면 무엇을 먼저 비교할까요?','압력 자체가 일정했는지와 기록한 구간',['항상 압력이 떨어졌다고 결론 내요.','Spike 개수 대신 피부색만 봐요.','모든 receptor가 고장 났다고 결론 내요.'],'자극 기록과 spike timing을 함께 보면 adaptation을 구분할 수 있어요.']
]);

const motorId = 'neu-101-motor-feedback';
neuroUnits.push({
  id:'neu-101-motor', title:'5단원 · Motor Control과 Feedback',
  lessons:[{
    id:motorId, theme:'motor-feedback', title:'예상보다 무거운 컵을 들면 손은 어떻게 힘을 맞출까?',
    heading:'Feedforward, Sensory Feedback, Motor Adaptation',
    intro:'컵을 들기 전에 힘을 예상하고, 들어 올리는 중에 결과를 느끼고, 다음 시도에 그 경험을 써요. 같은 동작 안에서 세 과정이 어떻게 이어지는지 살펴봐요.',
    opening:'', notes:[], labTitle:'컵을 드는 동안 오가는 신호',
    instructions:'세 장면을 바꾸며 처음 힘을 정하는 신호, 감각이 돌아오는 신호, 수정된 명령의 방향을 비교해 보세요.',
    axis:'Motor command와 sensory feedback의 방향', max:3,
    states:[
      {label:'1. Feedforward', detail:'들기 전에 예상 무게에 맞춰 첫 motor command를 보내요.', values:[0]},
      {label:'2. Sensory feedback', detail:'컵이 예상만큼 올라오지 않아요. 손과 팔에서 온 sensory feedback이 실제 움직임에 관한 단서를 줘요.', values:[1]},
      {label:'3. Online correction', detail:'되돌아온 feedback을 바탕으로 motor command가 바뀌어 손과 팔의 힘을 조절해요.', values:[2]}
    ],
    caption:'신호 방향을 보여 주는 단순 모형이에요. 실제로는 brain과 spinal cord의 여러 회로가 동시에 작동해요.',
    sources:[['OpenStax · Motor Responses','https://openstax.org/books/anatomy-and-physiology-2e/pages/14-3-motor-responses'],['Neuroscience · Feedforward and Feedback Control','https://www.ncbi.nlm.nih.gov/books/NBK11081/']],
    takeaway:['기억할 것','Feedforward는 이번 움직임을 예상해 시작하고, feedback은 진행 중인 움직임을 조절하는 데 쓰여요. Motor adaptation은 경험에 따라 다음 시도의 명령을 바꿔요.'],
    questions:[]
  }]
});

function drawMotorFeedback(ctx, [step]) {
  ctx.fillStyle = '#11223a';
  ctx.fillRect(0, 0, 430, 280);
  ctx.fillStyle = '#254768';
  ctx.fillRect(65, 24, 300, 49);
  ctx.fillStyle = '#27565d';
  ctx.fillRect(65, 207, 300, 49);
  ctx.textAlign = 'center';
  ctx.font = '16px system-ui';
  ctx.fillStyle = '#ecf5ff';
  ctx.fillText('Brain & spinal cord', 215, 54);
  ctx.fillText('Hand & arm', 215, 237);
  const arrows = [
    {x:130, start:84, end:196, label:step === 2 ? 'Adjusted command' : 'Motor command', active:step !== 1},
    {x:300, start:196, end:84, label:'Sensory feedback', active:step === 1}
  ];
  for (const {x, start, end, label, active} of arrows) {
    const head = end - Math.sign(end - start) * 9;
    ctx.strokeStyle = active ? '#ffd176' : '#6883a3';
    ctx.lineWidth = active ? 4 : 2;
    ctx.beginPath();
    ctx.moveTo(x, start);
    ctx.lineTo(x, end);
    ctx.lineTo(x - 6, head);
    ctx.moveTo(x, end);
    ctx.lineTo(x + 6, head);
    ctx.stroke();
    ctx.font = '13px system-ui';
    ctx.fillStyle = active ? '#ffd176' : '#bdd0e6';
    ctx.textAlign = end > start ? 'left' : 'right';
    ctx.fillText(label, x + (end > start ? 12 : -12), end > start ? 120 : 166);
  }
}

addStudy(motorId,['Feedforward, sensory feedback, online correction과 motor adaptation을 실제 움직임에 연결한다.'],[
 ['1. 컵을 잡는 목표와 몸의 명령','같은 컵이라도 책상에서 조금 들어 올릴 때와 입까지 옮길 때 필요한 움직임이 달라요. Motor control은 목표에 맞춰 움직임을 계획하고 시작하고 조절하는 과정이에요. 여러 근육이 어깨, 팔꿈치, 손목과 손가락에서 함께 힘을 조절해요.',
  'Motor cortex를 포함한 brain의 여러 영역이 움직임에 관여해요. Descending pathways는 brain에서 spinal cord 쪽으로 신호를 보내고, spinal circuits는 이 신호와 감각 입력을 통합해요. 근육에 직접 명령을 전달하는 세포는 alpha motor neuron이에요.'],
 ['2. Feedforward · 컵을 들기 전에 힘을 정한다','겉보기에는 익숙한 빈 컵이라면 손은 비교적 작은 힘으로 들어 올리기 시작할 수 있어요. 이런 초기 명령에는 컵의 크기, 방금 든 경험, 지금 하려는 동작이 반영돼요. 움직인 뒤 결과를 느끼기 전에 예상으로 준비하는 과정이 feedforward control이에요.',
  '손가락으로 컵을 쥐는 힘은 grip force이고, 컵을 위로 끌어올리는 방향의 힘은 이 예에서 load force라고 부를 수 있어요. 미끄러운 컵은 같은 무게라도 grip force를 더 써야 할 수 있어요. 무게와 표면의 마찰은 서로 다른 조건이에요.'],
 ['3. Sensory Feedback · 실제로 얼마나 움직였을까?','컵이 예상보다 무거우면 처음 준 힘으로는 컵이 늦게 들리거나 팔이 예상만큼 움직이지 않아요. Proprioception은 팔을 직접 보고 있지 않아도 관절과 팔의 위치나 움직임을 느낄 수 있게 해요. Muscle spindles는 근육 길이와 그 길이의 변화에 민감해요.',
  'Golgi tendon organs는 근육이 힘을 내면서 힘줄에 걸리는 장력에 관한 정보를 제공해요. 피부의 mechanoreceptors는 컵이 손가락에서 미끄러지기 시작하는 변화에 반응할 수 있어요. Vision도 컵이 얼마나 올라왔는지 확인하는 단서예요. 이 입력들을 함께 쓰면 실제 움직임을 더 잘 추정할 수 있어요.'],
 ['4. Online Correction · 이번 동작의 오차를 줄인다','예상과 달리 컵이 덜 올라가면 돌아온 입력을 이용해 들어 올리는 힘을 더 낼 수 있어요. 손에서 컵이 미끄러지기 시작했다면 grip force를 늘려 대응할 수 있어요. 같은 동작을 하는 도중에 명령을 바꾸는 것을 online correction이라고 해요.',
  'Feedback이 감지되고 근육 힘이 달라지기까지는 시간이 걸려요. 매우 빠른 동작의 첫 부분은 미리 준비한 명령에 더 의존할 수 있어요. 짧은 spinal reflex는 빠른 보정에 기여하며, 목표에 맞게 여러 관절을 조절하는 데는 brain의 경로도 관여해요.'],
 ['5. Motor Adaptation · 다음에도 같은 힘으로 시작할까?','컵을 몇 번 들다 보면 이제 그 컵이 무겁다는 사실을 반영해 처음부터 힘을 더 줄 수 있어요. 같은 시도 안에서 힘을 보정하는 것과, 이전 결과를 이용해 다음 시도의 초기 명령을 바꾸는 것을 구분해요. 후자는 motor adaptation의 예예요.',
  'Cerebellum은 움직임의 감각 결과를 예측하고 오차를 바탕으로 조절하는 데 관여하는 여러 구조 중 하나예요. 무거운 컵에 익숙해진 직후 같은 모양의 가벼운 컵을 들면 처음 힘이 지나쳐 컵이 예상보다 빨리 올라올 수 있어요. 이전 조건에 맞춰 바뀐 명령이 잠깐 남은 결과예요.'],
 ['6. 기록에서 세 가지를 구분하기','동작 전과 동작 중, 그리고 다음 시도의 시작을 비교해요. 첫 시도에서 컵이 거의 안 움직이다가 힘이 늘었다면 진행 중의 조절을 의심할 수 있어요. 다음 시도에서 컵이 움직이기도 전에 더 큰 힘을 준비했다면 예상이 달라졌다는 근거가 돼요.',
  '기록을 비교할 때 컵의 손잡이와 표면을 같게 두고 무게만 바꾸면 어떤 변화 때문인지 판단하기 쉬워요. 각 시도에서 처음 힘, 컵이 움직이기 시작한 시각, 움직인 뒤의 힘을 구분해 적어 보세요. 관찰한 결과와 원인에 대한 해석을 함께 쓰되 두 내용을 구별해요.']
],['한 번은 늦게, 다음에는 바로 올라온 컵','첫 시도에 컵이 거의 움직이지 않다가 손과 팔의 힘이 늘었어요. 두 번째에는 컵이 움직이기 전부터 더 큰 힘을 줬어요. 이 두 변화를 각각 설명하고, 같은 모양의 빈 컵으로 바꿨을 때 첫 움직임을 예측해 보세요.','첫 시도에서 움직임 결과를 느낀 뒤 힘을 더 준 것은 online correction에 해당해요. 두 번째의 큰 초기 힘은 이전 경험을 반영한 feedforward command와 맞아요. 무거운 조건에 맞춰 계속 들어 왔다면 빈 컵은 처음에 예상보다 빠르게 올라갈 수 있어요.'],[
 ['컵을 움직이기 전에 무게를 예상해 힘을 정하는 것은?','Feedforward control',['Sensory feedback만','Reuptake','Muscle spindle 자체'],'결과를 아직 느끼기 전의 준비예요.'],
 ['Muscle spindle이 주로 알려 주는 것은?','근육 길이와 길이의 변화',['컵의 색','피부의 온도만','컵 표면의 재질 이름'],'팔을 직접 보지 않아도 움직임을 느끼는 단서예요.'],
 ['Golgi tendon organ이 제공하는 정보는?','힘줄에 걸리는 장력',['컵의 밝기','소리의 주파수','시냅스 간격'],'근육이 내는 힘과 관련된 단서예요.'],
 ['같은 무게의 컵이 더 미끄러워졌다면?','미끄러짐을 막으려 grip force를 더 쓸 수 있어요.',['무게가 반드시 두 배예요.','Grip force와 load force가 항상 같아요.','피부 정보가 사라져요.'],'표면 마찰과 컵 무게는 다른 조건이에요.'],
 ['컵이 늦게 들린 것을 느끼고 지금 힘을 늘리는 것은?','Online correction',['다음 시도의 motor adaptation만','Receptor potential 자체','아무 감각 없이 한 예측'],'진행 중인 움직임을 보정해요.'],
 ['다음 시도의 초기 힘이 이전 결과에 맞게 바뀌면?','Motor adaptation의 예예요.',['한 번의 spinal reflex만 확인했어요.','감각은 운동과 무관해요.','근육 길이를 잴 수 없어요.'],'이전 결과가 새 시도의 명령에 반영됐어요.'],
 ['빠른 동작에서 미리 준비하는 것이 중요한 이유는?','Feedback을 받아 힘을 조절하는 데 시간이 걸려요.',['Feedback은 언제나 즉시 도착해요.','감각 신호는 늘 근육에서 시작해요.','모든 동작은 결과가 나온 뒤 시작해요.'],'초기 동작에는 이전 경험과 예상이 중요해요.'],
 ['무게가 초기 명령을 바꿨는지 비교하려면?','표면과 손잡이를 같게 하고 무게만 바꿔 움직이기 전 힘을 비교해요.',['컵의 색과 손잡이와 무게를 같이 바꿔요.','동작 뒤의 위치만 기록해요.','한 번의 기록으로 원인을 확정해요.'],'바꾼 조건과 측정 시점을 통제해요.']
]);

const memoryId = 'neu-101-memory-plasticity';
neuroUnits.push({
  id:'neu-101-memory', title:'6단원 · Learning, Memory와 Plasticity',
  lessons:[{
    id:memoryId, theme:'memory-plasticity', title:'연습한 내용은 어떻게 기억으로 남을까?',
    heading:'Learning, Memory와 Synaptic Plasticity',
    intro:'오늘 노트를 읽을 때는 익숙했는데 내일 설명하려니 막힐 수 있어요. 기억을 만드는 과정과, 경험 뒤 synapse의 반응이 달라질 수 있는 원리를 연결해 봐요.',
    opening:'', notes:[], labTitle:'같은 Test Input, 달라진 Synaptic Response',
    instructions:'세 장면에서 Test Input은 같아요. 오른쪽의 Response를 비교하고, 어느 쪽이 바뀌었는지 먼저 설명해 보세요.',
    axis:'Relative Response', max:160,
    states:[
      {label:'Baseline', detail:'기준 반응을 100%로 정했어요. 이후에도 같은 Test Input을 써요.', values:[100]},
      {label:'After LTP', detail:'같은 입력에 반응이 140%예요. 이 예에서는 baseline보다 40% 더 커요.', values:[140]},
      {label:'After LTD', detail:'같은 입력에 반응이 65%예요. 이 예에서는 baseline보다 35% 더 작아요.', values:[65]}
    ],
    caption:'Baseline, LTP, LTD의 가상 비교예요. 세 장면은 한 실험의 시간 순서가 아니며, 막대는 시냅스 반응을 나타내요.',
    sources:[['OpenStax · Learning and Memory','https://openstax.org/books/introduction-behavioral-neuroscience/pages/18-section-summary'],['OpenStax · Synaptic Mechanisms of Long-Term Memory','https://openstax.org/books/introduction-behavioral-neuroscience/pages/18-4-synaptic-mechanisms-of-long-term-memory']],
    takeaway:['기억할 것','Learning은 경험에 따른 변화이고, Memory는 그 변화가 이후에도 쓰이는 방식이에요. Synaptic Plasticity는 이를 뒷받침하는 여러 신경 기전 중 하나예요.'],
    questions:[]
  }]
});

function drawMemoryPlasticity(ctx, [response]) {
  const start = 175;
  const scale = 1.4;
  ctx.fillStyle = '#11223a';
  ctx.fillRect(0, 0, 430, 280);
  ctx.font = '15px system-ui';
  ctx.fillStyle = '#edf5ff';
  ctx.fillText('Test input', 35, 92);
  ctx.fillText('Response', 35, 181);
  ctx.fillStyle = '#9bbdff';
  ctx.fillRect(start, 72, 74, 28);
  ctx.fillStyle = '#87e1d1';
  ctx.fillRect(start, 161, response * scale, 28);
  ctx.fillStyle = '#edf5ff';
  ctx.fillText('Same input', start, 58);
  ctx.fillText(response + '%', start + response * scale - 31, 149);
  const baseline = start + 100 * scale;
  ctx.strokeStyle = '#ffd176';
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(baseline, 155);
  ctx.lineTo(baseline, 201);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.font = '13px system-ui';
  ctx.fillText('Baseline 100%', baseline - 42, 223);
  ctx.fillText('Response normalized to baseline', start, 254);
}

addStudy(memoryId,['Encoding, Consolidation, Retrieval을 구분하고, 같은 Test Input에서 나타나는 LTP와 LTD를 해석한다.'],[
 ['1. 오늘 잘하는 것과 내일 기억하는 것','Learning은 경험이나 연습에 따라 지식이나 행동이 비교적 지속적으로 바뀌는 과정이에요. 연습 중에 같은 문제를 연달아 풀면 방금 본 풀이가 남아 있어 빠르게 답할 수 있어요. 다음 날 풀이를 가리고 새 예시에 설명을 적용해 보면 기억이 얼마나 남았는지 더 잘 알 수 있어요.',
  'Memory는 과거 경험이 이후 생각과 행동에 영향을 줄 수 있게 정보를 유지하고 사용하는 능력이에요. 피곤함, 힌트, 문제 형식도 지금의 Performance에 영향을 주므로 한 번의 점수만으로 Learning의 정도를 판단하기는 어려워요.'],
 ['2. Encoding, Consolidation, Retrieval','Encoding은 본 정보를 나중에 쓸 수 있는 형태로 처리하는 과정이에요. 예를 들어 “Ca²⁺ entry”를 글자로만 읽는 것보다, Ca²⁺가 들어온 뒤 vesicle이 왜 release하는지 자기 말로 설명하면 의미를 연결해 기억할 수 있어요.',
  'Consolidation은 새 기억이 시간이 지나며 더 안정되는 과정이에요. 수면이 이 과정에 도움을 줄 수 있어요. Retrieval은 나중에 기억을 불러오는 과정이에요. 익숙한 단어를 보고 알아보는 Recognition과, 보지 않고 떠올리는 Recall은 요구하는 것이 달라요.'],
 ['3. 기억의 종류와 Hippocampus','Working Memory는 전화번호를 잠시 머릿속에 두거나 숫자를 계산하는 동안 정보를 유지하고 다루는 데 쓰여요. 오래 남는 기억 중 Declarative Memory는 말로 표현할 수 있는 사건이나 사실을 포함해요. Procedural Memory는 자전거 타기처럼 연습을 통해 익히는 기술에 관여해요.',
  'Hippocampus는 새 사건 기억의 형성과 시간·장소 같은 단서를 연결하는 데 중요해요. 기술과 습관에는 Basal Ganglia와 Cerebellum을 포함한 여러 회로가 기여해요. 한 가지 행동도 여러 기억 과정이 함께 쓰일 수 있어요. 배구의 규칙을 말하는 것과 공을 받아 넘기는 기술을 예로 구분해 보세요.'],
 ['4. Synaptic Plasticity · 같은 입력에도 반응이 달라질 수 있다','3단원에서 같은 신호라도 receptor와 세포 상태에 따라 반응이 달랐어요. Synaptic Plasticity는 이전 활동에 따라 synapse가 신호를 전달하는 강도가 달라지는 성질이에요. 실험에서는 같은 Test Input을 주고 postsynaptic response를 전후에 재면 반응이 얼마나 달라졌는지 볼 수 있어요.',
  '예를 들어 처음 반응이 2 mV였고 나중에는 2.8 mV라면 baseline 대비 140%예요. 1.3 mV라면 65%예요. 이때 바뀐 값은 postsynaptic response이며, 그림만으로 presynaptic release와 postsynaptic receptor 중 어느 쪽이 변했는지 확정할 수는 없어요.'],
 ['5. LTP와 LTD · 강화와 약화가 둘 다 필요하다','LTP(Long-Term Potentiation)는 synaptic response가 오래 증가하는 변화이고, LTD(Long-Term Depression)는 오래 감소하는 변화예요. 실제 실험에서는 시간을 두고 다시 측정해 변화가 지속되는지 봐요. 자극 직후 잠깐 큰 반응 하나를 봤다고 LTP라고 결론 내리기에는 부족해요.',
  'Hippocampus의 일부 synapses에서는 적절한 활동이 반복될 때 NMDA receptor를 통해 Ca²⁺가 들어오고, 이후 AMPA receptors가 막에서 늘어나 같은 glutamate 입력에 더 크게 반응하는 예가 있어요. 다른 활동 조건에서는 AMPA receptors가 줄고 반응이 작아질 수도 있어요. 기억 하나와 synapse 하나를 일대일로 대응시키기보다는, 여러 synapses가 바뀌는 회로 수준까지 생각해요.'],
 ['6. 공부한 뒤 직접 확인하기','예를 들어 6개의 개념을 공부한 직후에는 노트를 덮고 각각을 한 문장으로 설명해 봐요. 다음 날에는 순서를 섞어 다시 설명하고, 정의를 말하는 문제와 새 상황에 적용하는 문제를 구분해서 기록해요. 같은 길이의 복습 시간을 두고 Recall과 적용 결과를 따로 보면 무엇을 다시 공부할지 분명해져요.',
  '두 방법을 비교하고 싶다면 주제 난이도, 공부 시간과 시험 지연 시간을 비슷하게 맞춰요. 한쪽은 읽고 다른 쪽은 읽은 뒤 기억을 꺼내 보는 방식으로 연습할 수 있어요. 이 비교에서 알 수 있는 것은 본인의 수행 차이예요. 어느 사람의 synapse가 얼마나 바뀌었는지는 별도의 기록이 필요해요.']
],['시험 점수와 Synaptic Response를 함께 해석하기','어제 공부한 내용을 오늘 힌트 없이 설명할 수 있었어요. 별도의 가상 실험에서는 같은 Test Input에 2 mV였던 반응이 2.8 mV로 증가해 30분 뒤에도 유지됐어요. 각각 어떤 근거를 주며, 둘을 바로 같은 원인으로 연결할 수 있을까요?','첫 결과는 지연 뒤에도 내용을 Retrieval할 수 있었다는 행동 근거예요. 두 번째는 같은 입력에 반응이 baseline의 140%로 지속된 예라 LTP와 맞아요. 두 관찰만으로 공부한 기억이 바로 그 synapse에서 생겼다고 특정할 수는 없어요.'],[
 ['오늘 연습 결과만으로 내일 기억을 예측하기 어려운 이유는?','힌트와 방금 풀이한 경험이 지금의 Performance에 영향을 줘요.',['오늘 Performance는 언제나 장기 기억과 같아요.','연습 중에는 Encoding이 일어나지 않아요.','시간을 두고 확인할 필요가 없어요.'],'조건을 맞춰 나중에 다시 확인해요.'],
 ['처음 본 정보를 의미와 연결해 처리하는 것은?','Encoding',['Retrieval','Reuptake','Repolarization'],'새 정보를 나중에 쓸 수 있게 처리해요.'],
 ['노트를 덮고 정의를 떠올리는 것은?','Recall을 이용한 Retrieval',['Recognition만','Consolidation만','Temporal summation'],'힌트 없이 기억을 꺼내는 과제예요.'],
 ['자전거를 타는 기술에 특히 필요한 기억은?','Procedural Memory',['Working Memory만','사건의 날짜만 기억하는 능력','Sensory adaptation'],'배운 기술을 행동으로 보여 주는 예예요.'],
 ['같은 입력에 2 mV에서 2.8 mV가 되었다면?','Baseline의 140%예요.',['Baseline의 40%예요.','Baseline의 200%예요.','Baseline보다 작아요.'],'2.8을 2로 나누고 100%를 곱해요.'],
 ['LTP와 맞는 결과는?','같은 Test Input에서 더 큰 반응이 시간이 지난 뒤에도 유지돼요.',['더 강한 Test Input에 당장 큰 반응이 나와요.','반응이 계속 약해져요.','한 번도 baseline을 재지 않았어요.'],'입력을 맞추고 변화의 지속 여부를 확인해요.'],
 ['LTD와 맞는 결과는?','같은 입력에서 나타난 작은 반응이 지속돼요.',['반응이 잠깐 증가해요.','입력을 두 배로 바꾼 뒤 반응을 재요.','행동을 한 번 더 연습했어요.'],'LTD는 오래 지속되는 synaptic weakening이에요.'],
 ['공부한 뒤 점수가 올랐다면 어디까지 말할 수 있나요?','기록한 조건에서 Performance가 좋아졌어요.',['특정 synapse의 receptor 개수를 확정해요.','Hippocampus가 모든 기억을 저장한다고 결론 내요.','모든 synapse에서 LTP가 일어났어요.'],'행동 자료와 세포 자료가 각각 뒷받침하는 결론을 구분해요.']
]);

const evidenceId = 'neu-101-experimental-evidence';
const evidenceCases = [
  {comparison:[100,102,101], paired:[100,137,132]},
  {comparison:[100,131,128], paired:[100,137,132]},
  {comparison:null, paired:[100,137,132]}
];
neuroUnits.push({
  id:'neu-101-evidence', title:'7단원 · Experiments와 Data Interpretation',
  lessons:[{
    id:evidenceId, theme:'experimental-evidence', title:'이 그래프로 어디까지 결론 내릴 수 있을까?',
    heading:'Synaptic Response를 비교하고 결론의 범위 정하기',
    intro:'6단원에서 같은 입력에 synapse가 더 크게 반응하는 모습을 봤어요. 이번에는 두 조건을 비교하면서 같은 그래프도 어떤 정보가 있느냐에 따라 다르게 해석되는 이유를 살펴봐요.',
    opening:'', notes:[], labTitle:'같은 증가, 서로 다른 근거',
    instructions:'세 장면의 주황색 선은 같아요. 청록색 Comparison 선이 추가되거나 빠질 때 결론이 어떻게 달라지는지 먼저 적어 보세요.',
    axis:'Response (% of baseline)', max:160,
    states:[
      {label:'A · Stable comparison', detail:'30분 뒤 Paired stimulation은 132%, Comparison은 101%예요. 두 조건의 변화량 차이는 31 percentage points예요.', values:[0]},
      {label:'B · Both increase', detail:'두 조건 모두 증가했어요. 30분 뒤 132%와 128%의 차이 4 percentage points만으로 효과를 확정하기는 어려워요.', values:[1]},
      {label:'C · No comparison', detail:'Comparison 자료가 없어요. 32% 증가를 읽을 수 있지만, Paired stimulation 때문에 증가했는지는 이 기록만으로 구분하기 어려워요.', values:[2]}
    ],
    caption:'가상 평균값이에요. 각 선은 자기 조건의 baseline을 100%로 두고 계산했어요. 0분과 후속 측정 사이의 선은 읽기 쉽게 연결한 것이며, 사이 모든 순간을 측정했다는 뜻은 아니에요.',
    sources:[['OpenStax · Approaches to Research','https://openstax.org/books/psychology-2e/pages/2-2-approaches-to-research'],['OpenStax · Synaptic Mechanisms of Long-Term Memory','https://openstax.org/books/introduction-behavioral-neuroscience/pages/18-4-synaptic-mechanisms-of-long-term-memory']],
    takeaway:['기억할 것','그래프에서 직접 읽은 관찰, 비교가 뒷받침하는 해석, 추가 실험이 필요한 설명을 구분해요.'],
    questions:[]
  }]
});

function drawExperimentalEvidence(ctx, [selected]) {
  const {comparison, paired} = evidenceCases[selected];
  const x = time => 68 + time * 10.7;
  const y = response => 205 - (response - 80) * 2.32;
  ctx.fillStyle = '#11223a';
  ctx.fillRect(0, 0, 430, 280);
  ctx.font = '13px system-ui';
  ctx.fillStyle = '#edf5ff';
  ctx.fillText('Response (% of baseline)', 18, 28);
  for (const level of [80, 100, 120, 140]) {
    ctx.fillStyle = level === 100 ? '#7d97b7' : '#395372';
    ctx.fillRect(x(0), y(level), 321, 1);
    ctx.fillStyle = '#edf5ff';
    ctx.fillText(String(level), 31, y(level) + 4);
  }
  const times = [0, 10, 30];
  ctx.textAlign = 'center';
  for (const time of times) ctx.fillText(String(time), x(time), 224);
  ctx.fillText('Time after baseline (min)', 228, 247);

  const series = comparison ? [
    {values:comparison, color:'#87e1d1', label:'Comparison', legendX:302, dashed:true},
    {values:paired, color:'#ffd176', label:'Paired stimulation', legendX:129, dashed:false}
  ] : [{values:paired, color:'#ffd176', label:'Paired stimulation', legendX:129, dashed:false}];
  for (const {values, color, label, legendX, dashed} of series) {
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2;
    ctx.setLineDash(dashed ? [5, 4] : []);
    ctx.beginPath();
    ctx.moveTo(x(times[0]), y(values[0]));
    for (let index = 1; index < times.length; index++) ctx.lineTo(x(times[index]), y(values[index]));
    ctx.stroke();
    ctx.setLineDash([]);
    for (let index = 0; index < times.length; index++) {
      ctx.beginPath();
      ctx.arc(x(times[index]), y(values[index]), 4, 0, 2 * Math.PI);
      ctx.fill();
    }
    ctx.fillText(label, legendX, 269);
  }
}

addStudy(evidenceId,['Baseline과 Control Condition을 읽고, 데이터가 지지하는 결론을 정량적으로 쓰며, 추가 자료가 필요한 주장을 구분한다.'],[
 ['1. 같은 Test Input으로 무엇을 잴까?','가상의 실험에서 Paired stimulation 조건에는 두 신호를 맞춰 반복해서 주고, Comparison 조건에는 그 절차를 생략해요. 두 조건 모두 처음과 나중에 같은 세기의 짧은 Test Input을 주고 postsynaptic response를 재요. 실험 절차와 반응을 확인하는 Test Input을 구분하세요.',
  '연구 질문은 “Paired stimulation 이후 같은 입력에 대한 반응이 달라지는가?”예요. 바꾼 조건은 independent variable, 수치로 잰 response는 dependent variable이에요. 행동이나 기억 시험의 점수는 이 예제에서 측정한 값이 아니에요.'],
 ['2. Baseline과 축부터 읽기','Baseline은 절차를 시작하기 전 기록이에요. 이 그래프에서는 각 조건의 baseline을 100%로 놓았어요. 예를 들어 2 mV가 2.64 mV가 되면 132% of baseline, 즉 처음보다 32% 큰 반응이에요. 두 조건이 모두 100으로 시작하더라도 원래 mV 값까지 같았다고 볼 수는 없어요.',
  '가로축은 시간이 흐르는 방향이고 세로축은 원래 전압이 아닌 baseline에 대한 비율이에요. 세로축은 80%부터 시작하므로 선 사이의 높이가 곧 반응의 배수를 뜻하지 않아요. 선의 모양만 보지 말고 30분 점의 값을 직접 읽어요.'],
 ['3. A · 안정적인 비교 조건이 있을 때','30분에서 Paired stimulation은 132%, Comparison은 101%예요. 처음 대비 변화량은 각각 +32와 +1 percentage points이고 두 변화량의 차이는 31 percentage points예요. 같은 기록 조건에서 한쪽에만 뚜렷한 증가가 있는 모양이에요.',
  '두 조건의 차이가 Paired stimulation뿐이도록 배정하고 측정했다면, 이 결과는 그 절차가 반응 증가에 기여했다는 해석을 지지해요. 다만 평균만으로 효과의 정밀도나 반복 가능성까지 알 수는 없어요. 반응이 실제로 30분 뒤에도 컸다는 근거와 더 오래 유지된다는 주장을 구분해요.'],
 ['4. B와 C · 같은 주황색 선에서 달라지는 결론','B에서도 Paired stimulation은 132%예요. 하지만 Comparison도 128%라 두 조건의 차이는 4 percentage points예요. 시간이 지나면서 전극 위치나 기록 상태가 달라지는 measurement drift 등 두 조건에 함께 영향을 줄 가능성을 검토해요. 그래프만으로 drift가 있었다고 확정할 수는 없어요.',
  'C에서는 32% 증가를 보고할 수 있지만 비교 기록이 없어요. 이때는 시간이 지나며 원래 생겼을 변화를 직접 추정하기 어려워요. Cause에 관한 문장을 쓰려면 Control Condition이 어떤 대안 설명을 걸러주는지 먼저 말해 보세요.'],
 ['5. 반복이라고 해서 모두 독립 자료는 아니다','한 synapse에 같은 Test Input을 열 번 줬다면 열 번의 기록은 그 synapse의 반응이 얼마나 안정적인지 보는 데 도움이 돼요. 여러 독립적인 준비에서 같은 결과가 반복됐는지는 또 다른 질문이에요. Sample Size를 읽을 때 무엇을 한 개로 셌는지 확인해요.',
  '조건별 평균에 더해 각 독립 관측의 점, Sample Size, 변동을 보여 주는 값이 있으면 결과가 한두 기록에 좌우되는지 판단하기 쉬워요. Error Bar가 있다면 표준편차인지 신뢰구간인지 범례를 봐요. 이 예제에는 그런 정보가 없어서 평균선만으로 Statistical Significance를 판단할 수 없어요.'],
 ['6. 결론을 세 문장으로 나눠 쓰기','첫 문장은 Observation이에요. 예를 들어 “A에서 30분 뒤 두 조건은 132%와 101%였다”라고 써요. 둘째는 Interpretation이에요. “다른 조건을 맞췄다면 Paired stimulation이 지속적인 증가를 만들었을 가능성을 지지한다”처럼 설계 전제를 포함해요.',
  '셋째는 Limitation이에요. 이 데이터로는 presynaptic release가 늘었는지, postsynaptic receptor 반응이 변했는지, 실제 기억 수행이 좋아졌는지 고를 수 없어요. 각각을 묻는 질문에는 release나 receptor를 따로 확인하는 세포 실험, 또는 기억을 직접 시험하는 행동 자료가 필요해요.']
],['32% 증가를 읽은 뒤 어디까지 주장할까?','장면 B에서 두 조건의 30분 값과 차이를 적어 보세요. “Paired stimulation을 받은 쪽 반응이 늘었다”, “그 절차 때문에 반응이 늘었다”, “AMPA receptors가 늘었다” 중 자료가 직접 지지하는 문장을 고르고, 나머지를 확인하는 데 필요한 정보를 하나씩 써 보세요.','B의 값은 132%와 128%로 4 percentage points 차이예요. 처음보다 반응이 늘었다는 관찰은 직접 보여요. 절차의 효과는 독립 반복과 변동 자료, 잘 맞춘 비교 조건을 더 봐야 해요. AMPA receptors가 늘었는지는 receptor를 별도로 측정해야 해요.'],[
 ['이 실험의 dependent variable은?','기록한 postsynaptic response',['Paired stimulation 여부','관측자의 이름','아직 재지 않은 기억 점수'],'실험이 결과로 측정한 값이에요.'],
 ['132% of baseline은 무엇을 뜻하나요?','처음보다 반응이 32% 컸어요.',['처음보다 132% 더 커졌어요.','132 mV를 측정했어요.','반응이 32% 줄었어요.'],'기준값은 100%예요.'],
 ['A의 30분 값 132%와 101%의 차이는?','31 percentage points',['32 percentage points','233 percentage points','101 mV'],'두 비율 수치의 차이를 계산해요.'],
 ['B에서 Comparison도 증가했다면 어떤 해석이 맞나요?','두 조건이 함께 변한 이유도 살펴야 해요.',['절차 하나가 원인이라고 확정해요.','오직 Paired stimulation 조건만 증가했어요.','반응이 전혀 변하지 않았어요.'],'두 조건 모두 증가했으므로 공통 변화 가능성을 봐요.'],
 ['C에서 그래프가 직접 보여 주는 것은?','해당 기록에서 30분 반응이 baseline보다 컸어요.',['절차가 그 증가의 유일한 원인이에요.','반응이 영구히 유지돼요.','모든 참가자의 기억이 좋아졌어요.'],'비교가 없으면 관찰과 원인의 범위가 달라요.'],
 ['한 synapse를 열 번 측정했다면?','한 synapse의 반복 측정과 독립 표본 수를 구분해요.',['독립 synapse 열 개를 측정한 거예요.','항상 모든 측정이 독립적이에요.','표본 단위는 알 필요가 없어요.'],'같은 준비를 여러 번 재는 것은 별개 준비를 반복하는 것과 달라요.'],
 ['세 그래프로 Statistical Significance를 판단할 수 있나요?','평균 외에 표본과 변동, 분석 정보가 필요해요.',['선이 떨어져 보이면 항상 유의해요.','가로축이 시간이면 항상 유의해요.','100% 선을 넘기만 하면 유의해요.'],'그래프는 가상의 평균만 보여 줘요.'],
 ['AMPA receptor 변화까지 주장하려면?','Receptor 변화나 기능을 구분해 재는 추가 자료가 필요해요.',['같은 평균선을 한 번 더 그려요.','축을 확대해 이미지를 키워요.','행동 결과 없이 기억이 생겼다고 적어요.'],'같은 synaptic response 변화도 여러 기전에서 나타날 수 있어요.']
]);
