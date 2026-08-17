import React, { useEffect, useMemo, useState } from "react";
import { ToursContext } from "./ToursContext";
import tour1 from "../Assets/tours-sec-1.png";
import tour2 from "../Assets/tours-sec-2.png";
import tour3 from "../Assets/tours-sec-3.png";
import tour4 from "../Assets/tours-sec-4.png";
import Loader from "../Components/Loader";

export default function ToursProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const toursData = [
    {
      id: 0,
      title: "Tokyo Neon Night",
      description:
        "Immerse yourself in the cyber-future of Shinjuku and Akihabara. Private rooftop access and hidden tech bars tour.",
      city: "Tokyo, Japan",
      image: tour1,
      price: "1,200",
      duration: "5",
      tags: ["relax", "adventure", "cultural", "nightLife"],
    },
    {
      id: 1,
      title: "Icelandic Aurora",
      description:
        "Witness the celestial dance of the Northern Lights from a private geodesic glass dome far from city lights.",
      city: "Reykjavik, Iceland",
      image: tour2,
      price: "2500",
      duration: "7",
      tags: ["relax", "cultural"],
    },
    {
      id: 2,
      title: "Zen Tech Retreat",
      description:
        "A fusion of ancient meditation and bio-hacking wellness in the heart of Bali's jungle. Digital detox with a twist.",
      city: "Ubud, Bali",
      image: tour3,
      price: "1850",
      duration: "10",
      tags: ["relax"],
    },
    {
      id: 3,
      title: "Garden City 2.0",
      description:
        "Explore the world's most sustainable city. Exclusive tour of vertical gardens and futuristic hydro-infrastructure.",
      city: "Singapore City",
      image: tour4,
      price: "950",
      duration: "4",
      tags: ["adventure", "cultural", "nightLife"],
    },
  ];

  const [toursCards, setToursCards] = useState(toursData);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  const handleFilterData = (e: React.MouseEvent<HTMLButtonElement>) => {
    const type = e.currentTarget.dataset.type;
    if (!type) return;
    setFilter(type);
    setToursCards(toursData);
  };

  const filteredData = useMemo(() => {
    if (filter === "all") {
      return toursCards;
    } else {
      return toursCards.filter((card) => {
        return card.tags.includes(filter);
      });
    }
  }, [filter, toursCards]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => {
      clearTimeout(timer);
    };
  }, []);
  if (loading) {
    return <Loader />;
  }
  return (
    <ToursContext.Provider
      value={{
        filter: filter,
        filteredData: filteredData,
        onChangeFilter: handleFilterData,
      }}
    >
      {children}
    </ToursContext.Provider>
  );
}
