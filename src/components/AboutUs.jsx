/**
 * AboutUs.jsx
 * Company information component for Paradise Nursery.
 *
 * This component is imported in App.jsx and rendered on the landing page.
 * It contains the company's mission statement, founding story, and core values.
 * Can also be rendered as a standalone page if needed.
 */
export default function AboutUs() {
  return (
    <section className="about-us" aria-label="About Paradise Nursery">
      <h2 className="about-us__heading">About Paradise Nursery</h2>

      <p className="about-us__body">
        Welcome to <strong>Paradise Nursery</strong> — your sanctuary for handpicked,
        lovingly grown houseplants. Founded in 2018 in the heart of the Pacific Northwest,
        we believe that living with plants is one of the simplest and most powerful ways
        to improve your daily environment.
      </p>

      <p className="about-us__body">
        We curate three signature collections: <em>Air Purifiers</em> that clean the air
        while you sleep, <em>Tropical Beauties</em> that bring lush drama to any corner,
        and <em>Desert Dwellers</em> that thrive on minimal care. Every plant leaves our
        greenhouse only when it is healthy, strong, and ready to flourish in its new home.
      </p>

      <p className="about-us__body">
        Our mission is simple: make plant parenthood joyful and accessible for everyone —
        whether you are a seasoned horticulturist or buying your very first succulent.
      </p>
    </section>
  )
}
