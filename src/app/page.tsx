"use client"
import { SiteThemeProvider } from '@/components/sections/ThemeProvider';
import CyclopsHero from '@/components/sections/layouts/hero/CyclopsHero';
import MinimalAbout from '@/components/sections/layouts/about/MinimalAbout';
import GalleryBento from '@/components/bento/galleryBento/GalleryBento';
import SimpleKPIBento from '@/components/bento/SimpleKPIBento';
import SimpleFooter from '@/components/sections/layouts/footer/SimpleFooter';

const heroes = [
  {
    title: 'Welcome to Futurist Lens',
    subtitle: 'Capturing the essence of the future through the lens.',
    primaryButtonText: 'View Portfolio',
    secondaryButtonText: 'Contact Me',
    onPrimaryButtonClick: () => { window.scrollTo({ top: document.getElementById('portfolio').offsetTop, behavior: 'smooth' }); },
    onSecondaryButtonClick: () => { window.scrollTo({ top: document.getElementById('contact').offsetTop, behavior: 'smooth' }); }
  }
];

const images = [
  { title: 'Gallery Item 1', image: '/images/forest.jpg' },
  { title: 'Gallery Item 2', image: '/images/logo.svg' },
  { title: 'Gallery Item 3', image: '/images/logo-dot.svg' },
  { title: 'Gallery Item 4', image: '/images/placeholder1.avif' },
  { title: 'Gallery Item 5', image: '/images/placeholder2.avif' },
  { title: 'Gallery Item 6', image: '/images/placeholder3.avif' }
];

const testimonials = [
  { quote: 'Stunning work!', name: 'Jane Doe', role: 'Art Director' },
  { quote: 'Breathtaking visuals, highly recommend!', name: 'John Smith', role: 'Creative Director' }
];

const inquiryForm = () => {
  return (
    <form className="flex flex-col gap-4">
      <input type="text" placeholder="Name" className="border border-gray-300 p-2 rounded" />
      <input type="email" placeholder="Email" className="border border-gray-300 p-2 rounded" />
      <textarea placeholder="Message" className="border border-gray-300 p-2 rounded" />
      <button type="submit" className="bg-primary text-white p-2 rounded">Submit</button>
    </form>
  );
};

export default function Home() {
  return (
    <SiteThemeProvider theme={{ styleVariant: 'funAndTrendy', colorTemplate: 1, textAnimation: 'slide' }}> 
      <section id="hero" className="bg-gradient-to-tr from-blue-500 to-indigo-600 p-12 text-center"> 
        <CyclopsHero {...heroes[0]} /> 
      </section>
      <section id="about" className="p-12 text-center text-white"> 
        <MinimalAbout description="A passionate photographer dedicated to capturing moments that matter." /> 
      </section>
      <section id="portfolio" className="bg-black p-12 text-center"> 
        <GalleryBento items={images} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" /> 
      </section>
      <section id="services" className="p-12 text-center text-white"> 
        <SimpleKPIBento items={[{ value: 'Fashion', description: 'High fashion photography' }, { value: 'Editorial', description: 'Stunning editorial work' }, { value: 'Events', description: 'Capturing unforgettable events' }]} />
      </section>
      <section id="testimonials" className="bg-black p-12 text-center text-white"> 
        {testimonials.map((item, index) => (
          <blockquote key={index} className="mb-4"> 
            <p>“{item.quote}”</p> 
            <cite>– {item.name}, {item.role}</cite> 
          </blockquote> 
        ))} 
      </section> 
      <section id="contact" className="bg-gradient-to-b from-gray-800 to-gray-900 p-12 text-white"> 
        <h2 className="text-3xl mb-4">Contact Me</h2> 
        {inquiryForm()} 
      </section> 
      <footer> 
        <SimpleFooter columns={[{ title: 'Links', items: [{ label: 'Home', onClick: () => {} }] }]} copyrightText="© 2023 Futurist Lens" onPrivacyClick={() => {}} /> 
      </footer> 
    </SiteThemeProvider> 
  );
}