const SESSION_LENGTH = 12;

const FRACTION_TYPES = {
  same_denominator: 'Same denominator',
  same_numerator: 'Same numerator',
  benchmark_half: 'Benchmark: one-half',
  unlike: 'Unlike fractions'
};

const problems = [
  {
    id: 'sd1',
    type: 'same_denominator',
    difficulty: 1,
    left: '3/8',
    right: '5/8',
    correct: 'right',
    strategyTitle: 'Same denominator: compare the top numbers',
    strategyText: 'Both fractions are split into eighths, so the larger numerator is greater. Five eighths is greater than three eighths.',
    note: 'When the bottom number matches, compare how many same-sized pieces you have.',
    visual: { kind: 'bars', leftNum: 3, leftDen: 8, rightNum: 5, rightDen: 8, title: 'Both fractions are measured in eighths' }
  },
  {
    id: 'sd2',
    type: 'same_denominator',
    difficulty: 1,
    left: '7/10',
    right: '4/10',
    correct: 'left',
    strategyTitle: 'Same denominator: compare the top numbers',
    strategyText: 'Because both fractions use tenths, seven tenths is greater than four tenths.',
    note: 'The pieces stay the same size, so only the number of pieces changes.',
    visual: { kind: 'bars', leftNum: 7, leftDen: 10, rightNum: 4, rightDen: 10, title: 'Seven tenths compared with four tenths' }
  },
  {
    id: 'sd3',
    type: 'same_denominator',
    difficulty: 2,
    left: '11/12',
    right: '9/12',
    correct: 'left',
    strategyTitle: 'Same denominator: compare the top numbers',
    strategyText: 'The denominator is the same, so eleven twelfths is greater than nine twelfths.',
    note: 'The same idea still works when the numbers get larger.',
    visual: { kind: 'bars', leftNum: 11, leftDen: 12, rightNum: 9, rightDen: 12, title: 'Both fractions use twelfths' }
  },
  {
    id: 'sn1',
    type: 'same_numerator',
    difficulty: 1,
    left: '2/5',
    right: '2/7',
    correct: 'left',
    strategyTitle: 'Same numerator: compare the size of the pieces',
    strategyText: 'Both fractions have two pieces, but fifths are larger pieces than sevenths, so two fifths is larger.',
    note: 'When the top number matches, the smaller denominator gives the larger fraction.',
    visual: { kind: 'bars', leftNum: 2, leftDen: 5, rightNum: 2, rightDen: 7, title: 'Same number of pieces, different piece size' }
  },
  {
    id: 'sn2',
    type: 'same_numerator',
    difficulty: 1,
    left: '3/8',
    right: '3/6',
    correct: 'right',
    strategyTitle: 'Same numerator: compare the size of the pieces',
    strategyText: 'Both fractions show three pieces, but sixths are larger than eighths, so three sixths is greater.',
    note: 'A larger denominator means each piece is smaller when the numerator stays fixed.',
    visual: { kind: 'bars', leftNum: 3, leftDen: 8, rightNum: 3, rightDen: 6, title: 'Compare eighths with sixths' }
  },
  {
    id: 'sn3',
    type: 'same_numerator',
    difficulty: 2,
    left: '5/9',
    right: '5/11',
    correct: 'left',
    strategyTitle: 'Same numerator: compare the size of the pieces',
    strategyText: 'Five ninths is greater than five elevenths because ninths are larger pieces than elevenths.',
    note: 'This reasoning scales beyond familiar classroom examples.',
    visual: { kind: 'bars', leftNum: 5, leftDen: 9, rightNum: 5, rightDen: 11, title: 'Ninths are larger than elevenths' }
  },
  {
    id: 'bh1',
    type: 'benchmark_half',
    difficulty: 1,
    left: '5/8',
    right: '1/2',
    correct: 'left',
    strategyTitle: 'Use one-half as a benchmark',
    strategyText: 'Half of eight is four, so five eighths is one eighth above one-half.',
    note: 'Benchmarks help you compare quickly without rewriting both fractions.',
    visual: { kind: 'numberLine', leftLabel: '5/8', leftValue: 0.625, rightLabel: '1/2', rightValue: 0.5, title: 'Where each fraction sits on a number line' }
  },
  {
    id: 'bh2',
    type: 'benchmark_half',
    difficulty: 1,
    left: '3/7',
    right: '1/2',
    correct: 'right',
    strategyTitle: 'Use one-half as a benchmark',
    strategyText: 'Half of seven is three and a half, so three sevenths is slightly less than one-half.',
    note: 'This works well when the fraction is close to a familiar benchmark.',
    visual: { kind: 'numberLine', leftLabel: '3/7', leftValue: 3/7, rightLabel: '1/2', rightValue: 0.5, title: 'Compare both values to one-half' }
  },
  {
    id: 'bh3',
    type: 'benchmark_half',
    difficulty: 2,
    left: '7/12',
    right: '1/2',
    correct: 'left',
    strategyTitle: 'Use one-half as a benchmark',
    strategyText: 'Half of twelve is six, so seven twelfths sits one twelfth above one-half.',
    note: 'Once you locate one-half, the comparison becomes easier to trust.',
    visual: { kind: 'numberLine', leftLabel: '7/12', leftValue: 7/12, rightLabel: '1/2', rightValue: 0.5, title: 'Seven twelfths is just above one-half' }
  },
  {
    id: 'ul1',
    type: 'unlike',
    difficulty: 1,
    left: '3/4',
    right: '2/3',
    correct: 'left',
    strategyTitle: 'Unlike fractions: compare with a common idea',
    strategyText: 'Three fourths is greater than two thirds. You can see it visually, or rename them as ninth twelfths and eight twelfths.',
    note: 'For unlike fractions, a benchmark or common denominator can both work.',
    visual: { kind: 'bars', leftNum: 3, leftDen: 4, rightNum: 2, rightDen: 3, title: 'A visual comparison of two unlike fractions' }
  },
  {
    id: 'ul2',
    type: 'unlike',
    difficulty: 1,
    left: '4/9',
    right: '1/2',
    correct: 'right',
    strategyTitle: 'Unlike fractions: use a nearby benchmark',
    strategyText: 'Four ninths is just below one-half because half of nine would be four and a half ninths.',
    note: 'A benchmark can be quicker than forcing a common denominator every time.',
    visual: { kind: 'numberLine', leftLabel: '4/9', leftValue: 4/9, rightLabel: '1/2', rightValue: 0.5, title: 'Four ninths lands just below one-half' }
  },
  {
    id: 'ul3',
    type: 'unlike',
    difficulty: 2,
    left: '5/6',
    right: '7/9',
    correct: 'left',
    strategyTitle: 'Unlike fractions: compare with a common denominator',
    strategyText: 'Rename both fractions in eighteenthths: five sixths is fifteen eighteenthths and seven ninths is fourteen eighteenthths. Fifteen eighteenthths is greater.',
    note: 'This is a precise way to compare fractions that do not line up naturally.',
    visual: { kind: 'bars', leftNum: 15, leftDen: 18, rightNum: 14, rightDen: 18, title: 'Both fractions renamed as eighteenthths' }
  }
];

