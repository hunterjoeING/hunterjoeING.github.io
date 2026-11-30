// Top-down pixel silhouettes. Each grid cell covers two texture pixels.
const PALETTE: Record<string, string> = {
  k: '#202b35', t: '#475461', r: '#8a969c', s: '#636d71', b: '#88643e',
  d: '#aa792a', y: '#edaa27', h: '#ffdb68', g: '#527886', w: '#dce8dd',
  v: '#f87523', n: '#273a50', f: '#b77b51'
};

export const WORK_CREW_ART = {
  work_excavator: [
    '         kk    ',
    '         ssr   ',
    '          dr   ',
    '          yy   ',
    '         yhy   ',
    '        yyd    ',
    '       yyd     ',
    '  kttk yydkttk ',
    '  krrkhyd krrk ',
    '  kttkhyyyhttk ',
    '  krrkhyyyhrrk ',
    '  kttkggkyyttk ',
    '  krrkggkyyrrk ',
    '  kttkggkyyttk ',
    '  krrkyyyydrrk ',
    '  kttkddddkttk ',
    '  kkkk    kkkk '
  ],
  work_tipper: [
    '  hyyyyyyh  ',
    ' kyyyyyyyyk ',
    ' kggggggggk ',
    ' kggggggggk ',
    '  yyyyyyyy  ',
    '  kttttttk  ',
    ' kdhhhhhhdk ',
    ' kdhbbbbhdk ',
    '  dhbssbhd  ',
    '  dhsrsshd  ',
    '  dhssbshd  ',
    ' kdhbsbbhdk ',
    ' kdhbbbbhdk ',
    ' kdhhhhhhdk ',
    ' kdyyyyyydk ',
    '  vttttttv  '
  ],
  work_worker: [
    '  hhh  ',
    ' hyyyh ',
    '  fff  ',
    ' fvwwvf',
    '  vvv  ',
    '  www  ',
    '  n n  ',
    '  k k  '
  ]
};

export function drawWorkCrewPixels(ctx: CanvasRenderingContext2D, rows: string[]): void {
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      if (row[x] === ' ') continue;
      ctx.fillStyle = PALETTE[row[x]];
      ctx.fillRect(2 * x, 2 * y, 2, 2);
    }
  });
}
