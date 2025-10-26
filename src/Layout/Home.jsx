import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Main from '../components/ContactSection';
import ContactSection from '../components/ContactSection';
import WorkSamples from '../components/WorkSamples';
import Footer from '../components/Footer';

const Home = () => {
    return (
        <div>
            <nav>
                <Navbar></Navbar>
            </nav>
            <header>
                <Hero></Hero>
            </header>
            <hr className="border-0 h-[1px] bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
            <main className='mt-20'>
                <ContactSection></ContactSection>
            </main>
            <section>
                <WorkSamples></WorkSamples>
            </section>
            <footer>
                <Footer></Footer>
            </footer>
        </div>
    );
};

export default Home;