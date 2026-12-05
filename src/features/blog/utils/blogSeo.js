const HOME_SEO = {
  title: "NNT - Thien Nguyen",
  description:
    "Thien Nguyen (NNT). I like building and breaking my own servers. At least when something goes down at 2 AM, I know whose fault it is.",
  canonical: "https://nnt25.io.vn/",
};

export function setPageSeo({ title, description, canonical }) {
  if (typeof document === "undefined") return;
  if (title) {
    document.title = title;
  }
  if (description) {
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", description);
  }
  if (canonical) {
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) canonicalLink.setAttribute("href", canonical);
  }
}

export function resetHomeSeo() {
  setPageSeo(HOME_SEO);
}
