import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const featured = [
  {
    type: "game",
    title: "Cyberpunk 2077",
    img: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg",
    desc: "Путешествие по мегаполису будущего, неоновые истории, свобода выбора.",
  },
  {
    type: "film",
    title: "Blade Runner 2049",
    img: "https://image.tmdb.org/t/p/w1280/aKx1ARwG55zZ0GpRvU2WrGrCG9o.jpg",
    desc: "Новый взгляд на будущее, искусственный интеллект и философия выживания."
  },
  {
    type: "game",
    title: "Red Dead Redemption 2",
    img: "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg",
    desc: "Вестерн, классика морали, выборы героя в огромном мире."
  },
  {
    type: "film",
    title: "V for Vendetta",
    img: "https://image.tmdb.org/t/p/w1280/7IxtzZX4Q7DDPPR6Rkm1bHcwWgH.jpg",
    desc: "Маска протеста, политика и свобода, революция и борьба за правду."
  }
];

export default function FeaturedSlider({ theme }) {
  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    arrows: true,
    autoplaySpeed: 3700,
  };

  return (
    <div style={{
      width: "100vw",
      height: "520px",
      background: theme === "night" ? "#1a1a1e" : "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 40,
      overflow: "hidden",
      boxShadow: theme === "night" ? "0 16px 48px #ff2d5520" : "0 6px 24px #2222"
    }}>
      <Slider {...settings} style={{ width: "80vw", margin: "0 auto" }}>
        {featured.map((item, idx) => (
          <div key={idx}>
            <div style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 44
            }}>
              <img src={item.img} alt={item.title}
                style={{
                  width: 450,
                  height: 320,
                  objectFit: "cover",
                  borderRadius: "30px",
                  boxShadow: "0 10px 40px #ff2d5560"
                }}
              />
              <div style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                justifyContent: "center"
              }}>
                <h2 style={{
                  color: "#ff2d55",
                  fontSize: 40,
                  fontWeight: 900,
                  margin: "0 0 15px 0"
                }}>
                  {item.title}
                </h2>
                <span style={{
                  background: item.type === "game" ? "#272a2f" : "#ff2d55",
                  color: "#fff",
                  fontWeight: 700,
                  borderRadius: 7,
                  padding: "6px 18px",
                  fontSize: 18,
                  marginBottom: 14
                }}>
                  {item.type === "game" ? "ИГРА" : "ФИЛЬМ"}
                </span>
                <p style={{
                  fontSize: 22,
                  fontWeight: 600,
                  color: theme === "night" ? "#fff" : "#222",
                  opacity: 0.9
                }}>
                  {item.desc}
                </p>
                <button style={{
                  background: "#ff2d55",
                  marginTop: 28,
                  color: "#fff",
                  border: "none",
                  padding: "14px 33px",
                  fontSize: 19,
                  borderRadius: 9,
                  fontWeight: 700,
                  cursor: "pointer",
                  boxShadow: "0 2px 16px #ff2d5520",
                  transition: ".22s"
                }}>
                  Подробнее
                </button>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
