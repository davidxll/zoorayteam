let last = 0;

export async function nextKey(): Promise<number> {
  function reserve() {
    const name = 'paper-sand.last';
    try {
      last = Math.max(Date.now(), last + 1, Number(localStorage.getItem(name)) + 1);
      localStorage.setItem(name, String(last));
    } catch {
      last = Math.max(Date.now(), last + 1);
    }
    return last;
  }
  return navigator.locks ? navigator.locks.request('paper-sand', reserve) : reserve();
}

const syllables = 'al ba chi dor es fa ghe hu ir ja ka li mo na os pe qua ri su ta ur va xe yo za eth on sha thu en im ra'.split(' ');

export function makePage(key: number) {
  // Odd multiplication permutes the 48-bit timestamps without collisions.
  const number = BigInt.asUintN(48, BigInt(key) * 183946725310697n);
  let state = Number(number & 0xffffffffn) || 1;
  function random(limit: number) {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) % limit;
  }

  // Ten fixed-width syllable choices encode the whole number in the opening verse.
  const digits = number.toString(32).padStart(10, '0');
  const incipit = Array.from(digits.match(/../g)!, pair =>
    [...pair].map(d => syllables[parseInt(d, 32)]).join('')
  ).join(' ');

  const verses = Array.from({ length: 256 }, (_, i) => {
    const words = Array.from({ length: 12 + random(6) }, () =>
      Array.from({ length: 1 + random(4) }, () => syllables[random(32)]).join('')
    );
    if (!i) words.unshift(incipit);
    words[6] += ',';
    const line = words.join(' ');
    return line[0].toUpperCase() + line.slice(1) + '.';
  });
  const count = 5 + random(10);
  const width = 7 + random(15);
  const bend = 10 + random(30);
  const doodle = {
    angles: Array.from({ length: count }, (_, i) => i * 360 / count),
    petal: `M0 -8 Q${width} -${bend} 0 -40 Q-${width} -${bend} 0 -8Z`
  };
  // Sweep across the page with uneven loops above and below the baseline.
  const loops = 3 + random(5);
  let flourish = 'M-54 0';
  for (let i = 0; i < loops; i++) {
    const x = -54 + (i + 1) * 108 / loops;
    const y = i === loops - 1 ? 0 : random(15) - 7;
    const side = random(2) ? 1 : -1;
    const reach = 8 + random(24);
    flourish += ` C${Math.min(56, x + reach)} ${side * (16 + random(15))} ${Math.max(-56, x - reach * 2)} ${-side * (16 + random(15))} ${x} ${y}`;
  }
  return { number: number.toString(), verses, doodle, flourish };
}

