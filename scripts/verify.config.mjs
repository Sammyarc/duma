export default {
  selectors: {
    hero: '.cover',
    heroItems: '.masthead, .dateline, .cover__copy, .lines'
  },
  bookSelector: '.header [data-dialog="plan"]',
  menuTarget: '#journeys',
  interactions: {
    'calendar: a month shows the three places we would go': async (p, assert) => {
      const jul = p.locator('[data-months] [data-month="6"]');
      await jul.scrollIntoViewIfNeeded();
      assert.equal(await p.locator('[data-months] button').count(), 12);
      await jul.click();
      assert.equal(await jul.getAttribute('aria-pressed'), 'true');
      assert.deepEqual(await p.locator('[data-picks] h3').allTextContents(), ['Masai Mara', 'Okavango & Chobe', 'Namib']);
      assert.match(await p.locator('[data-cal-note]').textContent(), /In July, 4 of our 6/);
      await p.locator('[data-months] [data-month="1"]').click();
      assert.deepEqual(await p.locator('[data-picks] h3').allTextContents(), ['Serengeti', 'Victoria Falls', 'Zanzibar']);
    },
    'the letter: blanks price the trip, then it sends': async (p, assert) => {
      const btn = p.locator('[data-letter] button[type=submit]');
      await btn.scrollIntoViewIfNeeded();
      await p.locator('[data-where]').selectOption('700');
      await p.locator('[data-nights]').selectOption('12');
      await p.locator('[data-party]').selectOption('2');
      const jul = await p.locator('[data-month-select] option[value="6"]').first().getAttribute('value');
      await p.locator('[data-month-select]').selectOption(jul);
      assert.equal(await p.locator('[data-est]').textContent(), '£8,400');
      assert.equal(await p.locator('[data-est-total]').textContent(), '£16,800 for two');
      await p.locator('[data-nights]').selectOption('7');
      assert.equal(await p.locator('[data-est]').textContent(), '£4,900');
      await btn.click();
      assert.equal(await p.locator('[data-letter] input[name=email]').getAttribute('aria-invalid'), 'true', 'an unsigned letter is refused');
      await p.locator('[data-letter] input[name=email]').fill('sam@example.com');
      await p.locator('[data-letter] input[name=name]').fill('Sam Taylor');
      await btn.click();
      assert.equal(await p.locator('[data-done-title]').textContent(), 'Thank you, Sam.');
      assert.match(await p.locator('[data-done-body]').textContent(), /the Mara and the coast in July \d{4}, seven nights for two of us/);
      await p.locator('[data-letter-reset]').click();
      assert.equal(await p.locator('[data-letter] input[name=name]').inputValue(), '');
    },
    'itineraries open their night-by-night plan': async (p, assert) => {
      const b = p.locator('[data-dialog="it-delta"]');
      await b.scrollIntoViewIfNeeded();
      await b.click();
      await p.waitForFunction(() => document.getElementById('site-dialog').open);
      assert.match(await p.locator('[data-dialog-title]').textContent(), /Delta & Falls/);
      await p.keyboard.press('Escape');
      await p.waitForFunction(() => !document.getElementById('site-dialog').open);
    },
    'cover lines jump to their story': async (p, assert) => {
      await p.evaluate(() => scrollTo(0, 0));
      await p.locator('.lines a[href="#olare"]').click();
      await p.waitForTimeout(600);
      const top = await p.evaluate(() => Math.round(document.getElementById('olare').getBoundingClientRect().top));
      assert.ok(top >= -2 && top < 140, `lands on the photo essay (top ${top})`);
    },
    'footer wordmark spans the width, half cut off': async (p, assert) => {
      await p.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
      await p.waitForTimeout(400);
      const m = await p.evaluate(() => {
        const w = document.querySelector('[data-word]').getBoundingClientRect(), f = document.querySelector('.footer').getBoundingClientRect();
        return { ww: w.width, fw: f.width, wb: w.bottom, fb: f.bottom, h: w.height };
      });
      assert.ok(m.ww > m.fw * 0.85, `wordmark spans the footer (${Math.round(m.ww)} of ${Math.round(m.fw)})`);
      assert.ok(m.wb > m.fb + m.h * 0.15, 'its lower part runs past the bottom edge');
    }
  }
};
