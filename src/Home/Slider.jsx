import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Pagination, FreeMode } from "swiper/modules";
import "swiper/css/pagination";
import axios from "axios";
import "./home.css";

const Slider = () => {
  const [projects, setproject] = useState([]);
  useEffect(() => {
    axios.get("/data.json").then((res) => {
      setproject(res.data.project);
    });
  }, []);

  return (
    <div>
      <Swiper
        slidesPerView={1}
        spaceBetween={30}
        freeMode={true}
        pagination={{ clickable: true }}
        breakpoints={{
          640: { width: 640, slidesPerView: 1 },
          768: {
            width: 768,
            slidesPerView: 2,
          },
          992: {
            width: 992,
            slidesPerView: 3,
          },
        }}
        modules={[FreeMode, Pagination]}
        className="mySwiper wow fadeInUp"
        data-wow-duration="2s"
        data-wow-delay="0.5"
      >
        {projects.map((project) => (
          <SwiperSlide>
            <img
              className="project.id"
              src={project.photo}
              alt="pho"
              style={{ width: "100%", height: "auto" }}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;
