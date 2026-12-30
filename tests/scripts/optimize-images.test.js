const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const sharp = require('sharp');

const script = path.resolve(__dirname, '../../scripts/optimize-images.js');

describe('图片优化 CLI', () => {
  let directory;
  let input;
  let output;

  beforeEach(() => {
    directory = fs.mkdtempSync(path.join(os.tmpdir(), 'optimize-images-'));
    input = path.join(directory, 'input');
    output = path.join(directory, 'output');
    fs.mkdirSync(input);
  });

  afterEach(() => {
    fs.rmSync(directory, { recursive: true, force: true });
  });

  function runOptimizer() {
    return spawnSync(process.execPath, [script, '--input', input, '--output', output], {
      encoding: 'utf8',
      timeout: 5000
    });
  }

  test('重复运行时将已有的三种格式和缩略图计入跳过', async () => {
    const image = path.join(input, 'sample.png');
    await sharp({
      create: { width: 200, height: 200, channels: 3, background: 'white' }
    }).png({ compressionLevel: 0 }).toFile(image);
    const earlier = new Date(Date.now() - 60_000);
    fs.utimesSync(image, earlier, earlier);

    const firstRun = runOptimizer();
    expect(firstRun.status).toBe(0);
    expect(firstRun.stdout).toContain('成功: 4');

    const secondRun = runOptimizer();
    expect(secondRun.status).toBe(0);
    expect(secondRun.stdout).toContain('成功: 0');
    expect(secondRun.stdout).toContain('跳过: 4');
    expect(secondRun.stderr).toContain('失败: 0');
    expect(secondRun.stderr).not.toContain('处理操作失败');
  });

  test('一张损坏的 PNG 按失败操作数告警', () => {
    fs.writeFileSync(path.join(input, 'broken.png'), Buffer.alloc(2048));

    const result = runOptimizer();
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('失败: 4');
    expect(result.stderr).toContain('有 4 项图片处理操作失败');
  });
});
