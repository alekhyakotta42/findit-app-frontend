// Show the same About content on public and logged-in views.
function AboutPage() {
  return (
    <main className="main">
      <section className="about-page">
        <div className="about-card">
          <h1>About FindIt</h1>
          <p>
            FindIt helps college and community members report lost items,
            share found items, and reconnect belongings with their owners.
          </p>
          <p>
            Users can browse listings, filter by item status or category,
            add a report, claim an available found item, or remove their
            own reported item.
          </p>
        </div>
      </section>
    </main>
  );
}

export default AboutPage;
