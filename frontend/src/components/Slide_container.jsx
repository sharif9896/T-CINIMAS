import Slider from "./Slider";

const Slide_container = () => {
  const slides = [
    "slides1.avif",
    "slides2.avif",
    "slides3.avif",
    "slides4.webp",
  ];
  return (
    <>
      <br />
      <Slider autodslide={true} autoslideInterval={3000}>
        {slides.map((slide, index) => (
          <img key={index}  src={slide} alt="" />
        ))}
      </Slider>
    </>
  );
};
export default Slide_container;
