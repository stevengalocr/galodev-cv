/**
 * Every route arrives with a short slide. CSS only, and never through opacity:
 * the content is readable before (and without) any JavaScript. It ends on
 * `none`, so no filter or transform stays on an 8,000 px tall page.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
