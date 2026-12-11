/** areas: pick-up zone as a 24-cell district grid coloured by three test centres, with a legend (animation: scene:coverage) */
export default function Areas() {
  return (
    <section id="areas" data-8b-section="areas">
      <div className="areas__grid">
        <div className="areas__card m-surface">
          <p className="m-badge">Pick-up zone</p>
          <div className="areas__copy">
            <h2 className="m-text-3">We come to you.</h2>
            <p className="m-text">Lessons start and end wherever you are: home, college or work, anywhere in these twenty-four districts. Each district is coloured by its nearest test centre, so you practise on the roads your test will use.</p>
            <ul className="areas__legend m-text-5">
              <li className="areas__key--north">Cheetham Hill test centre</li>
              <li className="areas__key--east">Openshaw test centre</li>
              <li className="areas__key--south">West Didsbury test centre</li>
            </ul>
          </div>
        </div>
        <div className="areas__board">
          <ul className="areas__cells" data-8b-items=":scope > .areas__cell" data-8b-fixed="24">
            <li className="areas__cell areas__cell--north">
              <span className="m-text-5">Prestwich</span>
            </li>
            <li className="areas__cell areas__cell--north">
              <span className="m-text-5">Crumpsall</span>
            </li>
            <li className="areas__cell areas__cell--north">
              <span className="m-text-5">Blackley</span>
            </li>
            <li className="areas__cell areas__cell--east">
              <span className="m-text-5">Clayton</span>
            </li>
            <li className="areas__cell areas__cell--north">
              <span className="m-text-5">Salford</span>
            </li>
            <li className="areas__cell areas__cell--north areas__cell--centre">
              <span className="m-text-5">Cheetham Hill</span>
              <span className="areas__note m-text-5">Test centre</span>
            </li>
            <li className="areas__cell areas__cell--north">
              <span className="m-text-5">Miles Platting</span>
            </li>
            <li className="areas__cell areas__cell--east areas__cell--centre">
              <span className="m-text-5">Openshaw</span>
              <span className="areas__note m-text-5">Test centre</span>
            </li>
            <li className="areas__cell areas__cell--north">
              <span className="m-text-5">Northern Quarter</span>
            </li>
            <li className="areas__cell areas__cell--north">
              <span className="m-text-5">Ancoats</span>
            </li>
            <li className="areas__cell areas__cell--east">
              <span className="m-text-5">Ardwick</span>
            </li>
            <li className="areas__cell areas__cell--east">
              <span className="m-text-5">Gorton</span>
            </li>
            <li className="areas__cell areas__cell--south">
              <span className="m-text-5">Hulme</span>
            </li>
            <li className="areas__cell areas__cell--south">
              <span className="m-text-5">Moss Side</span>
            </li>
            <li className="areas__cell areas__cell--south">
              <span className="m-text-5">Rusholme</span>
            </li>
            <li className="areas__cell areas__cell--east">
              <span className="m-text-5">Longsight</span>
            </li>
            <li className="areas__cell areas__cell--south">
              <span className="m-text-5">Stretford</span>
            </li>
            <li className="areas__cell areas__cell--south">
              <span className="m-text-5">Chorlton</span>
            </li>
            <li className="areas__cell areas__cell--south">
              <span className="m-text-5">Fallowfield</span>
            </li>
            <li className="areas__cell areas__cell--east">
              <span className="m-text-5">Levenshulme</span>
            </li>
            <li className="areas__cell areas__cell--south">
              <span className="m-text-5">Sale</span>
            </li>
            <li className="areas__cell areas__cell--south areas__cell--centre">
              <span className="m-text-5">West Didsbury</span>
              <span className="areas__note m-text-5">Test centre</span>
            </li>
            <li className="areas__cell areas__cell--south">
              <span className="m-text-5">Withington</span>
            </li>
            <li className="areas__cell areas__cell--south">
              <span className="m-text-5">Didsbury</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
