import ContactForm from '@/components/ui/ContactForm';

/** contact: dark booking card with a form, and a white card with phone, email, office and hours */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="contact__grid">
        <div className="contact__book m-surface-3" data-8b-motion="cell">
          <h2 className="m-text-3" data-8b-motion="lanes" data-8b-split="lines">Book your first lesson.</h2>
          <p className="m-text">Tell us when you are free and which gearbox you want. We call back within one working day and match you with an instructor.</p>
          <ContactForm />
        </div>
        <div className="contact__info m-surface" data-8b-motion="cell">
          <h3 className="m-text-4">Or simply talk to us</h3>
          <dl className="contact__list">
            <div>
              <dt className="m-text-5">Phone</dt>
              <dd className="m-text-6">
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441610000000">0161 000 0000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-5">Email</dt>
              <dd className="m-text">
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@merge.example">hello@merge.example</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-5">Office</dt>
              <dd className="m-text">Example Street 1, Ancoats, Manchester M0 0AA</dd>
            </div>
            <div>
              <dt className="m-text-5">Hours</dt>
              <dd className="m-text">Lessons 7:00–21:00 every day. Office Monday to Saturday, 9:00–18:00.</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
