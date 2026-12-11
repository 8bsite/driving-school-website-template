/** opening: headline "Five lanes to a licence.", intro, two buttons, and five coloured lesson stages with hours (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="opening__stages">
        <div className="opening__intro">
          <h1 className="m-text-3" id="opening-title">Five lanes to a licence.</h1>
          <div className="opening__aside">
            <p className="m-text">Every learner moves through the same five stages. How long each one takes is up to you; the hours below are what our learners usually need.</p>
            <div className="opening__actions">
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Book a first lesson</span>
                <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4 12 12 4M5.5 4H12v6.5" />
                </svg>
              </a>
              <a className="m-btn-2" href="#prices">
                <span className="m-btn__label">See prices</span>
              </a>
            </div>
          </div>
        </div>
        <ol className="opening__lanes" data-8b-items=":scope > .opening__lane">
          <li className="opening__lane">
            <span className="opening__num m-text-5">01</span>
            <h3 className="opening__name m-text-4">Controls</h3>
            <p className="opening__text m-text">An empty car park, walking pace, nobody watching. Clutch, steering and mirrors until they feel boring.</p>
            <span className="opening__hours m-text-5">4–6 hours</span>
          </li>
          <li className="opening__lane">
            <span className="opening__num m-text-5">02</span>
            <h3 className="opening__name m-text-4">Town roads</h3>
            <p className="opening__text m-text">Junctions, roundabouts, cyclists and the school run, one new thing at a time.</p>
            <span className="opening__hours m-text-5">8–12 hours</span>
          </li>
          <li className="opening__lane">
            <span className="opening__num m-text-5">03</span>
            <h3 className="opening__name m-text-4">Faster roads</h3>
            <p className="opening__text m-text">Dual carriageways, the motorway, driving at night and in proper Manchester rain.</p>
            <span className="opening__hours m-text-5">6–10 hours</span>
          </li>
          <li className="opening__lane">
            <span className="opening__num m-text-5">04</span>
            <h3 className="opening__name m-text-4">Mock tests</h3>
            <p className="opening__text m-text">Real test routes, a real marking sheet and honest feedback on every minor.</p>
            <span className="opening__hours m-text-5">2–4 hours</span>
          </li>
          <li className="opening__lane">
            <span className="opening__num m-text-5">05</span>
            <h3 className="opening__name m-text-4">Test day</h3>
            <p className="opening__text m-text">A warm-up drive in the car you learned in, and your instructor waiting outside.</p>
            <span className="opening__hours m-text-5">2 hours</span>
          </li>
        </ol>
      </div>
    </section>
  );
}
