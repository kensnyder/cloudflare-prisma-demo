// Side-effect stylesheet imports (e.g., `import './file.css'`)
declare module '*.css' {
  const css: string;
  export default css;
}
