// One square per hour on each card (the scene script animates them).
const cells = (hours: number) => Array.from({ length: hours }, (_, index) => <span className="prices__cell" key={index} />);

/** prices: three package cards with a price, hours, a description and a button, plus a row of squares per hour (animation: scene:hours) */
export default function Prices() {
  return (
    <section id="prices" data-8b-section="prices">
      <div className="prices__head">
        <p className="m-badge">Prices</p>
        <h2 className="m-text-3" data-8b-motion="lanes" data-8b-split="lines">Pay for the driving, nothing else.</h2>
        <p className="m-text">Every price includes the car, fuel, insurance and pick-up. Pay as you go at £42 an hour, or save with a package; each square below is one hour behind the wheel.</p>
      </div>
      <ul className="prices__list" data-8b-items=":scope > .prices__card" data-8b-fixed="3">
        <li className="prices__card m-surface">
          <h3 className="m-text-4">First ten</h3>
          <p className="prices__price m-text-3">£395</p>
          <p className="m-text-5"><data className="prices__hours" value="10">10 hours</data> · saves £25</p>
          <div className="prices__cells" aria-hidden="true">{cells(10)}</div>
          <p className="m-text">For complete beginners. The car park first, town roads by the sixth hour.</p>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Choose First ten</span>
            <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4 12 12 4M5.5 4H12v6.5" />
            </svg>
          </a>
        </li>
        <li className="prices__card m-surface">
          <h3 className="m-text-4">Test ready</h3>
          <p className="prices__price m-text-3">£760</p>
          <p className="m-text-5"><data className="prices__hours" value="20">20 hours</data> · saves £80</p>
          <div className="prices__cells" aria-hidden="true">{cells(20)}</div>
          <p className="m-text">For learners who can drive but are not test-ready yet. Includes a full mock test on a real route.</p>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Choose Test ready</span>
            <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4 12 12 4M5.5 4H12v6.5" />
            </svg>
          </a>
        </li>
        <li className="prices__card m-surface">
          <h3 className="m-text-4">Two-week intensive</h3>
          <p className="prices__price m-text-3">£1,150</p>
          <p className="m-text-5"><data className="prices__hours" value="30">30 hours</data> · test-day car included</p>
          <div className="prices__cells" aria-hidden="true">{cells(30)}</div>
          <p className="m-text">Ten weekdays, three hours a day, with your practical test booked for the end of the fortnight.</p>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Choose the intensive</span>
            <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4 12 12 4M5.5 4H12v6.5" />
            </svg>
          </a>
        </li>
      </ul>
    </section>
  );
}
