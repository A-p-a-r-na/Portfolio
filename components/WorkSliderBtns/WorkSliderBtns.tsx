"use client";

import { useSwiper } from "swiper/react";
import { PiCaretLeftBold, PiCaretRightBold } from "react-icons/pi";

type BtnPros = {
  containerStyles: string;
  btnStyles: string;
  iconsSTyles: string;
};

const WorkSliderBtns = ({
  containerStyles,
  btnStyles,
  iconsSTyles,
}: BtnPros) => {
  const swiper = useSwiper();
  return (
    <div className={containerStyles}>
      <button className={btnStyles} onClick={() => swiper.slidePrev()}>
        <PiCaretLeftBold className={iconsSTyles} />
      </button>
      <button className={btnStyles} onClick={() => swiper.slideNext()}>
        <PiCaretRightBold className={iconsSTyles} />
      </button>
    </div>
  );
};

export default WorkSliderBtns;
