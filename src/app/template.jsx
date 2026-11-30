// Re-mounts on every navigation, so each page gets one short entrance.
export default function Template({ children }) {
  return <div className="page">{children}</div>;
}
