import React, { useEffect } from "react";
import { DestinationsContext } from "./DestinationsContext";
import dest1 from "../Assets/destination1.png";
import dest2 from "../Assets/destination2.png";
import dest3 from "../Assets/destination3.png";
import dest4 from "../Assets/destination4.png";
import dest5 from "../Assets/destination5.png";
import dest6 from "../Assets/destination6.png";
import dest7 from "../Assets/destination7.png";
import dest8 from "../Assets/destination8.png";
import { useMemo, useState } from "react";
import type { DestinationCardData } from "../utilties/interfaces";
import Loader from "../Components/Loader";

export default function DestinationsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const destinationCards = [
    {
      id: 0,
      title: "Tokyo, Japan",
      description: "The Global Neon Capital",
      region: "asia",
      image: dest1,
      rate: "4.1",
      isLiked: true,
    },
    {
      id: 1,
      title: "Seoul, S. Korea",
      description: "Cyberpunk Tech Hub",
      region: "asia",
      image: dest2,
      rate: "4.9",
      isLiked: false,
    },
    {
      id: 2,
      title: "Reykjavik, Iceland",
      description: "Nature's Own Neon Show",
      region: "europe",
      image: dest3,
      rate: "4.6",
      isLiked: true,
    },
    {
      id: 3,
      title: "New York, USA",
      description: "The Concrete Jungle",
      region: "americas",
      image: dest4,
      rate: "4.5",
      isLiked: false,
    },
    {
      id: 4,
      title: "Berlin, Germany",
      description: "Industrial Nightlife Hub",
      region: "europe",
      image: dest5,
      rate: "4.7",
      isLiked: false,
    },
    {
      id: 5,
      title: "Singapore",
      description: "Garden City of the Future",
      region: "asia",
      image: dest6,
      rate: "4.8",
      isLiked: true,
    },
    {
      id: 6,
      title: " Dubai, UAE",
      description: "Luxury High-Tech Oasis",
      region: "asia",
      image: dest7,
      rate: "5.0",
      isLiked: true,
    },
    {
      id: 7,
      title: "Hong Kong",
      description: "Vertical Neon Labyrinth",
      region: "asia",
      image: dest8,
      rate: "4.0",
      isLiked: false,
    },
  ];

  // States
  const [cards, setCards] = useState(destinationCards);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  const handleCardChange = (updatedCard: DestinationCardData) => {
    setCards(
      cards.map((card) => {
        if (card.id === updatedCard.id) {
          return updatedCard;
        } else {
          return card;
        }
      }),
    );
  };

  const handleFilterChoice = (e: React.MouseEvent<HTMLButtonElement>) => {
    const regin = e.currentTarget.dataset.region;
    if (!regin) return;
    setFilter(regin);
  };

  const filterdData = useMemo(() => {
    if (filter !== "all") {
      return cards.filter((card) => {
        return card.region === filter;
      });
    } else {
      return cards;
    }
  }, [filter, cards]);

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
    <DestinationsContext.Provider
      value={{
        filter: filter,
        filterdData: filterdData,
        onChangeFilter: handleFilterChoice,
        onCardChange: handleCardChange,
      }}
    >
      {children}
    </DestinationsContext.Provider>
  );
}
