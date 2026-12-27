jest.mock('../../src/js/modules/i18n.js', () => ({
  t: jest.fn((key) => key),
  hasTranslation: jest.fn(() => false),
  onLocaleChange: jest.fn()
}));

jest.mock('../../src/js/modules/stats-manager.js', () => ({
  fetchStats: jest.fn().mockResolvedValue({
    ok: false,
    configured: false,
    total: null,
    giffgaff: null,
    simyo: null
  }),
  animateCount: jest.fn(() => () => {})
}));

const fs = require('fs');
const path = require('path');

describe('home stats rendering', () => {
  let renderStatsTexts;
  let initHomeStats;
  let t;
  let hasTranslation;
  let fetchStats;
  let animateCount;

  beforeAll(() => {
    document.body.innerHTML = `
      <div id="statsOverview" class="reveal" hidden>
        <span id="totalStatsLabel">已累计成功交付 <strong id="totalCount" class="stat-number">--</strong> 次 eSIM</span>
      </div>
      <div id="giffgaffStatBadge" hidden>
        <span id="giffgaffStatsLabel">已成功获取 <strong id="giffgaffCount" class="stat-number">--</strong> 次</span>
      </div>
      <div id="simyoStatBadge" hidden>
        <span id="simyoStatsLabel">已成功获取 <strong id="simyoCount" class="stat-number">--</strong> 次</span>
      </div>
    `;

    ({ renderStatsTexts, initHomeStats } = require('../../src/js/init-home-stats.js'));
    ({ t, hasTranslation } = require('../../src/js/modules/i18n.js'));
    ({ fetchStats, animateCount } = require('../../src/js/modules/stats-manager.js'));
  });

  beforeEach(() => {
    jest.clearAllMocks();
    hasTranslation.mockReturnValue(false);
    t.mockImplementation((key) => key);
    const overviewEl = document.getElementById('statsOverview');
    overviewEl.hidden = true;
    overviewEl.classList.remove('show');
    document.getElementById('giffgaffStatBadge').hidden = true;
    document.getElementById('simyoStatBadge').hidden = true;
    document.getElementById('totalStatsLabel').innerHTML =
      '已累计成功交付 <strong id="totalCount" class="stat-number">12</strong> 次 eSIM';
    document.getElementById('giffgaffStatsLabel').innerHTML =
      '已成功获取 <strong id="giffgaffCount" class="stat-number">8</strong> 次';
    document.getElementById('simyoStatsLabel').innerHTML =
      '已成功获取 <strong id="simyoCount" class="stat-number">4</strong> 次';
  });

  test('keeps existing text instead of leaking i18n keys when translations are stale', () => {
    renderStatsTexts();

    const labels = [...document.querySelectorAll('[id$="StatsLabel"]')];
    labels.forEach((label) => {
      expect(label.textContent).not.toContain('home.stats.');
    });
    expect(document.getElementById('totalStatsLabel').textContent).toContain('12');
    expect(document.getElementById('giffgaffStatsLabel').textContent).toContain('8');
  });

  test('rewrites labels with translated text and preserves number nodes', () => {
    hasTranslation.mockReturnValue(true);
    t.mockImplementation((key, params) => `${key}|${params.count}`);

    renderStatsTexts();

    expect(document.getElementById('totalStatsLabel').textContent).toBe('home.stats.total|12');
    expect(document.getElementById('totalCount').textContent).toBe('12');
    expect(document.getElementById('giffgaffStatsLabel').textContent).toBe('home.stats.giffgaff|8');
  });

  test('reveals badges, adds show class to overview, and animates counts when stats are configured', async () => {
    fetchStats.mockResolvedValueOnce({
      ok: true,
      configured: true,
      total: 120,
      giffgaff: 80,
      simyo: 40
    });

    await initHomeStats();

    expect(document.getElementById('statsOverview').hidden).toBe(false);
    expect(document.getElementById('statsOverview').classList.contains('show')).toBe(true);
    expect(document.getElementById('giffgaffStatBadge').hidden).toBe(false);
    expect(document.getElementById('simyoStatBadge').hidden).toBe(false);
    expect(animateCount).toHaveBeenCalledTimes(3);
    expect(animateCount).toHaveBeenCalledWith(document.getElementById('totalCount'), 120);
    expect(animateCount).toHaveBeenCalledWith(document.getElementById('giffgaffCount'), 80);
    expect(animateCount).toHaveBeenCalledWith(document.getElementById('simyoCount'), 40);
  });

  test('keeps badges hidden when stats are unavailable or unconfigured', async () => {
    fetchStats.mockResolvedValueOnce({
      ok: false,
      configured: false,
      total: null,
      giffgaff: null,
      simyo: null
    });

    await initHomeStats();

    expect(document.getElementById('statsOverview').hidden).toBe(true);
    expect(document.getElementById('statsOverview').classList.contains('show')).toBe(false);
    expect(document.getElementById('giffgaffStatBadge').hidden).toBe(true);
    expect(document.getElementById('simyoStatBadge').hidden).toBe(true);
    expect(animateCount).not.toHaveBeenCalled();
  });

  test('avoids optional chaining syntax for legacy browser compatibility', () => {
    const source = fs.readFileSync(
      path.resolve(process.cwd(), 'src/js/init-home-stats.js'),
      'utf8'
    );

    expect(source).not.toContain('?.');
  });
});
