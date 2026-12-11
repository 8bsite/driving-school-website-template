/** instructors: four instructor cards with a portrait, bio, gearbox and languages, and next free slots */
export default function Instructors() {
  return (
    <section id="instructors" data-8b-section="instructors">
      <div className="instructors__head">
        <p className="m-badge">Instructors</p>
        <h2 className="m-text-3" data-8b-motion="lanes" data-8b-split="lines">The calm voice in the passenger seat.</h2>
        <p className="m-text">Four instructors, all approved by the DVSA, all chosen first for patience. Pick the one who sounds like you, or simply the one who is free.</p>
      </div>
      <ul className="instructors__list" data-8b-items=":scope > .instructors__person">
        <li className="instructors__person">
          <figure className="instructors__photo" data-8b-motion="cell">
            <img src="https://images.unsplash.com/photo-1787021029393-61daacd84de2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cG9ydHJhaXQlMjBmcmllbmRseSUyMG1hbiUyMHNtaWxpbmd8ZW58MXwxfHx8MTc5MTM5ODEyMnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=590&q=60" alt="Ravi Mistry, smiling, in a light blue shirt" width="1600" height="2843" loading="lazy" />
          </figure>
          <div className="instructors__card m-surface" data-8b-motion="cell">
            <h3 className="m-text-4">Ravi Mistry</h3>
            <p className="m-text">A former examiner. Knows every test route from Cheetham Hill to Sale, and tells you which roundabouts matter.</p>
            <p className="m-text-5">Manual and automatic · English, Gujarati</p>
            <div className="instructors__free">
              <p className="m-text-5">Next free</p>
              <ul className="instructors__slots">
                <li className="m-badge">Tue 7:00</li>
                <li className="m-badge">Thu 18:00</li>
              </ul>
            </div>
          </div>
        </li>
        <li className="instructors__person">
          <figure className="instructors__photo" data-8b-motion="cell">
            <img src="https://images.unsplash.com/photo-1601831155536-39cc6afbd284?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cG9ydHJhaXQlMjB3b21hbiUyMHNtaWxpbmclMjBjaXR5fGVufDF8MXx8fDE3OTEzOTgxMjN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=590&q=60" alt="Jess Okafor standing in a city street at sunset" width="1600" height="2400" loading="lazy" />
          </figure>
          <div className="instructors__card m-surface" data-8b-motion="cell">
            <h3 className="m-text-4">Jess Okafor</h3>
            <p className="m-text">Our nervous-beginners specialist. In nine years she has never once raised her voice in the car.</p>
            <p className="m-text-5">Automatic · English</p>
            <div className="instructors__free">
              <p className="m-text-5">Next free</p>
              <ul className="instructors__slots">
                <li className="m-badge">Mon 16:00</li>
                <li className="m-badge">Sat 9:00</li>
              </ul>
            </div>
          </div>
        </li>
        <li className="instructors__person">
          <figure className="instructors__photo" data-8b-motion="cell">
            <img src="https://images.unsplash.com/photo-1770096951056-c94a812e9fd4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHBvcnRyYWl0JTIwZnJpZW5kbHklMjBtYW4lMjBzbWlsaW5nfGVufDF8MXx8fDE3OTEzOTgxMjJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=590&q=60" alt="Tom Brennan with his arms crossed, smiling outdoors" width="1600" height="2000" loading="lazy" />
          </figure>
          <div className="instructors__card m-surface" data-8b-motion="cell">
            <h3 className="m-text-4">Tom Brennan</h3>
            <p className="m-text">Fifteen years behind the wheel of a city bus. Teaches motorway lessons, night driving and the M60 at rush hour.</p>
            <p className="m-text-5">Manual · English</p>
            <div className="instructors__free">
              <p className="m-text-5">Next free</p>
              <ul className="instructors__slots">
                <li className="m-badge">Wed 20:00</li>
                <li className="m-badge">Sun 10:00</li>
              </ul>
            </div>
          </div>
        </li>
        <li className="instructors__person">
          <figure className="instructors__photo" data-8b-motion="cell">
            <img src="https://images.unsplash.com/photo-1628125662164-e524f30e7403?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cG9ydHJhaXQlMjB3b21hbiUyMHNtaWxpbmclMjBjaXR5fGVufDF8MXx8fDE3OTEzOTgxMjN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=590&q=60" alt="Ola Nowak in a maroon sweater, smiling" width="1600" height="2400" loading="lazy" />
          </figure>
          <div className="instructors__card m-surface" data-8b-motion="cell">
            <h3 className="m-text-4">Ola Nowak</h3>
            <p className="m-text">Runs our two-week intensive courses and teaches in English and Polish. Drives one of the electric cars.</p>
            <p className="m-text-5">Manual and electric · English, Polish</p>
            <div className="instructors__free">
              <p className="m-text-5">Next free</p>
              <ul className="instructors__slots">
                <li className="m-badge">Fri 14:00</li>
                <li className="m-badge">Sat 13:00</li>
              </ul>
            </div>
          </div>
        </li>
      </ul>
    </section>
  );
}
