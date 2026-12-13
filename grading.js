(function (global) {
  function normalizeAnswer(value) {
    return String(value ?? '').replace(/[\s,，]/g, '').replace(/cm²|cm2|cm³|cm3|cm|km²|km2|km³|km3|°/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/²/g, '^2');
  }
  function gradeAnswer(input, problem, calc) {
    const normalized = normalizeAnswer(input);
    if (!normalized || !problem) return false;
    if (problem.pair) {
      const parts = String(input).replace(/[，]/g, ',').split(',').map(normalizeAnswer);
      if (parts.length === 2) return parts.every((value, index) => Math.abs(calc(value) - problem.pair[index]) < 1e-6);
      const polynomial = normalized.match(/^x\^2([+-]\d+(?:\.\d+)?)x([+-]\d+(?:\.\d+)?)$/);
      return Boolean(polynomial) && Math.abs(Number(polynomial[1]) - problem.pair[0]) < 1e-6 && Math.abs(Number(polynomial[2]) - problem.pair[1]) < 1e-6;
    }
    if (problem.geom) {
      const value = Number(normalized);
      const expected = String(problem.ex || '').includes('π') ? problem.v / Math.PI : problem.v;
      return Number.isFinite(value) && Math.abs(value - expected) < 1e-6;
    }
    try { return Math.abs(calc(normalized) - problem.v) < 1e-6; } catch { return false; }
  }
  global.normalizeAnswer = normalizeAnswer;
  global.gradeAnswer = gradeAnswer;
})(window);
