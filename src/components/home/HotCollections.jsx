import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import Skeleton from "../UI/Skeleton";

const HotCollections = () => {
  
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true)

  useEffect(() => {
     async function fetchData() {
      try {
        setLoading(true)
        const { data } = await axios.get(`https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections`
        );
        setCollections(data)
      } catch(error) {
        console.error("Error fetching hot collections", error);
      } finally {
        setTimeout(() => {
          setLoading(false)
        }, 50000)
      }   
  }
  fetchData()
  }, [])

  return (
    <section id="section-collections" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>Hot Collections</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
          <OwlCarousel key={loading ? "loading" : "loaded"} className="owl-theme" items={4} autoplay={!loading} loop={!loading} margin={10} nav responsive={{
            0: {items: 1},
            768: {items: 2},
            992: {items: 4}
          }}>
            {loading ? Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} />
            ))
            : 
            collections.slice(0,6).map((collection) => (
              <div key={collection.id}>
                <div className="nft_coll">
                  <div className="nft_wrap">
                    <Link to={`/item-details/${collection.nftId}`}>
                      <img src={collection.nftImage} className="lazy img-fluid" alt={collection.title} />
                    </Link>
                  </div>
                  <div className="nft_coll_pp">
                    <Link to={`/author/${collection.authorId}`}>
                      <img className="lazy pp-coll" src={collection.authorImage} alt="" />
                    </Link>
                    <i className="fa fa-check"></i>
                  </div>
                  <div className="nft_coll_info">
                    <Link to="/explore">
                      <h4>{collection.title}</h4>
                    </Link>
                    <span>ERC-{collection.code}</span>
                  </div>
                </div>
              </div>
            ))
            }
          </OwlCarousel>
        </div>
      </div>
    </section>
  );
};

export default HotCollections;
