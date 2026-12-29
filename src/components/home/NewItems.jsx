import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import OwlCarousel from "react-owl-carousel"
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import Countdown from "./Countdown";
import SkeletonNewItems from "../UI/SkeletonNewItems";


const NewItems = () => {
  const [itemsData, setItemsData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchNewItems() {
      try {
        setLoading(true)
        const { data } = await axios.get(`https://us-central1-nft-cloud-functions.cloudfunctions.net/newItems`)
        setItemsData(data)
      } catch(error) {
        console.error("Error fetching New Items Data", error)
      } finally {
        setTimeout(() => {
          setLoading(false)
        }, 5000)
      }
    }
    fetchNewItems()
  }, [])


  return (
    <section id="section-items" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>New Items</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
          <OwlCarousel key={loading ? "loading" : "loaded"} className="owl-theme" items={4} autoplay={!loading} loop={!loading} margin={10} nav responsive={{
                      0: {items: 1},
                      768: {items: 2},
                      992: {items: 4}
              }}>
            {loading ? Array.from({ length: 4 }).map((_, index) => (
              <SkeletonNewItems key={index} />
            )) : itemsData.slice(0,6).map((itemsData) => (
            <div className="coll">
              <div className="nft__item">
                <div className="author_list_pp">
                  <Link
                    to={`/author/${itemsData.authorId}`}
                    data-bs-toggle="tooltip"
                    data-bs-placement="top"
                    title={`${itemsData.title}`}
                  >
                    <img className="lazy" src={itemsData.authorImage} alt="" />
                    <i className="fa fa-check"></i>
                  </Link>
                </div>
                {/* Dynamic countdown timer from API */}
                <Countdown expiryDate={itemsData.expiryDate} />

                <div className="nft__item_wrap">
                  <div className="nft__item_extra">
                    <div className="nft__item_buttons">
                      <button>Buy Now</button>
                      <div className="nft__item_share">
                        <h4>Share</h4>
                        <a href="" target="_blank" rel="noreferrer">
                          <i className="fa fa-facebook fa-lg"></i>
                        </a>
                        <a href="" target="_blank" rel="noreferrer">
                          <i className="fa fa-twitter fa-lg"></i>
                        </a>
                        <a href="">
                          <i className="fa fa-envelope fa-lg"></i>
                        </a>
                      </div>
                    </div>
                  </div>

                  <Link to={`/item-details/${encodeURIComponent(itemsData.title)}`}>
                    <img
                      src={itemsData.nftImage}
                      className="lazy nft__item_preview"
                      alt=""
                    />
                  </Link>
                </div>
                <div className="nft__item_info">
                  <Link to="/item-details">
                    <h4>{itemsData.title}</h4>
                  </Link>
                  <div className="nft__item_price">{itemsData.price} ETH</div>
                  <div className="nft__item_like">
                    <i className="fa fa-heart"></i>
                    <span>{itemsData.likes}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </OwlCarousel>
        </div>
      </div>
    </section>
  );
};

export default NewItems;
