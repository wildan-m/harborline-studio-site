export default function ContactPage() {
  return (
    <>
      <header className="page-header">
        <p className="eyebrow">Contact</p>
        <h1>Start a conversation.</h1>
        <p className="lede">
          Tell us a little about the session you are imagining. We reply to every message within two working days.
        </p>
      </header>

      <div className="contact-grid">
        <form className="contact-form" aria-label="Contact form">
          <label htmlFor="name">
            Your name
            <input id="name" name="name" type="text" autoComplete="name" required />
          </label>

          <label htmlFor="email">
            Email
            <input id="email" name="email" type="email" autoComplete="email" required />
          </label>

          <label htmlFor="format">
            Session format
            <select id="format" name="format" defaultValue="portrait-half-day">
              <option value="portrait-half-day">Portrait, half day</option>
              <option value="family-session">Family session</option>
              <option value="studio-archive">Studio archive</option>
              <option value="not-sure">Not sure yet</option>
            </select>
          </label>

          <label htmlFor="message">
            A few notes
            <textarea id="message" name="message" rows={5} placeholder="Who are the photographs for, and where might we shoot?" />
          </label>

          <button type="submit">Send message</button>
        </form>

        <aside className="contact-aside">
          <h2>Quick details</h2>
          <dl className="details">
            <dt>Studio</dt>
            <dd>Harborline Studio<br />1142 Lowhouse Lane<br />Port Ellis</dd>
            <dt>Hours</dt>
            <dd>By appointment, Tuesday to Saturday</dd>
            <dt>Email</dt>
            <dd>hello@harborline.studio</dd>
          </dl>
        </aside>
      </div>
    </>
  );
}
