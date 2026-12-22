import { useState, useEffect } from "react";
import PageMeta from "../components/PageMeta";
import { announcementIndex, announcementCategories, announcementSchema, filterAnnouncements } from "../data/announcements.js";
import { AnnouncementIndexContent, AnnouncementArticleContent } from "./announcementContent.js";
import "./Announcements.css";

function AnnouncementMeta({ page }) {
  return <PageMeta title={page.title} description={page.description} path={page.path}
    type={page.kind === "announcement-index" ? "website" : "article"} schema={announcementSchema(page)} />;
}

export function Announcements() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const controls = <div className="ann-controls">
    <label>Search announcements<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by topic or feature" /></label>
    <label>Category<select value={category} onChange={(event) => setCategory(event.target.value)}>
      <option value="">All categories</option>
      {announcementCategories.map((item) => <option key={item}>{item}</option>)}
    </select></label>
  </div>;
  return <><AnnouncementMeta page={announcementIndex} /><AnnouncementIndexContent articles={filterAnnouncements(query, category)} controls={controls} /></>;
}

export function AnnouncementArticle({ article }) {
  return <><AnnouncementMeta page={article} /><AnnouncementArticleContent article={article} /></>;
}

export function AnnouncementNotFound() {
  useEffect(() => {
    const robots = document.querySelector('meta[name="robots"]');
    const original = robots?.content;
    if (robots) robots.content = "noindex,follow";
    document.title = "Announcement not found | SecRole";
    return () => { if (robots) robots.content = original; };
  }, []);
  return <div className="ann-wrap"><h1>Announcement not found</h1><p><a href="/announcements">Browse published announcements</a></p></div>;
}
