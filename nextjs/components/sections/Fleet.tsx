import type { CSSProperties } from 'react';

/** fleet: text card about the cars beside a 3D tunnel of colour cells and photos (animation: scene:tunnel) */
export default function Fleet() {
  return (
    <section id="fleet" data-8b-section="fleet">
      <div className="fleet__grid">
        <article className="fleet__text m-surface-2">
          <p className="m-badge">Our cars</p>
          <div className="fleet__copy">
            <h2 className="m-text-3">Dual controls in every car.</h2>
            <p className="m-text">Six small, modern hatchbacks, manual and automatic, two of them electric. Each has a second set of pedals on the passenger side, so your instructor can step in long before you would need to worry.</p>
            <ul className="fleet__features m-text-5">
              <li>Dual pedals</li>
              <li>Parking sensors</li>
              <li>Manual or automatic</li>
              <li>Two electric cars</li>
              <li>A mirror for your instructor</li>
              <li>The car you take your test in</li>
            </ul>
            {" "}
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Choose your car</span>
              <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M4 12 12 4M5.5 4H12v6.5" />
              </svg>
            </a>
          </div>
        </article>
        <div className="fleet__tunnel">
          <div className="fleet__space">
            <div className="fleet__face fleet__face--floor" data-side="floor">
              <div className="fleet__track">
                <span className="fleet__item fleet__item--amber" style={{ '--fleet-near': "2", '--fleet-len': "2", left: "25%", width: "25%" } as CSSProperties} />
                {" "}
                <span className="fleet__item fleet__item--green" style={{ '--fleet-near': "8", '--fleet-len': "2", left: "75%", width: "25%" } as CSSProperties} />
                {" "}
                <span className="fleet__item fleet__item--orange" style={{ '--fleet-near': "15", '--fleet-len': "2", left: "0", width: "25%" } as CSSProperties} />
              </div>
            </div>
            <div className="fleet__face fleet__face--ceiling" data-side="ceiling">
              <div className="fleet__track">
                <span className="fleet__item fleet__item--purple" style={{ '--fleet-near': "5", '--fleet-len': "2", left: "50%", width: "25%" } as CSSProperties} />
                {" "}
                <span className="fleet__item fleet__item--blue" style={{ '--fleet-near': "13", '--fleet-len': "2", left: "25%", width: "25%" } as CSSProperties} />
              </div>
            </div>
            <div className="fleet__face fleet__face--left" data-side="left">
              <div className="fleet__track">
                <figure className="fleet__item" style={{ '--fleet-near': "1", '--fleet-len': "4", top: "25%", height: "50%" } as CSSProperties}>
                  <img src="https://images.unsplash.com/photo-1596649714492-a8f90ecb3776?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8dGVlbmFnZXIlMjBkcml2aW5nJTIwY2FyfGVufDF8MHx8fDE3OTEzOTgxMjF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=260&q=60" alt="A learner's hands on the wheel of a modern hatchback with the sat-nav on" width="1600" height="1067" loading="lazy" />
                </figure>
                {" "}
                <span className="fleet__item fleet__item--red" style={{ '--fleet-near': "8", '--fleet-len': "2", top: "50%", height: "25%" } as CSSProperties} />
                {" "}
                <figure className="fleet__item" style={{ '--fleet-near': "13", '--fleet-len': "4", top: "0", height: "50%" } as CSSProperties}>
                  <img src="https://images.unsplash.com/photo-1590520745369-36d668d1ae20?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2FyJTIwc2lkZSUyMG1pcnJvciUyMHJvYWR8ZW58MXwwfHx8MTc5MTM5ODEyNnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=150&q=60" alt="Traffic seen in a car's side mirror" width="1600" height="1067" loading="lazy" />
                </figure>
              </div>
            </div>
            <div className="fleet__face fleet__face--right" data-side="right">
              <div className="fleet__track">
                <span className="fleet__item fleet__item--blue" style={{ '--fleet-near': "0", '--fleet-len': "2", top: "0", height: "25%" } as CSSProperties} />
                {" "}
                <figure className="fleet__item" style={{ '--fleet-near': "4", '--fleet-len': "4", top: "50%", height: "50%" } as CSSProperties}>
                  <img src="https://images.unsplash.com/photo-1671785120538-c24cbe823ccc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZWxlY3RyaWMlMjBjYXIlMjBjaGFyZ2luZyUyMGNpdHl8ZW58MXwwfHx8MTc5MTM5ODEyNXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=220&q=60" alt="One of the electric school cars charging outside the office" width="1600" height="1067" loading="lazy" />
                </figure>
                <figure className="fleet__item" style={{ '--fleet-near': "11", '--fleet-len': "4", top: "25%", height: "50%" } as CSSProperties}>
                  <img src="https://images.unsplash.com/photo-1611508106567-6218ae6c5f6a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dGVlbmFnZXIlMjBkcml2aW5nJTIwY2FyfGVufDF8MHx8fDE3OTEzOTgxMjF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=160&q=60" alt="A learner driving through town, seen from the back seat" width="1600" height="1067" loading="lazy" />
                </figure>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
