import type { CSSProperties } from 'react';

/** footer: large wordmark with six small colour cells, legal line, DVSA note and four links (animation: scene:footer-cells) */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer" className="page-foot">
      <div className="footer__field">
        <span className="footer__cell" style={{ '--footer-x': "2", '--footer-y': "1", '--footer-x-phone': "1", '--footer-y-phone': "1" } as CSSProperties} aria-hidden="true" />
        {" "}
        <span className="footer__cell" style={{ '--footer-x': "12", '--footer-y': "0", '--footer-x-phone': "6", '--footer-y-phone': "0" } as CSSProperties} aria-hidden="true" />
        {" "}
        <span className="footer__cell" style={{ '--footer-x': "8", '--footer-y': "2", '--footer-x-phone': "4", '--footer-y-phone': "2" } as CSSProperties} aria-hidden="true" />
        {" "}
        <span className="footer__cell" style={{ '--footer-x': "14", '--footer-y': "3", '--footer-x-phone': "7", '--footer-y-phone': "3" } as CSSProperties} aria-hidden="true" />
        {" "}
        <span className="footer__cell" style={{ '--footer-x': "5", '--footer-y': "3", '--footer-x-phone': "2", '--footer-y-phone': "4" } as CSSProperties} aria-hidden="true" />
        {" "}
        <span className="footer__cell" style={{ '--footer-x': "10", '--footer-y': "1", '--footer-x-phone': "5", '--footer-y-phone': "5" } as CSSProperties} aria-hidden="true" />
        {" "}
        <p className="footer__word" style={{ '--len': "6" } as CSSProperties} aria-hidden="true">merge.</p>
      </div>
      <div className="footer__bar">
        <div className="footer__legal m-text-5">
          <p>© 2026 merge. Driving School Ltd, Example Street 1, Manchester M0 0AA · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          <p>All instructors are DVSA approved driving instructors.</p>
        </div>
        <ul className="footer__links m-text-5">
          <li>
            <a className="m-link" href="#prices">Prices</a>
          </li>
          <li>
            <a className="m-link" href="#contact">Book a lesson</a>
          </li>
          <li>
            <a data-8b-placeholder="email" className="m-link" href="mailto:hello@merge.example">hello@merge.example</a>
          </li>
          <li>
            <a className="m-link" href="#opening">Back to the top</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
