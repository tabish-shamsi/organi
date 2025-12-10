import Link from "next/link";

export default function HomeBackgroundImage() {
  return (
    <div
      className="hero__item"
      style={{
        backgroundImage: `url(/image/banner.jpg)`,
        backgroundSize: "cover",
        backgroundPosition: "center left",
      }}
    >
      <div className="hero__text">
        <span>FRUIT FRESH</span>
        <h2>
          Vegetable <br />
          100% Organic
        </h2>
        <p>Free Pickup and Delivery Available</p>
        <Link aria-label="Shop now" href="/shop" className="primary-btn">
          SHOP NOW
        </Link>
      </div>
    </div>
  );
}
