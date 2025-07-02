import { useEffect, useMemo } from 'react';
import { useScrollActions, useLenisScrollVisibility } from '../hooks/useLenisScrollVisibility';

/**
 * Example component showing how to use scroll visibility detection
 */
const ScrollVisibilityExample = () => {
  // Example 1: Single element with custom scroll and actions
  const { isVisible, scrollToElement } = useLenisScrollVisibility(
    'target-section',
    { offset: -110, duration: 4.5 },
    { threshold: 0.3 }
  );

  // Example 2: Multiple elements with different actions
  const scrollActionConfig = useMemo(() => ({
    'hero-section': () => {
      console.log('Hero section is visible');
      // Start hero animations
      document.querySelector('#hero-section')?.classList.add('animate-fade-in');
    },
    
    'features-section': () => {
      console.log('Features section is visible');
      // Trigger feature animations
      const features = document.querySelectorAll('.feature-card');
      features.forEach((card, index) => {
        setTimeout(() => {
          card.classList.add('animate-slide-up');
        }, index * 200);
      });
    },
    
    'testimonials-section': () => {
      console.log('Testimonials section is visible');
      // Start testimonial carousel
      // loadTestimonials();
    },
    
    'contact-section': () => {
      console.log('Contact section is visible');
      // Focus on contact form, track analytics, etc.
      const firstInput = document.querySelector('#contact-form input');
      firstInput?.focus();
    }
  }), []);

  const { visibilityMap } = useScrollActions(scrollActionConfig, {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
  });

  // React to specific visibility changes
  useEffect(() => {
    if (isVisible) {
      console.log('Target section is now visible!');
      // Perform any additional actions
    }
  }, [isVisible]);

  return (
    <div className="scroll-visibility-example">
      {/* Navigation with scroll-to functionality */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur z-50">
        <div className="flex gap-4 p-4">
          <button 
            onClick={() => scrollToElement('hero-section')}
            className="px-4 py-2 bg-blue-500 text-white rounded"
          >
            Go to Hero
          </button>
          <button 
            onClick={() => scrollToElement('features-section')}
            className="px-4 py-2 bg-green-500 text-white rounded"
          >
            Go to Features
          </button>
          <button 
            onClick={() => scrollToElement('contact-section')}
            className="px-4 py-2 bg-purple-500 text-white rounded"
          >
            Go to Contact
          </button>
        </div>
      </nav>

      {/* Content sections */}
      <main className="pt-20">
        <section id="hero-section" className="h-screen bg-blue-100 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Hero Section</h1>
            <p>This section will trigger animations when it comes into view</p>
            <div className={`mt-4 text-sm ${visibilityMap['hero-section'] ? 'text-green-600' : 'text-gray-400'}`}>
              Status: {visibilityMap['hero-section'] ? 'Visible' : 'Not visible'}
            </div>
          </div>
        </section>

        <section id="features-section" className="h-screen bg-green-100 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-4">Features Section</h2>
            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="feature-card p-4 bg-white rounded shadow">Feature 1</div>
              <div className="feature-card p-4 bg-white rounded shadow">Feature 2</div>
              <div className="feature-card p-4 bg-white rounded shadow">Feature 3</div>
            </div>
            <div className={`mt-4 text-sm ${visibilityMap['features-section'] ? 'text-green-600' : 'text-gray-400'}`}>
              Status: {visibilityMap['features-section'] ? 'Visible' : 'Not visible'}
            </div>
          </div>
        </section>

        <section id="target-section" className="h-screen bg-yellow-100 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-4">Target Section</h2>
            <p>This section is being watched with useLenisScrollVisibility</p>
            <div className={`mt-4 text-sm ${isVisible ? 'text-green-600' : 'text-gray-400'}`}>
              Status: {isVisible ? 'Visible' : 'Not visible'}
            </div>
          </div>
        </section>

        <section id="testimonials-section" className="h-screen bg-purple-100 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-4">Testimonials Section</h2>
            <p>Testimonials and reviews go here</p>
            <div className={`mt-4 text-sm ${visibilityMap['testimonials-section'] ? 'text-green-600' : 'text-gray-400'}`}>
              Status: {visibilityMap['testimonials-section'] ? 'Visible' : 'Not visible'}
            </div>
          </div>
        </section>

        <section id="contact-section" className="h-screen bg-red-100 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-4">Contact Section</h2>
            <form id="contact-form" className="max-w-md mx-auto">
              <input 
                type="text" 
                placeholder="Your name" 
                className="w-full p-2 mb-4 border rounded"
              />
              <input 
                type="email" 
                placeholder="Your email" 
                className="w-full p-2 mb-4 border rounded"
              />
              <button className="w-full p-2 bg-blue-500 text-white rounded">
                Send Message
              </button>
            </form>
            <div className={`mt-4 text-sm ${visibilityMap['contact-section'] ? 'text-green-600' : 'text-gray-400'}`}>
              Status: {visibilityMap['contact-section'] ? 'Visible' : 'Not visible'}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ScrollVisibilityExample;
