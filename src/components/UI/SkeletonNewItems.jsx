import React from "react";

const SkeletonNewItems = () => {
  return (
    <div className="newItems__skeleton--box">
        <div className="author_list_pp">
            <div className="skeleton-author__authorImg"></div>
            <i className="fa fa-check"></i>
        </div>
        <div className="newItems__nftImg--skeleton"></div>
        <div className="newItems__title--skeleton"></div>
        <div className="newItems__detail--skeleton">
            <div className="newItems__price--skeleton"></div>
            <div className="newItems__likes--skeleton">
                <i className="newItems__heart fa fa-heart"></i>
                <div className="newItems__likes"></div>
            </div>
        </div>
    </div>
  );
};

export default SkeletonNewItems;