import React from "react";

const Skeleton = () => {
  return (
    <div className="skeleton-box">
        <div className="owl-theme__nftImg--skeleton"></div>
        <div className="owl-theme__authorImg--skeleton"></div>
        <div className="owl-theme__title--skeleton"></div>
        <div className="owl-theme__code--skeleton"></div>
    </div>
  );
};

export default Skeleton;
