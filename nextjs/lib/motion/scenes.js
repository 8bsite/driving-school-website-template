// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:unpack
  motionKit.scene('unpack', () => {
    const section = document.getElementById('included');
    const main = section.querySelector('.included__main');
    const units = [...section.querySelectorAll('.included__unit')];
    const centre = element => ({ x: element.offsetLeft + element.offsetWidth / 2, y: element.offsetTop + element.offsetHeight / 2 });
    motionKit.measure(() => {
      const wide = matchMedia('(min-width: 760px)').matches;
      units.forEach((unit, index) => {
        const from = units[index - 1] && !wide ? units[index - 1] : main;
        motionKit.set(unit, {
          '--included-dx': (wide ? centre(main).x - centre(unit).x : 0) + 'px',
          '--included-dy': (wide ? centre(main).y - centre(unit).y : centre(from).y - centre(unit).y) + 'px',
          '--included-scale': wide ? Math.min(0.55, (main.offsetWidth * 0.9) / unit.offsetWidth) : 0.9
        });
      });
    });
  });

  // scene-script:coverage
  motionKit.scene('coverage', () => {
    const cells = [...document.querySelectorAll('#areas .areas__cell')];
    const zone = cell => ['north', 'east', 'south'].find(name => cell.classList.contains('areas__cell--' + name));
    const position = cell => ({ x: Math.round(cell.offsetLeft / cell.offsetWidth), y: Math.round(cell.offsetTop / cell.offsetHeight) });
    const centres = cells.filter(cell => cell.classList.contains('areas__cell--centre'));
    motionKit.measure(() => {
      const steps = cells.map(cell => {
        const centre = centres.find(item => zone(item) === zone(cell));
        if (!centre || centre === cell) return null;
        const a = position(cell), b = position(centre);
        return Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
      });
      const last = Math.max(1, ...steps.filter(step => step !== null));
      const total = (Math.max(1, ...steps.filter(step => step !== null)) - 1) * (1 / last) * 1.4 + 0.6;
      cells.forEach((cell, index) => {
        if (steps[index] === null) return motionKit.set(cell, { 'animation-name': 'none' });
        const at = (steps[index] - 1) * (1 / last) * 1.4;
        motionKit.set(cell, { '--areas-from': at / total, '--areas-to': (at + 0.6) / total });
      });
    });
  });

  // scene-script:plain
  motionKit.scene('plain', () => {
    const rows = [...document.querySelectorAll('#method .method__row')].map(row => ({
      jargon: row.querySelector('.method__jargon'), plain: row.querySelector('.method__plain'), term: row.querySelector('.method__term')
    }));
    motionKit.measure(() => rows.forEach(({ jargon, plain, term }) => motionKit.set(term, {
      '--method-dx': (plain.offsetLeft - jargon.offsetLeft) + 'px',
      '--method-dy': (plain.offsetTop - jargon.offsetTop) + 'px'
    })));
  });

  // scene-script:hours
  motionKit.scene('hours', () => {
    const cards = [...document.querySelectorAll('#prices .prices__card')].map(card => [...card.querySelectorAll('.prices__cell')]);
    const most = Math.max(1, ...cards.map(cells => cells.length));
    cards.forEach(cells => cells.forEach((cell, order) => motionKit.set(cell, { '--prices-at': order / most, '--prices-to': (order + 1) / most })));
  });

  // scene-script:footer-cells
  motionKit.scene('footer-cells', () => {
    const cells = [...document.querySelectorAll('#footer .footer__cell')];
    const moves = [[-3, 2], [2, 3], [-4, -1], [3, 1], [-2, -3], [4, 2]];
    const total = 0.95 + Math.max(0, cells.length - 1) * 0.04;
    cells.forEach((cell, index) => {
      const [dx, dy] = moves[index % moves.length];
      motionKit.set(cell, {
        '--footer-dx': dx, '--footer-dy': dy, '--footer-nx': Math.abs(dx), '--footer-ny': Math.abs(dy),
        '--footer-x0': index * 0.04 / total, '--footer-x1': (index * 0.04 + 0.5) / total,
        '--footer-y0': (0.5 + index * 0.04) / total, '--footer-y1': (0.95 + index * 0.04) / total
      });
    });
    motionKit.measure(() => cells.forEach(cell => motionKit.set(cell, { '--footer-w': cell.offsetWidth + 'px', '--footer-h': cell.offsetHeight + 'px' })));
  });
}
