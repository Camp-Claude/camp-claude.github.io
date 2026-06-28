const DEFAULTS = {
  budgetMinutes: 240,
  soloMinutes: 240,
  minHumanMinutes: 10,
  reviewMinutesAtPerfect: 70,
  agentFloor: 0.8,
  qualityCeiling: 1,
  qaExponent: 2,
  targetQuality: 0.95,
  minimumAcceptableQuality: 0.8,
  searchStep: 0.001,
};

const HANDOFF_DEFAULTS = {
  budgetMinutes: 240,
  soloMinutes: 240,
  targetQuality: 0.92,
  verifyMinutes: 10,
  residualReviewMinutes: 60,
  residualQualitySpan: 0.2,
  humanResidualExponent: 2,
  handoffQuality: 0.8,
  agentStartQuality: 0.8,
  agentQualityCap: 0.92,
  agentStartMinutes: 2,
  agentMinutesAtCap: 20,
  agentCurveExponent: 2,
  humanMinuteWeight: 50,
  handoffSearchStep: 0.001,
  agentCapGainPerPeriod: 0.02,
  agentMaxQualityCap: 1,
  forecastPeriods: 5,
};

function roundTo(value, decimals = 2) {
  if (!Number.isFinite(value)) {
    return value;
  }

  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

function assertFiniteNumber(name, value) {
  if (!Number.isFinite(value)) {
    throw new TypeError(`${name} must be a finite number.`);
  }
}

function assertRange(name, value, min, max) {
  assertFiniteNumber(name, value);

  if (value < min || value > max) {
    throw new RangeError(`${name} must be between ${min} and ${max}.`);
  }
}

function normalizeConfig(config = {}) {
  const normalized = { ...DEFAULTS, ...config };

  assertFiniteNumber('budgetMinutes', normalized.budgetMinutes);
  assertFiniteNumber('soloMinutes', normalized.soloMinutes);
  assertFiniteNumber('minHumanMinutes', normalized.minHumanMinutes);
  assertFiniteNumber('reviewMinutesAtPerfect', normalized.reviewMinutesAtPerfect);
  assertRange('agentFloor', normalized.agentFloor, 0, 1);
  assertRange('qualityCeiling', normalized.qualityCeiling, 0, 1);
  assertRange('targetQuality', normalized.targetQuality, 0, 1);
  assertRange('minimumAcceptableQuality', normalized.minimumAcceptableQuality, 0, 1);
  assertFiniteNumber('qaExponent', normalized.qaExponent);
  assertFiniteNumber('searchStep', normalized.searchStep);

  if (normalized.budgetMinutes <= 0) {
    throw new RangeError('budgetMinutes must be greater than 0.');
  }

  if (normalized.soloMinutes <= 0) {
    throw new RangeError('soloMinutes must be greater than 0.');
  }

  if (normalized.minHumanMinutes < 0) {
    throw new RangeError('minHumanMinutes cannot be negative.');
  }

  if (normalized.reviewMinutesAtPerfect < normalized.minHumanMinutes) {
    throw new RangeError('reviewMinutesAtPerfect must be greater than or equal to minHumanMinutes.');
  }

  if (normalized.qualityCeiling <= normalized.agentFloor) {
    throw new RangeError('qualityCeiling must be greater than agentFloor.');
  }

  if (normalized.qaExponent <= 0) {
    throw new RangeError('qaExponent must be greater than 0.');
  }

  if (normalized.searchStep <= 0 || normalized.searchStep > 0.1) {
    throw new RangeError('searchStep must be greater than 0 and at most 0.1.');
  }

  return normalized;
}

function normalizeHandoffConfig(config = {}) {
  const normalized = { ...HANDOFF_DEFAULTS, ...config };

  assertFiniteNumber('budgetMinutes', normalized.budgetMinutes);
  assertFiniteNumber('soloMinutes', normalized.soloMinutes);
  assertRange('targetQuality', normalized.targetQuality, 0, 1);
  assertRange('handoffQuality', normalized.handoffQuality, 0, 1);
  assertRange('agentStartQuality', normalized.agentStartQuality, 0, 1);
  assertRange('agentQualityCap', normalized.agentQualityCap, 0, 1);
  assertRange('agentMaxQualityCap', normalized.agentMaxQualityCap, 0, 1);
  assertFiniteNumber('verifyMinutes', normalized.verifyMinutes);
  assertFiniteNumber('residualReviewMinutes', normalized.residualReviewMinutes);
  assertFiniteNumber('residualQualitySpan', normalized.residualQualitySpan);
  assertFiniteNumber('humanResidualExponent', normalized.humanResidualExponent);
  assertFiniteNumber('agentStartMinutes', normalized.agentStartMinutes);
  assertFiniteNumber('agentMinutesAtCap', normalized.agentMinutesAtCap);
  assertFiniteNumber('agentCurveExponent', normalized.agentCurveExponent);
  assertFiniteNumber('humanMinuteWeight', normalized.humanMinuteWeight);
  assertFiniteNumber('handoffSearchStep', normalized.handoffSearchStep);
  assertFiniteNumber('agentCapGainPerPeriod', normalized.agentCapGainPerPeriod);
  assertFiniteNumber('forecastPeriods', normalized.forecastPeriods);

  if (normalized.budgetMinutes <= 0) {
    throw new RangeError('budgetMinutes must be greater than 0.');
  }

  if (normalized.soloMinutes <= 0) {
    throw new RangeError('soloMinutes must be greater than 0.');
  }

  if (normalized.verifyMinutes < 0) {
    throw new RangeError('verifyMinutes cannot be negative.');
  }

  if (normalized.residualReviewMinutes < 0) {
    throw new RangeError('residualReviewMinutes cannot be negative.');
  }

  if (normalized.residualQualitySpan <= 0) {
    throw new RangeError('residualQualitySpan must be greater than 0.');
  }

  if (normalized.humanResidualExponent <= 0) {
    throw new RangeError('humanResidualExponent must be greater than 0.');
  }

  if (normalized.agentQualityCap < normalized.agentStartQuality) {
    throw new RangeError('agentQualityCap must be greater than or equal to agentStartQuality.');
  }

  if (normalized.agentMaxQualityCap < normalized.agentStartQuality) {
    throw new RangeError('agentMaxQualityCap must be greater than or equal to agentStartQuality.');
  }

  if (normalized.agentStartMinutes < 0) {
    throw new RangeError('agentStartMinutes cannot be negative.');
  }

  if (normalized.agentMinutesAtCap < normalized.agentStartMinutes) {
    throw new RangeError('agentMinutesAtCap must be greater than or equal to agentStartMinutes.');
  }

  if (normalized.agentCurveExponent <= 0) {
    throw new RangeError('agentCurveExponent must be greater than 0.');
  }

  if (normalized.humanMinuteWeight <= 0) {
    throw new RangeError('humanMinuteWeight must be greater than 0.');
  }

  if (normalized.handoffSearchStep <= 0 || normalized.handoffSearchStep > 0.1) {
    throw new RangeError('handoffSearchStep must be greater than 0 and at most 0.1.');
  }

  if (!Number.isInteger(normalized.forecastPeriods) || normalized.forecastPeriods < 0) {
    throw new RangeError('forecastPeriods must be a non-negative integer.');
  }

  return normalized;
}

export function calculateHumanMinutes(config = {}) {
  const normalized = normalizeConfig(config);
  return roundTo(calculateHumanMinutesRaw(normalized));
}

function calculateHumanMinutesRaw(config = {}) {
  const normalized = normalizeConfig(config);
  const polishRange = normalized.reviewMinutesAtPerfect - normalized.minHumanMinutes;
  const qualityRange = normalized.qualityCeiling - normalized.agentFloor;
  const targetAboveFloor = Math.max(0, normalized.targetQuality - normalized.agentFloor);
  const qualityProgress = Math.min(1, targetAboveFloor / qualityRange);

  return normalized.minHumanMinutes + polishRange * qualityProgress ** normalized.qaExponent;
}

export function calculateLeverageScenario(config = {}) {
  const normalized = normalizeConfig(config);
  const humanMinutesRaw = calculateHumanMinutesRaw(normalized);
  const humanMinutes = roundTo(humanMinutesRaw);
  const capacity = humanMinutesRaw === 0 ? Infinity : normalized.budgetMinutes / humanMinutesRaw;
  const leverage = humanMinutesRaw === 0 ? Infinity : normalized.soloMinutes / humanMinutesRaw;
  const timeSavedMinutes = normalized.soloMinutes - humanMinutesRaw;

  return {
    targetQuality: roundTo(normalized.targetQuality, 3),
    humanMinutes,
    capacity: roundTo(capacity),
    leverage: roundTo(leverage),
    timeSavedMinutes: roundTo(timeSavedMinutes),
    isAgentHelpful: humanMinutes < normalized.soloMinutes,
  };
}

export function calculateRungs(config = {}) {
  const normalized = normalizeConfig(config);
  const qualityRungs = config.qualityRungs ?? [0.8, 0.85, 0.9, 0.95, 1];

  if (!Array.isArray(qualityRungs) || qualityRungs.length < 2) {
    throw new RangeError('qualityRungs must contain at least two quality values.');
  }

  qualityRungs.forEach((quality, index) => {
    assertRange(`qualityRungs[${index}]`, quality, 0, 1);
  });

  return qualityRungs.slice(1).map((toQuality, index) => {
    const fromQuality = qualityRungs[index];
    const fromHumanMinutes = calculateHumanMinutes({
      ...normalized,
      targetQuality: fromQuality,
    });
    const toHumanMinutes = calculateHumanMinutes({
      ...normalized,
      targetQuality: toQuality,
    });
    const requiredValueLiftPercent =
      fromHumanMinutes === 0
        ? Infinity
        : ((toHumanMinutes - fromHumanMinutes) / fromHumanMinutes) * 100;

    return {
      fromQuality: roundTo(fromQuality, 3),
      toQuality: roundTo(toQuality, 3),
      fromHumanMinutes,
      toHumanMinutes,
      requiredValueLiftPercent: roundTo(requiredValueLiftPercent),
      fromCapacity: roundTo(normalized.budgetMinutes / fromHumanMinutes),
      toCapacity: roundTo(normalized.budgetMinutes / toHumanMinutes),
    };
  });
}

export function findBestQualityBar(config = {}) {
  if (typeof config.valueAtQuality !== 'function') {
    throw new TypeError('valueAtQuality must be a function.');
  }

  const normalized = normalizeConfig(config);
  const startQuality = Math.max(normalized.minimumAcceptableQuality, normalized.agentFloor);
  const candidates = [];

  for (
    let quality = startQuality;
    quality <= normalized.qualityCeiling + normalized.searchStep / 2;
    quality += normalized.searchStep
  ) {
    candidates.push(Math.min(normalized.qualityCeiling, roundTo(quality, 3)));
  }

  if (!candidates.includes(normalized.qualityCeiling)) {
    candidates.push(normalized.qualityCeiling);
  }

  let best = null;

  for (const quality of [...new Set(candidates)]) {
    const value = config.valueAtQuality(quality);
    assertFiniteNumber('valueAtQuality result', value);

    const scenario = calculateLeverageScenario({
      ...normalized,
      targetQuality: quality,
    });
    const humanMinutesRaw = calculateHumanMinutesRaw({
      ...normalized,
      targetQuality: quality,
    });
    const valuePerHumanMinute = humanMinutesRaw === 0 ? Infinity : value / humanMinutesRaw;

    if (!best || valuePerHumanMinute > best.valuePerHumanMinute) {
      best = {
        ...scenario,
        quality,
        value: roundTo(value, 4),
        valuePerHumanMinute: roundTo(valuePerHumanMinute, 4),
      };
    }
  }

  return best;
}

function calculateResidualHumanMinutesRaw(config = {}) {
  const normalized = normalizeHandoffConfig(config);
  const residualGap = Math.max(0, normalized.targetQuality - normalized.handoffQuality);

  if (residualGap === 0) {
    return normalized.verifyMinutes;
  }

  return (
    normalized.verifyMinutes +
    normalized.residualReviewMinutes *
      (residualGap / normalized.residualQualitySpan) ** normalized.humanResidualExponent
  );
}

function calculateAgentMinutesRaw(config = {}) {
  const normalized = normalizeHandoffConfig(config);

  if (normalized.handoffQuality > normalized.agentQualityCap) {
    return Infinity;
  }

  if (normalized.handoffQuality <= normalized.agentStartQuality) {
    return normalized.agentStartMinutes;
  }

  const agentQualityRange = normalized.agentQualityCap - normalized.agentStartQuality;

  if (agentQualityRange === 0) {
    return normalized.agentStartMinutes;
  }

  const progress = (normalized.handoffQuality - normalized.agentStartQuality) / agentQualityRange;

  return (
    normalized.agentStartMinutes +
    (normalized.agentMinutesAtCap - normalized.agentStartMinutes) *
      progress ** normalized.agentCurveExponent
  );
}

export function calculateHandoffScenario(config = {}) {
  const normalized = normalizeHandoffConfig(config);
  const humanMinutesRaw = calculateResidualHumanMinutesRaw(normalized);
  const humanMinutes = roundTo(humanMinutesRaw);
  const capacity = humanMinutesRaw === 0 ? Infinity : normalized.budgetMinutes / humanMinutesRaw;
  const leverage = humanMinutesRaw === 0 ? Infinity : normalized.soloMinutes / humanMinutesRaw;

  return {
    targetQuality: roundTo(normalized.targetQuality, 3),
    handoffQuality: roundTo(normalized.handoffQuality, 3),
    humanMinutes,
    capacity: roundTo(capacity),
    leverage: roundTo(leverage),
    timeSavedMinutes: roundTo(normalized.soloMinutes - humanMinutesRaw),
    verifyOnly: normalized.handoffQuality >= normalized.targetQuality,
  };
}

export function findOptimalHandoff(config = {}) {
  const normalized = normalizeHandoffConfig(config);
  const minimumHandoff = Math.min(normalized.agentStartQuality, normalized.targetQuality);
  const maximumHandoff = Math.min(normalized.agentQualityCap, normalized.targetQuality);
  const candidates = [];

  for (
    let quality = minimumHandoff;
    quality <= maximumHandoff + normalized.handoffSearchStep / 2;
    quality += normalized.handoffSearchStep
  ) {
    candidates.push(Math.min(maximumHandoff, roundTo(quality, 3)));
  }

  if (!candidates.includes(maximumHandoff)) {
    candidates.push(roundTo(maximumHandoff, 3));
  }

  let best = null;

  for (const handoffQuality of [...new Set(candidates)]) {
    const agentMinutesRaw = calculateAgentMinutesRaw({
      ...normalized,
      handoffQuality,
    });

    if (!Number.isFinite(agentMinutesRaw)) {
      continue;
    }

    const scenario = calculateHandoffScenario({
      ...normalized,
      handoffQuality,
    });
    const humanMinutesRaw = calculateResidualHumanMinutesRaw({
      ...normalized,
      handoffQuality,
    });
    const weightedCostRaw = agentMinutesRaw + normalized.humanMinuteWeight * humanMinutesRaw;

    if (
      !best ||
      weightedCostRaw < best.weightedCostRaw ||
      (weightedCostRaw === best.weightedCostRaw && handoffQuality > best.handoffQuality)
    ) {
      best = {
        ...scenario,
        handoffQuality,
        agentQualityCap: roundTo(normalized.agentQualityCap, 3),
        agentMinutes: roundTo(agentMinutesRaw),
        weightedCost: roundTo(weightedCostRaw),
        weightedCostRaw,
      };
    }
  }

  const { weightedCostRaw, ...publicBest } = best;
  return publicBest;
}

export function calculateDynamicFrontier(config = {}) {
  const normalized = normalizeHandoffConfig(config);
  const initialGap = Math.max(0, normalized.targetQuality - normalized.agentStartQuality);

  return Array.from({ length: normalized.forecastPeriods + 1 }, (_, period) => {
    const agentQualityCap = roundTo(
      Math.min(
        normalized.agentMaxQualityCap,
        normalized.agentQualityCap + normalized.agentCapGainPerPeriod * period,
      ),
      3,
    );
    const optimum = findOptimalHandoff({
      ...normalized,
      agentQualityCap,
    });
    const retainedGap = Math.max(0, normalized.targetQuality - Math.min(agentQualityCap, normalized.targetQuality));
    const retainedApexPercent = initialGap === 0 ? 0 : (retainedGap / initialGap) * 100;

    return {
      ...optimum,
      period,
      agentQualityCap,
      retainedApexPercent: roundTo(retainedApexPercent),
    };
  });
}

export function valueAtQualityForShape(shape, quality, options = {}) {
  const agentFloor = options.agentFloor ?? DEFAULTS.agentFloor;

  switch (shape) {
    case 'linear':
      return quality;
    case 'threshold':
      return quality >= 0.9 ? 1 : 0.15;
    case 'winnerTakeAll':
      return Math.exp(14 * (quality - agentFloor));
    default:
      throw new RangeError(`Unknown value shape: ${shape}.`);
  }
}
