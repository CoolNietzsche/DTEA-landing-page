// Small sand label that sits above section headings, written as "// Label".
export default function Tag({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <span className={`cl-tag${light ? " cl-tag--light" : ""}`}>{"// "}{children}</span>;
}
