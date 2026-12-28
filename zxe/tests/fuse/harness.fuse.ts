import { runZ80, SCRATCH } from './harness';

test('routines run and their results come back', async () => {
  const results = await runZ80([
    { code: 'ld a,200\n add a,100\n ld (H_SCRATCH),a', result: ['H_SCRATCH', 1] },
    { code: 'ld a,0x81\n ld (0x4000),a\n ld a,0x3C\n ld (0x57FF),a', result: [0x4000, 6000] },
    { code: '', result: [0x4000, 4] },
    { code: '', result: [0x5800, 2] },
  ]);
  expect(SCRATCH).toBe(0xf400);
  expect(results[0]).toEqual([44]);
  expect(results[1][0]).toBe(0x81);
  expect(results[1].filter((value) => value !== 0)).toHaveLength(1); // 0x57FF was not asked for
  expect(results[2]).toEqual([0, 0, 0, 0]); // the screen is cleared between cases
  expect(results[3]).toEqual([0x38, 0x38]);
});

test('a routine that never returns fails', async () => {
  const stuck = { code: 'stuck: jr stuck', result: ['H_SCRATCH', 1] as [string, number] };
  await expect(runZ80([stuck], { timeout: 15000 })).rejects.toThrow('did not finish');
});