const state = {
  current: null,
  completed: 0,
  streak: 0,
  longestStreak: 0,
  totalCorrect: 0,
  usedIds: new Set(),
  history: [],
  wrongTypes: {},
  typeStats: buildTypeStats(),
  supportConvertedTypes: new Set()
};

const el = {
  screenStart: document.getElementById('screenStart'),
  screenPractice: document.getElementById('screenPractice'),
  screenSummary: document.getElementById('screenSummary'),
  startSession: document.getElementById('startSession'),
  restartTop: document.getElementById('restartTop'),
  restartSummary: document.getElementById('restartSummary'),
  streakValue: document.getElementById('streakValue'),
  completedValue: document.getElementById('completedValue'),
  progressBar: document.getElementById('progressBar'),
  typeBadge: document.getElementById('typeBadge'),
  questionCounter: document.getElementById('questionCounter'),
  optionLeft: document.getElementById('optionLeft'),
  optionRight: document.getElementById('optionRight'),
  feedbackCard: document.getElementById('feedbackCard'),
  feedbackTone: document.getElementById('feedbackTone'),
  feedbackTitle: document.getElementById('feedbackTitle'),
  feedbackBody: document.getElementById('feedbackBody'),
  feedbackNote: document.getElementById('feedbackNote'),
  visualWrap: document.getElementById('visualWrap'),
  continueButton: document.getElementById('continueButton'),
  summaryLead: document.getElementById('summaryLead'),
  summaryAccuracy: document.getElementById('summaryAccuracy'),
  summaryStreak: document.getElementById('summaryStreak'),
  summaryImproved: document.getElementById('summaryImproved'),
  strongestType: document.getElementById('strongestType'),
  needsPractice: document.getElementById('needsPractice'),
  sessionPattern: document.getElementById('sessionPattern')
};

