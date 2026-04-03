import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Philosophy from '../components/Philosophy';
import Protocol from '../components/Protocol';
import ExperienceTiers from '../components/ExperienceTiers';
import Footer from '../components/Footer';

const Home = () => {
    return (
        <>
            <Navbar />
            <Hero />
            <Features />
            <Philosophy />
            <Protocol />
            <ExperienceTiers />
            <Footer />
        </>
    );
};

export default Home;
