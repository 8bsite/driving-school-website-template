import type { CSSProperties } from 'react';

/** nervous: three stacked colour panels that answer in turn: Nervous? Good. Let’s go. (animation: scene:signal) */
export default function Nervous() {
  return (
    <section id="nervous" data-8b-section="nervous">
      <div className="nervous__track">
        <div className="nervous__stage">
          <article className="nervous__panel nervous__panel--red">
            <h2 className="nervous__word m-text-2" style={{ '--len': "8" } as CSSProperties}>Nervous?</h2>
            <div className="nervous__foot">
              <p className="m-text-6">Most of our learners are. Sweaty palms at the first junction are normal, and we plan every first lesson around them.</p>
            </div>
          </article>
          <article className="nervous__panel nervous__panel--amber">
            <p className="nervous__word m-text-2" style={{ '--len': "5" } as CSSProperties}>Good.</p>
            <div className="nervous__foot">
              <p className="m-text-6">Nerves mean you are paying attention. We start in an empty car park, at walking pace, with nobody watching but us.</p>
            </div>
          </article>
          <article className="nervous__panel nervous__panel--green">
            <p className="nervous__word m-text-2" style={{ '--len': "9" } as CSSProperties}>Let’s go.</p>
            <div className="nervous__foot">
              <p className="m-text-6">When you are ready, and not a minute before, we head for real roads. Your instructor's pedals are there the whole way.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
