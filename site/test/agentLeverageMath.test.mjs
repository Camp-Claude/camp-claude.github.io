import assert from 'node:assert/strict';
import test from 'node:test';

import {
  calculateDynamicFrontier,
  calculateHandoffScenario,
  calculateLeverageScenario,
  calculateRungs,
  findBestQualityBar,
  findOptimalHandoff,
} from '../src/lib/agentLeverageMath.mjs';

const baseConfig = {
  budgetMinutes: 240,
  soloMinutes: 240,
  minHumanMinutes: 10,
  reviewMinutesAtPerfect: 70,
  agentFloor: 0.8,
  qualityCeiling: 1,
  qaExponent: 2,
};

test('calculates the quadratic QA curve and leverage for a target quality', () => {
  const scenario = calculateLeverageScenario({
    ...baseConfig,
    targetQuality: 0.95,
  });

  assert.equal(scenario.humanMinutes, 43.75);
  assert.equal(scenario.capacity, 5.49);
  assert.equal(scenario.leverage, 5.49);
  assert.equal(scenario.timeSavedMinutes, 196.25);
});

test('calculates discrete rungs as the value lift required to justify more QA time', () => {
  const rungs = calculateRungs({
    ...baseConfig,
    qualityRungs: [0.8, 0.85, 0.9, 0.95, 1],
  });

  assert.deepEqual(
    rungs.map((rung) => ({
      from: rung.fromQuality,
      to: rung.toQuality,
      humanMinutes: rung.toHumanMinutes,
      requiredValueLiftPercent: rung.requiredValueLiftPercent,
      toCapacity: rung.toCapacity,
    })),
    [
      { from: 0.8, to: 0.85, humanMinutes: 13.75, requiredValueLiftPercent: 37.5, toCapacity: 17.45 },
      { from: 0.85, to: 0.9, humanMinutes: 25, requiredValueLiftPercent: 81.82, toCapacity: 9.6 },
      { from: 0.9, to: 0.95, humanMinutes: 43.75, requiredValueLiftPercent: 75, toCapacity: 5.49 },
      { from: 0.95, to: 1, humanMinutes: 70, requiredValueLiftPercent: 60, toCapacity: 3.43 },
    ],
  );
});

test('selects the best quality bar from a value curve by maximizing value per attention minute', () => {
  const linearBest = findBestQualityBar({
    ...baseConfig,
    minimumAcceptableQuality: 0.8,
    valueAtQuality: (quality) => quality,
  });

  assert.equal(linearBest.quality, 0.804);
  assert.equal(linearBest.humanMinutes, 10.02);
  assert.equal(linearBest.capacity, 23.94);

  const winnerTakeAllBest = findBestQualityBar({
    ...baseConfig,
    minimumAcceptableQuality: 0.8,
    valueAtQuality: (quality) => Math.exp(14 * (quality - 0.8)),
  });

  assert.equal(winnerTakeAllBest.quality, 1);
  assert.equal(winnerTakeAllBest.capacity, 3.43);
});

test('calculates human residual QA from the chosen agent handoff point', () => {
  const shared = {
    budgetMinutes: 240,
    soloMinutes: 240,
    targetQuality: 0.92,
    verifyMinutes: 10,
    residualReviewMinutes: 60,
    residualQualitySpan: 0.2,
    humanResidualExponent: 2,
  };

  assert.deepEqual(calculateHandoffScenario({ ...shared, handoffQuality: 0.8 }), {
    targetQuality: 0.92,
    handoffQuality: 0.8,
    humanMinutes: 31.6,
    capacity: 7.59,
    leverage: 7.59,
    timeSavedMinutes: 208.4,
    verifyOnly: false,
  });

  assert.deepEqual(calculateHandoffScenario({ ...shared, handoffQuality: 0.9 }), {
    targetQuality: 0.92,
    handoffQuality: 0.9,
    humanMinutes: 10.6,
    capacity: 22.64,
    leverage: 22.64,
    timeSavedMinutes: 229.4,
    verifyOnly: false,
  });

  assert.deepEqual(calculateHandoffScenario({ ...shared, handoffQuality: 0.92 }), {
    targetQuality: 0.92,
    handoffQuality: 0.92,
    humanMinutes: 10,
    capacity: 24,
    leverage: 24,
    timeSavedMinutes: 230,
    verifyOnly: true,
  });
});

test('finds the weighted-cost optimum by pushing cheap agent work toward its ceiling', () => {
  const optimum = findOptimalHandoff({
    budgetMinutes: 240,
    soloMinutes: 240,
    targetQuality: 0.92,
    verifyMinutes: 10,
    residualReviewMinutes: 60,
    residualQualitySpan: 0.2,
    humanResidualExponent: 2,
    agentStartQuality: 0.8,
    agentQualityCap: 0.9,
    agentStartMinutes: 2,
    agentMinutesAtCap: 20,
    agentCurveExponent: 2,
    humanMinuteWeight: 20,
  });

  assert.equal(optimum.handoffQuality, 0.9);
  assert.equal(optimum.agentMinutes, 20);
  assert.equal(optimum.humanMinutes, 10.6);
  assert.equal(optimum.capacity, 22.64);
  assert.equal(optimum.weightedCost, 232);
});

test('projects leverage as the agent quality ceiling rises over time', () => {
  const forecast = calculateDynamicFrontier({
    budgetMinutes: 240,
    soloMinutes: 240,
    targetQuality: 0.92,
    verifyMinutes: 10,
    residualReviewMinutes: 60,
    residualQualitySpan: 0.2,
    humanResidualExponent: 2,
    agentStartQuality: 0.8,
    agentQualityCap: 0.8,
    agentCapGainPerPeriod: 0.06,
    agentMaxQualityCap: 0.95,
    forecastPeriods: 2,
    agentStartMinutes: 2,
    agentMinutesAtCap: 20,
    agentCurveExponent: 2,
    humanMinuteWeight: 50,
  });

  assert.deepEqual(
    forecast.map((period) => ({
      period: period.period,
      agentQualityCap: period.agentQualityCap,
      handoffQuality: period.handoffQuality,
      humanMinutes: period.humanMinutes,
      leverage: period.leverage,
      retainedApexPercent: period.retainedApexPercent,
    })),
    [
      {
        period: 0,
        agentQualityCap: 0.8,
        handoffQuality: 0.8,
        humanMinutes: 31.6,
        leverage: 7.59,
        retainedApexPercent: 100,
      },
      {
        period: 1,
        agentQualityCap: 0.86,
        handoffQuality: 0.86,
        humanMinutes: 15.4,
        leverage: 15.58,
        retainedApexPercent: 50,
      },
      {
        period: 2,
        agentQualityCap: 0.92,
        handoffQuality: 0.918,
        humanMinutes: 10.01,
        leverage: 23.99,
        retainedApexPercent: 0,
      },
    ],
  );
});
