import { BlogsContentContext } from "./BlogsContentContext";
import type { BlogCardData } from "../utilties/interfaces";
import React, { useEffect } from "react";
import { useState, useMemo } from "react";
import blog1 from "../Assets/blogs-sec-1.png";
import blog2 from "../Assets/blogs-sec-2.png";
import blog3 from "../Assets/blogs-sec-3.png";
import blog4 from "../Assets/blogs-sec-4.png";
import Loader from "../Components/Loader";

export default function BlogsContentProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const blogsData = [
    {
      id: 0,
      title: "Singapore: The Garden City's Evolution",
      description:
        "From Hawker centers to futuristic sky gardens, discover the perfect blend of tradition and tomorrow in Singapore.",
      image: blog1,
      category: "guides",
      postDay: "May 08, 2024",
      postedFrom: "15 min",
    },
    {
      id: 1,
      title: "Mastering Golden Hour in the Wild",
      description:
        "The ultimate guide to capturing stunning landscape photos when the lighting is just right.",
      image: blog2,
      category: "review",
      postDay: "May 05, 2024",
      postedFrom: "9 min",
    },
    {
      id: 2,
      title: "Hidden Gems of the Ring Road",
      description:
        "Beyond the tourist hotspots, Iceland holds secrets that only the most daring travelers discover. Explore the untouched highlands.",
      image: blog3,
      category: "adventure",
      postDay: "May 14, 2024",
      postedFrom: "12 min",
    },
    {
      id: 3,
      title: "Digital Nomad Essentials for 2024",
      description:
        "Working from anywhere requires the right kit. We've tested the latest gear to keep you productive in paradise.",
      image: blog4,
      category: "tips",
      postDay: "May 10, 2024",
      postedFrom: "8 min",
    },
  ];
  const [loading, setLoading] = useState(true);

  const [blogsCards, setBlogsCards] = useState<BlogCardData[]>(blogsData);
  const [filter, setFilter] = useState<string>("all");

  const handleFilterChange = (e: React.MouseEvent<HTMLLIElement>) => {
    const type = e.currentTarget.dataset.type;
    if (!type) return;
    setFilter(type);
    setBlogsCards(blogsCards);
  };

  const filterdData = useMemo(() => {
    if (filter === "all") {
      return blogsCards;
    } else {
      return blogsCards.filter((card) => {
        return card.category === filter;
      });
    }
  }, [filter, blogsCards]);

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
    <BlogsContentContext.Provider
      value={{
        filter: filter,
        filterdData: filterdData,
        onFilterChange: handleFilterChange,
      }}
    >
      {children}
    </BlogsContentContext.Provider>
  );
}
