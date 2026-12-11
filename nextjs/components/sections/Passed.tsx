import PassedReel from '@/components/ui/PassedReel';

const PHOTOS = [
  { id: 'photo-1689866499732-db7dd5e77591', ixid: 'M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHlvdW5nJTIwd29tYW4lMjBkcml2aW5nJTIwY2FyJTIwc21pbGluZ3xlbnwxfDB8fHwxNzkxMzk4MTIwfDA', alt: "A young woman leaning out of the driver's window, smiling" },
  { id: 'photo-1708347456816-f4d28505c855', ixid: 'M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGZyaWVuZHMlMjBjZWxlYnJhdGluZyUyMGNhcnxlbnwxfDB8fHwxNzkxMzk4MTI0fDA', alt: 'Friends celebrating around a red car' },
  { id: 'photo-1597724903883-84d0be041aa8', ixid: 'M3w0Mzc5fDB8MXxzZWFyY2h8OHx8eW91bmclMjB3b21hbiUyMGRyaXZpbmclMjBjYXIlMjBzbWlsaW5nfGVufDF8MHx8fDE3OTEzOTgxMjB8MA', alt: "A woman laughing in the driver's seat of a white car" },
  { id: 'photo-1608663642079-763dcc2e3b4d', ixid: 'M3w0Mzc5fDB8MXxzZWFyY2h8N3x8eW91bmclMjB3b21hbiUyMGRyaXZpbmclMjBjYXIlMjBzbWlsaW5nfGVufDF8MHx8fDE3OTEzOTgxMjB8MA', alt: 'A smiling driver with sunglasses and a lanyard at the wheel' },
  { id: 'photo-1760068670115-6d4e415b0c7a', ixid: 'M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHlvdW5nJTIwd29tYW4lMjBkcml2aW5nJTIwY2FyJTIwc21pbGluZ3xlbnwxfDB8fHwxNzkxMzk4MTIwfDA', alt: 'A young woman looking out of a car window at sunset' },
  { id: 'photo-1656769539038-15c9799524c5', ixid: 'M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fHRlZW5hZ2VyJTIwZHJpdmluZyUyMGNhcnxlbnwxfDB8fHwxNzkxMzk4MTIxfDA', alt: "A woman with glasses resting her chin on her hand in the driver's seat" },
  { id: 'photo-1739412847848-ac3ec73de1b3', ixid: 'M3w0Mzc5fDB8MXxzZWFyY2h8NHx8eW91bmclMjB3b21hbiUyMGRyaXZpbmclMjBjYXIlMjBzbWlsaW5nfGVufDF8MHx8fDE3OTEzOTgxMjB8MA', alt: 'A driver in a cap smiling with one hand on the wheel' },
  { id: 'photo-1678899091039-9950e7f248b5', ixid: 'M3w0Mzc5fDB8MXxzZWFyY2h8OHx8ZHJpdmluZyUyMGluc3RydWN0b3J8ZW58MXwwfHx8MTc5MTM5ODEyMHww', alt: 'A young woman holding the steering wheel, looking out of the window' }
];

/** passed: heading with a looping reel of eight photos and three pass quotes */
export default function Passed() {
  return (
    <section id="passed" data-8b-section="passed">
      <div className="passed__head">
        <p className="m-badge">Recent passes</p>
        <h2 className="m-text-3" data-8b-motion="lanes" data-8b-split="lines">Passed. Recently.</h2>
        <p className="m-text">Eighty-one of our learners passed this year, fifty-eight of them first time. Here are a few of them, the week they got their licence.</p>
      </div>
      <PassedReel>
        <ul className="passed__track" data-8b-items=":scope > .passed__item">
          {[...PHOTOS, ...PHOTOS].map((photo, index) => {
            const copy = index >= PHOTOS.length;
            return (
              <li className="passed__item" key={index} aria-hidden={copy ? 'true' : undefined}>
                <img src={`https://images.unsplash.com/${photo.id}?ixid=${photo.ixid}&ixlib=rb-4.1.0&auto=format&fit=crop&w=750&q=60`} alt={copy ? '' : photo.alt} width="1600" height="1067" loading="lazy" />
              </li>
            );
          })}
        </ul>
      </PassedReel>
      <ul className="passed__quotes" data-8b-items=":scope > .passed__quote">
        <li className="passed__quote m-surface" data-8b-motion="cell">
          <blockquote className="m-text-6">“I failed twice with another school. Jess spent my first lesson in a car park talking about anything except driving. I passed first time with merge.”</blockquote>
          <p className="m-text-5">Amira, passed in March</p>
        </li>
        <li className="passed__quote m-surface" data-8b-motion="cell">
          <blockquote className="m-text-6">“Ravi told me exactly which roundabout catches people out at Cheetham Hill. It came up on my test. I was ready for it.”</blockquote>
          <p className="m-text-5">Daniel, passed in May</p>
        </li>
        <li className="passed__quote m-surface" data-8b-motion="cell">
          <blockquote className="m-text-6">“Two weeks, thirty hours, one test. Ola's intensive was the most tiring and the best fortnight of my summer.”</blockquote>
          <p className="m-text-5">Kasia, passed in August</p>
        </li>
      </ul>
    </section>
  );
}
