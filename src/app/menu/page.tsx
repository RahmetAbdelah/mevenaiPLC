"use client";

import { useMemo, useState } from "react";
import { dishes, Dish, FoodCard, OrderModal, PageHero, SectionHeading } from "../components";

const categories = ["All", "Main Dishes", "Traditional", "Vegetarian", "Beverages", "Desserts"];

export default function MenuPage() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Dish | null>(null);
  const filtered = useMemo(() => dishes.filter((dish) => (category === "All" || dish.category === category) && `${dish.name} ${dish.description}`.toLowerCase().includes(search.toLowerCase())), [category, search]);
  return <>
    <PageHero eyebrow="Made to be shared" title="The menu" text="A table full of stories, spices and generous helpings. Everything is prepared fresh in our Addis Ababa kitchen." image="photo-1547592180-85f173990554" compact />
    <section className="section" style={{ paddingTop: 16 }}><div className="section-inner"><SectionHeading eyebrow="From our kitchen" title="Find your new favorite." text="Browse the menu, make it yours, and order right here when you’re dining with us." /><div className="menu-toolbar"><div className="filter-list" role="group" aria-label="Filter menu by category">{categories.map((item) => <button key={item} className={`filter-chip ${category === item ? "active" : ""}`} onClick={() => setCategory(item)}>{item}</button>)}</div><input className="search-field" type="search" placeholder="Search the menu..." aria-label="Search menu" value={search} onChange={(event) => setSearch(event.target.value)} /></div>
      <div className="menu-grid">{filtered.map((dish) => <FoodCard key={dish.id} dish={dish} onOrder={setSelected} />)}</div>
      {!filtered.length && <div className="empty-state"><h3>No dishes found</h3><p>Try a different search or category.</p></div>}
      <div className="info-banner">Ordering is for guests currently dining inside Abeba. Please enter your table number at checkout so our team can bring your order to you.</div>
    </div></section><OrderModal key={selected?.id ?? "closed"} dish={selected} close={() => setSelected(null)} />
  </>;
}