function buildTypeStats() {
  return Object.keys(FRACTION_TYPES).reduce((acc, key) => {
    acc[key] = { attempts: 0, correct: 0 };
    return acc;
  }, {});
}

function resetState() {
  state.current = null;
  state.completed = 0;
  state.streak = 0;
  state.longestStreak = 0;
  state.totalCorrect = 0;
  state.usedIds = new Set();
  state.history = [];
  state.wrongTypes = {};
  state.typeStats = buildTypeStats();
  state.supportConvertedTypes = new Set();
}

function showScreen(name) {
  [el.screenStart, el.screenPractice, el.screenSummary].forEach(screen => screen.classList.remove('active'));
  if (name === 'start') el.screenStart.classList.add('active');
  if (name === 'practice') el.screenPractice.classList.add('active');
  if (name === 'summary') el.screenSummary.classList.add('active');
}

function startSession() {
  resetState();
  showScreen('practice');
  nextProblem();
}

function getAvailableProblems() {
  const remaining = problems.filter(problem => !state.usedIds.has(problem.id));
  if (remaining.length) return remaining;
  state.usedIds = new Set();
  return [...problems];
}

function chooseNextProblem() {
  const candidates = getAvailableProblems();
  const weighted = candidates.map(problem => {
    let weight = 1;
    const misses = state.wrongTypes[problem.type] || 0;

    if (misses > 0) {
      weight += misses * 1.5;
      if (problem.difficulty === 1) weight += 0.8;
    }

    if (state.completed < 3) weight += 0.2;

    return { problem, weight };
  });

  const total = weighted.reduce((sum, item) => sum + item.weight, 0);
  let roll = Math.random() * total;

  for (const item of weighted) {
    roll -= item.weight;
    if (roll <= 0) return item.problem;
  }

  return weighted[weighted.length - 1].problem;
}

function nextProblem() {
  if (state.completed >= SESSION_LENGTH) {
    showSummary();
    return;
  }

  state.current = chooseNextProblem();
  state.usedIds.add(state.current.id);
  renderProblem();
}

function renderProblem() {
  const problem = state.current;
  el.typeBadge.textContent = FRACTION_TYPES[problem.type];
  el.questionCounter.textContent = `Problem ${state.completed + 1}`;
  el.optionLeft.textContent = problem.left;
  el.optionRight.textContent = problem.right;
  el.optionLeft.disabled = false;
  el.optionRight.disabled = false;
  el.optionLeft.className = 'answer-button';
  el.optionRight.className = 'answer-button';
  el.feedbackCard.className = 'feedback-card hidden';
  el.feedbackTone.textContent = '';
  el.feedbackTitle.textContent = '';
  el.feedbackBody.textContent = '';
  el.feedbackNote.textContent = '';
  el.visualWrap.innerHTML = '';
  updateHeader();
}

function updateHeader() {
  el.streakValue.textContent = state.streak;
  el.completedValue.textContent = `${state.completed} / ${SESSION_LENGTH}`;
  el.progressBar.style.width = `${(state.completed / SESSION_LENGTH) * 100}%`;
}

function answer(side) {
  const current = state.current;
  const isCorrect = side === current.correct;
  const chosenButton = side === 'left' ? el.optionLeft : el.optionRight;
  const correctButton = current.correct === 'left' ? el.optionLeft : el.optionRight;

  el.optionLeft.disabled = true;
  el.optionRight.disabled = true;
  chosenButton.classList.add('is-selected');

  state.completed += 1;
  state.typeStats[current.type].attempts += 1;

  if (isCorrect) {
    state.totalCorrect += 1;
    state.streak += 1;
    state.longestStreak = Math.max(state.longestStreak, state.streak);
    state.typeStats[current.type].correct += 1;
    chosenButton.classList.add('is-correct');

    if ((state.wrongTypes[current.type] || 0) > 0) {
      state.supportConvertedTypes.add(current.type);
      state.wrongTypes[current.type] = Math.max((state.wrongTypes[current.type] || 0) - 1, 0);
    }

    showFeedback({
      kind: 'correct',
      tone: 'Correct',
      title: 'That comparison works',
      body: `You chose ${side === 'left' ? current.left : current.right}, which is greater. The session will keep moving at the same pace.`,
      note: 'Practice stays mixed unless the system sees a weaker pattern worth revisiting.',
      visualHtml: buildVisual(current)
    });
  } else {
    state.streak = 0;
    chosenButton.classList.add('is-wrong');
    correctButton.classList.add('is-correct');
    state.wrongTypes[current.type] = (state.wrongTypes[current.type] || 0) + 1;

    showFeedback({
      kind: 'wrong',
      tone: 'Take a look',
      title: current.strategyTitle,
      body: current.strategyText,
      note: current.note,
      visualHtml: buildVisual(current)
    });
  }

  state.history.push({ id: current.id, type: current.type, correct: isCorrect });
  updateHeader();
}

