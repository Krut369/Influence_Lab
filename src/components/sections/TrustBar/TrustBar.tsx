export default function TrustBar() {
  const row1Items = [
    "Brand Campaigns",
    "Corporate Films",
    "Event Coverage",
    "Product Launches",
    "Social Media",
    "Drone Shots",
    "Live Broadcasting",
    "Photography",
    "Brand Campaigns",
    "Corporate Films",
    "Event Coverage",
    "Product Launches",
    "Social Media",
    "Drone Shots",
    "Live Broadcasting",
    "Photography",
  ];

  const row2Items = [
    "Nike",
    "Samsung",
    "Coca-Cola",
    "Red Bull",
    "Adobe",
    "Spotify",
    "Google",
    "Apple",
    "Netflix",
    "BMW",
    "Adidas",
    "Sony",
    "Nike",
    "Samsung",
    "Coca-Cola",
    "Red Bull",
    "Adobe",
    "Spotify",
    "Google",
    "Apple",
    "Netflix",
    "BMW",
    "Adidas",
    "Sony",
  ];

  return (
    <section className="trust-bar" id="trust">
      <div className="marquee-row marquee-row-1">
        {row1Items.map((item, i) => (
          <div key={`r1-${i}`} className="marquee-item">
            <span className="marquee-dot" />
            {item}
          </div>
        ))}
      </div>
      <div className="marquee-row marquee-row-2">
        {row2Items.map((item, i) => (
          <div key={`r2-${i}`} className="marquee-item">
            <span className="marquee-dot" />
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}
