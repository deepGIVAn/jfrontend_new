import { useEffect, useState } from 'react';

// Static text: no scroll-linked fade. Same markup and look as before.
const AnimatedText = ({ text, className }) => {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const words = text.split(" ");

  return (
    <div>
      <p className={hydrated ? "sr-only" : `text-white ${className}`}>{text}</p>
      {hydrated && (
        <div aria-hidden="true" className={`flex flex-wrap text-white ${className}`}>
          {words.map((word, i) => (
            <span key={i} className="relative mr-2">
              <span>{word}</span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default AnimatedText;
