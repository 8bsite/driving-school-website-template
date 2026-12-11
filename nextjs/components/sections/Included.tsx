/** included: bento of tiles: one orange all-inclusive price card, two list tiles, a photo and an hours tile (animation: scene:unpack) */
export default function Included() {
  return (
    <section id="included" data-8b-section="included">
      <div className="included__grid">
        <article className="included__main m-surface">
          <p className="m-badge">All-inclusive lessons</p>
          <div className="included__main-copy">
            <h2 className="m-text-3">One price. Everything in the car.</h2>
            <p className="m-text-6">Your lesson price covers the dual-control car, fuel, insurance, pick-up and drop-off, and the theory app.</p>
            <p className="m-text">No booking fee, no test-day surcharge, no hidden extras. You pay for the hours you drive, and those hours are all you pay for.</p>
          </div>
        </article>
        <article className="included__unit included__unit--amber m-surface">
          <h3 className="m-text-4">Door to door</h3>
          <p className="m-text-5">Wherever your day starts</p>
          <ul className="included__list m-text">
            <li>Pick-up from home</li>
            <li>Drop-off at college or work</li>
            <li>Any address inside the zone</li>
          </ul>
        </article>
        <article className="included__unit included__unit--lilac m-surface">
          <h3 className="m-text-4">Theory, sorted</h3>
          <p className="m-text-5">On your phone, free for learners</p>
          <ul className="included__list m-text">
            <li>Every official practice question</li>
            <li>Hazard perception clips</li>
            <li>Progress your instructor can see</li>
          </ul>
        </article>
        <figure className="included__unit included__photo">
          <img src="https://images.unsplash.com/photo-1670577835546-9e5607da332d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8eW91bmclMjB3b21hbiUyMGRyaXZpbmclMjBjYXIlMjBzbWlsaW5nfGVufDF8MHx8fDE3OTEzOTgxMjB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=790&q=60" alt="An instructor in the passenger seat turning round with her lesson notes" width="1600" height="1067" loading="lazy" />
        </figure>
        <article className="included__unit included__hours m-surface">
          <h3 className="m-text-4">Hours that fit your week</h3>
          <ul className="included__list included__list--row m-text">
            <li>7am to 9pm, every day</li>
            <li>Free changes up to 24 hours before</li>
            <li>One, two or three-hour lessons</li>
          </ul>
        </article>
      </div>
    </section>
  );
}