function showFeedback({ kind, tone, title, body, note, visualHtml }) {
  el.feedbackCard.className = `feedback-card is-${kind}`;
  el.feedbackTone.textContent = tone;
  el.feedbackTitle.textContent = title;
  el.feedbackBody.textContent = body;
  el.feedbackNote.textContent = note;
  el.visualWrap.innerHTML = visualHtml;
}

function buildVisual(problem) {
  const visual = problem.visual;
  if (!visual) return '';

  if (visual.kind === 'bars') {
    return `
      <div class="visual-title">${visual.title}</div>
      <div class="bar-compare">
        <div class="frac-row">
          <label>${problem.left}</label>
          ${buildSegmentBar(visual.leftDen, visual.leftNum)}
        </div>
        <div class="frac-row">
          <label>${problem.right}</label>
          ${buildSegmentBar(visual.rightDen, visual.rightNum)}
        </div>
      </div>
    `;
  }

  if (visual.kind === 'numberLine') {
    return `
      <div class="visual-title">${visual.title}</div>
      <div class="number-line">
        <div class="number-line-track">
          <div class="number-line-base"></div>
          ${buildTick(0, '0')}
          ${buildTick(50, '1/2')}
          ${buildTick(100, '1')}
          ${buildMarker(visual.leftValue * 100, visual.leftLabel, 'marker-a')}
          ${buildMarker(visual.rightValue * 100, visual.rightLabel, 'marker-b')}
        </div>
      </div>
    `;
  }

  return '';
}

function buildSegmentBar(denominator, numerator) {
  const cells = Array.from({ length: denominator }, (_, index) => {
    const filled = index < numerator ? 'filled' : '';
    return `<span class="${filled}"></span>`;
  }).join('');

  return `<div class="segment-bar" style="grid-template-columns: repeat(${denominator}, minmax(0, 1fr));">${cells}</div>`;
}

function buildTick(position, label) {
  return `<div class="tick" style="left:${position}%;"><span>${label}</span></div>`;
}

function buildMarker(position, label, className) {
  return `<div class="marker ${className}" style="left:${position}%;"><span>${label}</span></div>`;
}

function showSummary() {
  showScreen('summary');
  const accuracy = Math.round((state.totalCorrect / SESSION_LENGTH) * 100);
  const statsEntries = Object.entries(state.typeStats).filter(([, value]) => value.attempts > 0);

  const sortedByAccuracy = [...statsEntries].sort((a, b) => {
    const scoreA = a[1].correct / a[1].attempts;
    const scoreB = b[1].correct / b[1].attempts;
    return scoreB - scoreA;
  });

  const strongest = sortedByAccuracy[0]?.[0] || 'same_denominator';
  const needsPractice = sortedByAccuracy[sortedByAccuracy.length - 1]?.[0] || 'unlike';
  const improvedCount = state.supportConvertedTypes.size;

  el.summaryLead.textContent = accuracy >= 75
    ? 'The session stayed direct and steady. Practice remained simple on the surface while still revisiting weaker spots when needed.'
    : 'The session surfaced a few weaker comparison types, then used short feedback to support recovery without turning the drill into a lesson flow.';

  el.summaryAccuracy.textContent = `${accuracy}%`;
  el.summaryStreak.textContent = `${state.longestStreak}`;
  el.summaryImproved.textContent = `${improvedCount}`;
  el.strongestType.textContent = FRACTION_TYPES[strongest];
  el.needsPractice.textContent = FRACTION_TYPES[needsPractice];
  el.sessionPattern.textContent = describePattern(accuracy, improvedCount);
}

function describePattern(accuracy, improvedCount) {
  if (accuracy >= 80) return 'Strong overall performance with light support';
  if (improvedCount >= 2) return 'Performance improved after the drill revisited weaker types';
  if (accuracy >= 60) return 'Mixed performance with a few recurring gaps';
  return 'Needs more guided repetition on weaker comparison types';
}

el.startSession.addEventListener('click', startSession);
el.restartTop.addEventListener('click', () => showScreen('start'));
el.restartSummary.addEventListener('click', startSession);
el.optionLeft.addEventListener('click', () => answer('left'));
el.optionRight.addEventListener('click', () => answer('right'));
el.continueButton.addEventListener('click', nextProblem);

showScreen('start');
