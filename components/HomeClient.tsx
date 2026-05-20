"use client";

import { useState, useCallback } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import MenuSection from "./Menu";
import Gallery from "./Gallery";
import Reviews from "./Reviews";
import Location from "./Location";
import Footer from "./Footer";
import ReservationModal from "./ReservationModal";

interface HomeClientProps {
  googleRating?: number;
  googleReviewCount?: number;
}

export default function HomeClient({ googleRating, googleReviewCount }: HomeClientProps) {
  const [reservationOpen, setReservationOpen] = useState(false);
  const openReservation = useCallback(() => setReservationOpen(true), []);
  const closeReservation = useCallback(() => setReservationOpen(false), []);

  return (
    <>
      <Navbar onOpenReservation={openReservation} />
      <Hero />
      <About />
      <MenuSection />
      <Gallery />
      <Reviews rating={googleRating} reviewCount={googleReviewCount} />
      <Location onOpenReservation={openReservation} />
      <Footer />
      <ReservationModal isOpen={reservationOpen} onClose={closeReservation} />
    </>
  );
}
