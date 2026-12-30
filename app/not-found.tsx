/**
 * 404 — keeps <main id="main"> so the root layout's skip link has a
 * target, and gives the page a real title instead of the site default.
 */
export default function NotFound() {
  return (
    <main id="main" data-zone="404">
      <div className="page">
        <p className="page-index">404</p>
        <h1 className="page-title">No such page.</h1>
        <p className="page-lede">
          That path is not here. Back to the{" "}
          <a href="/">homepage</a>.
        </p>
      </div>
    </main>
  );
}
