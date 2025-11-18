import 'react';

// allow setting `style={{ '--variable': 'whatever' }}` in a component
declare module 'react' {
  interface CSSProperties {
    [key: `--${string}`]: string | number;
  }
}
