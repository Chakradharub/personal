import { Link, useSearchParams } from "react-router-dom";

function Personal() {
  const [searchParams] = useSearchParams();

  const name = searchParams.get("name") || "Guest";

  return (
    <main className="personal-page">

      <nav className="top-navigation">
        <Link to={`/professional?name=${encodeURIComponent(name)}`} className="switch-link">
          Switch to Professional
        </Link>
      </nav>

      <section className="personal-content">

        <p className="section-label">
          PERSONAL
        </p>

        <h1>
          Me, outside of work.
        </h1>

        <p className="personal-introduction">
          Work in progess. Coming soon...
        </p>

        <section className="personal-section">

          <h2>
            About me
          </h2>

          <p>
            blah blah blah...
          </p>

        </section>

        <section className="personal-section">

          <h2>
            Life outside work
          </h2>

          <p>
            blah blah blah...
          </p>

        </section>

      </section>

    </main>
  );
}

export default Personal;
