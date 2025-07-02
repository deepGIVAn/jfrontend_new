# Scroll Visibility Detection with Lenis

This guide shows how to detect when components with specific IDs come into the visible scroll window and perform actions.

## Installation

The hooks are already created in your project:
- `app/hooks/useScrollVisibility.js` - Basic Intersection Observer hooks
- `app/hooks/useLenisScrollVisibility.js` - Lenis-integrated hooks

## Basic Usage

### 1. Single Element Detection

```jsx
import { useLenisScrollVisibility } from '../hooks/useLenisScrollVisibility';

function MyComponent() {
  const { isVisible, scrollToElement } = useLenisScrollVisibility(
    'my-section-id',
    { offset: -110, duration: 4.5 }, // Lenis scroll options
    { threshold: 0.3 } // Intersection Observer options
  );

  // React to visibility changes
  useEffect(() => {
    if (isVisible) {
      console.log('Section is now visible!');
      // Trigger animations, load data, etc.
    }
  }, [isVisible]);

  return (
    <div>
      <button onClick={() => scrollToElement()}>
        Scroll to Section
      </button>
      <section id="my-section-id">
        <h2>My Section {isVisible ? '(Visible)' : '(Hidden)'}</h2>
      </section>
    </div>
  );
}
```

### 2. Multiple Elements with Actions

```jsx
import { useScrollActions } from '../hooks/useLenisScrollVisibility';

function MyPage() {
  const scrollActionConfig = useMemo(() => ({
    'hero-section': () => {
      console.log('Hero is visible');
      // Start hero animations
      gsap.to('.hero-title', { opacity: 1, y: 0, duration: 1 });
    },
    
    'features-section': () => {
      console.log('Features are visible');
      // Load feature data
      loadFeatures();
    },
    
    'contact-section': () => {
      console.log('Contact section visible');
      // Focus form, track analytics
      document.querySelector('#contact-form input')?.focus();
    }
  }), []);

  const { visibilityMap } = useScrollActions(scrollActionConfig, {
    threshold: 0.2, // Trigger when 20% visible
    rootMargin: '0px 0px -100px 0px' // Trigger 100px before entering viewport
  });

  return (
    <div>
      <section id="hero-section">Hero Content</section>
      <section id="features-section">Features Content</section>
      <section id="contact-section">Contact Content</section>
    </div>
  );
}
```

### 3. Integration with Your Bot Component

In your `Main.jsx` file, you can add scroll detection like this:

```jsx
// Add to your Main.jsx imports
import { useScrollActions } from '../../hooks/useLenisScrollVisibility';

// Inside your Main component
const scrollActionConfig = useMemo(() => ({
  'chat-trigger-section': () => {
    // Auto-open chat when user scrolls to specific section
    if (!chatWindowVisible) {
      chatWindowAction(true);
    }
  },
  
  'features-section': () => {
    // Show chat notification when features section is visible
    showNotification();
  },
  
  'contact-section': () => {
    // Maybe close chat when contact form is visible
    if (chatWindowVisible) {
      chatWindowAction(false);
    }
  }
}), [chatWindowVisible]);

useScrollActions(scrollActionConfig, {
  threshold: 0.3,
  rootMargin: '0px 0px -50px 0px'
});
```

## Hook Options

### Lenis Scroll Options
```jsx
{
  offset: -110,        // Offset from top when scrolling
  duration: 4.5,       // Animation duration
  easing: (t) => t,    // Custom easing function
  immediate: false,    // Skip animation
  lock: false,         // Lock scroll during animation
  force: false         // Force scroll even if already at target
}
```

### Intersection Observer Options
```jsx
{
  root: null,                    // Viewport as root
  rootMargin: '0px',            // Margin around root
  threshold: 0.1,               // Trigger when 10% visible
  // threshold: [0, 0.25, 0.5, 0.75, 1] // Multiple thresholds
}
```

## Advanced Examples

### Trigger Different Actions at Different Scroll Points

```jsx
const { visibilityMap } = useMultipleScrollVisibility(
  ['section1', 'section2', 'section3'],
  { threshold: [0.1, 0.5, 0.9] },
  (elementId, isVisible, entry) => {
    if (isVisible) {
      switch (entry.intersectionRatio) {
        case 0.1:
          console.log(`${elementId} is 10% visible`);
          break;
        case 0.5:
          console.log(`${elementId} is 50% visible`);
          break;
        case 0.9:
          console.log(`${elementId} is 90% visible`);
          break;
      }
    }
  }
);
```

### Combining with Animations

```jsx
import { gsap } from 'gsap';

const animationConfig = useMemo(() => ({
  'animate-section': () => {
    gsap.timeline()
      .to('.fade-in-element', { opacity: 1, duration: 1 })
      .to('.slide-up-element', { y: 0, opacity: 1, duration: 0.8 }, '-=0.5');
  }
}), []);

useScrollActions(animationConfig);
```

## HTML Structure

Make sure your HTML elements have the correct IDs:

```jsx
<div id="hero-section">Hero content</div>
<div id="features-section">Features content</div>
<div id="contact-section">Contact content</div>
<div id="chat-trigger-section">This triggers chat when visible</div>
```

## Performance Tips

1. Use `useMemo` for action configurations to prevent unnecessary re-renders
2. Debounce expensive operations in your visibility callbacks
3. Use appropriate threshold values - lower values trigger more frequently
4. Consider using `rootMargin` to trigger actions before elements fully enter viewport
5. Clean up any intervals or animations in component unmount

## Common Use Cases

- **Auto-open chat** when user scrolls to specific sections
- **Trigger animations** when elements come into view
- **Load content dynamically** based on scroll position
- **Track analytics** for section visibility
- **Auto-focus forms** when contact sections are visible
- **Show/hide navigation** based on current section
- **Lazy load images** or components
- **Progress indicators** for long pages

## Troubleshooting

1. **Element not detected**: Make sure the element ID exists in the DOM
2. **Actions not triggering**: Check threshold and rootMargin values
3. **Performance issues**: Debounce expensive operations in callbacks
4. **Lenis not working**: Ensure LenisProvider wraps your component
