const features = [
  { number: "01", title: "A clear first impression", text: "Introduce your offer with a focused headline, a short supporting message, and one obvious next step." },
  { number: "02", title: "Room to show the work", text: "Use a flexible visual area for a product, service, portfolio piece, or campaign image." },
  { number: "03", title: "A path to action", text: "Answer the questions visitors bring and make it easy to get in touch or get started." },
];

const steps = ["Choose a direction", "Replace sample copy", "Add your own media", "Connect your links"];

export default function HomePage() {
  return (
    <main>
      <header className="site-header wrap">
        <a className="wordmark" href="#top" aria-label="Studio template home">studio<span> /</span></a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a><a href="#features">Features</a><a href="#process">Process</a>
        </nav>
        <a className="nav-cta" href="#contact">Let’s talk <span aria-hidden="true">↗</span></a>
      </header>

      <section className="hero wrap" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> LANDING PAGE TEMPLATE · EDITABLE STARTING POINT</p>
          <h1>A considered place to introduce <em>your next idea.</em></h1>
          <p className="lede">A flexible landing page design for a studio, product, or service. Replace the sample content with your own story and make it yours.</p>
          <div className="hero-actions"><a className="button primary" href="#about">Explore the template <span aria-hidden="true">↓</span></a><a className="text-link" href="#features">See what’s included <span aria-hidden="true">↗</span></a></div>
          <p className="hero-note">A design template · Sample copy and visuals are for layout demonstration.</p>
        </div>
        <div className="hero-art" aria-label="Abstract template preview" role="img">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-card"><span className="art-label">YOUR NEXT CHAPTER</span><strong>Make space<br />for good work.</strong><span className="art-line" /><span className="art-caption">A SAMPLE VISUAL AREA</span></div>
          <span className="art-index">01 — 04</span>
        </div>
      </section>

      <section className="intro wrap section" id="about">
        <p className="eyebrow">01 / THE STARTING POINT</p>
        <div><h2>Good structure gives your story <em>room to breathe.</em></h2><p className="body-copy">This landing page template pairs a confident introduction with useful details and a clear call to action. Keep the sections you need, remove the ones you don’t, and make every line sound like you.</p><a className="text-link" href="#process">See a simple setup path <span aria-hidden="true">↗</span></a></div>
      </section>

      <section className="section feature-section" id="features"><div className="wrap">
        <div className="section-heading"><div><p className="eyebrow">02 / BUILT FOR YOUR STORY</p><h2>A useful foundation.<br /><em>Your point of view.</em></h2></div><p className="body-copy">A small set of adaptable sections keeps the page focused while leaving the details in your hands.</p></div>
        <div className="feature-grid">{features.map((item) => <article className="feature-card" key={item.number}><span className="feature-number">{item.number}</span><div><h3>{item.title}</h3><p>{item.text}</p></div><span className="feature-arrow" aria-hidden="true">↗</span></article>)}</div>
      </div></section>

      <section className="section showcase wrap"><div className="showcase-top"><p className="eyebrow">03 / VISUAL PLACEHOLDER</p><span className="eyebrow">YOUR IMAGE · YOUR PROJECT · YOUR OFFER</span></div><div className="showcase-art"><div className="showcase-shape shape-a"/><div className="showcase-shape shape-b"/><div className="showcase-label"><span>REPLACE THIS SAMPLE</span><strong>Show what<br />makes it yours.</strong><a href="#contact" aria-label="Go to contact">↗</a></div><div className="showcase-side">IMAGE / VIDEO / PRODUCT DETAIL</div></div><p className="caption">Example composition only. Add imagery you have permission to publish.</p></section>

      <section className="section process-section" id="process"><div className="wrap"><p className="eyebrow">04 / MAKE IT YOURS</p><div className="section-heading"><h2>From starting point<br />to <em>your own page.</em></h2><p className="body-copy">Swap in your content, connect your destinations, and review the page on a phone before sharing it.</p></div><ol className="steps">{steps.map((step, i) => <li key={step}><span>0{i + 1}</span>{step}</li>)}</ol></div></section>

      <section className="closing wrap" id="contact"><p className="eyebrow">05 / YOUR NEXT STEP</p><h2>Ready to make this space <em>your own?</em></h2><p>Replace this sentence with a simple invitation that fits your work.</p><a className="button dark" href="mailto:hello@example.com">Add your contact link <span aria-hidden="true">↗</span></a><small>Sample destination · update before publishing</small></section>

      <footer className="site-footer wrap"><a className="wordmark" href="#top">studio<span> /</span></a><p>Landing page template design · Replace with your details</p><a href="#top">Back to top ↑</a></footer>
    </main>
  );
}
