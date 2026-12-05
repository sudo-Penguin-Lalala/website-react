const HOME_SEO = {
  title: "NNT - Thien Nguyen",
  description:
    "Thien Nguyen (NNT) - Homelab tinkerer & Linux enthusiast. Building self-hosted services, open-source tools, and personal cloud infrastructure.",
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
