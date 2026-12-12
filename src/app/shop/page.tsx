"use client";

import { useState } from "react";
import { PageHero, SectionHeading, Photo } from "../components";

const products = [
  { name: "Habesha Celebration Dress", category: "Textiles", image: "photo-1590736969955-71cc94901144", text: "Handwoven cotton and carefully embroidered details for special gatherings." },
  { name: "Netela Shawl", category: "Textiles", image: "photo-1606760227091-3dd870d97f1d", text: "A light, graceful cotton wrap woven by local artisans." },
  { name: "Handwoven Mesob", category: "Basketry", image: "photo-1600210492486-724fe5c67fb0", text: "A colorful lidded basket traditionally used to share a meal." },
  { name: "Clay Jebena", category: "Coffee Ceremony", image: "photo-1495474472287-4d71bcdd2085", text: "A handmade clay coffee pot at the heart of the Ethiopian buna ceremony." },
  { name: "Coffee Ceremony Set", category: "Coffee Ceremony", image: "photo-1442512595331-e89e73853f31", text: "Small traditional cups, ready for the first, second and third round." },
  { name: "Woven Table Runner", category: "Home & Decor", image: "photo-1606760227091-3dd870d97f1d", text: "A bright accent woven with regional patterns and patient hands." },
  { name: "Handcrafted Cross", category: "Accessories", image: "photo-1577083552431-6e5fd01aa342", text: "A small keepsake inspired by Ethiopia’s enduring metalwork traditions." },
  { name: "Decorative Wall Basket", category: "Basketry", image: "photo-1600210492486-724fe5c67fb0", text: "A woven piece that brings the color and craft of home to your walls." },
];
const categories = ["All", "Textiles", "Basketry", "Coffee Ceremony", "Home & Decor", "Accessories"];

export default function ShopPage() {
  const [category, setCategory] = useState("All");
  const visible = products.filter((product) => category === "All" || product.category === category);
  return <>
    <PageHero eyebrow="Made by hand, carried with pride" title="Culture & craft" text="Meet the objects, textiles and traditions that make an Ethiopian home feel like home. Every piece has a story, and a maker behind it." image="photo-1606760227091-3dd870d97f1d" compact />
    <section className="section" style={{ paddingTop: 15 }}><div className="section-inner"><SectionHeading eyebrow="A living heritage" title="A piece of Ethiopia to admire." text="A curated showcase of traditional artistry and everyday beauty from across Ethiopia." /><div className="filter-list shop-filters" aria-label="Filter products">{categories.map((item) => <button key={item} className={`filter-chip ${category === item ? "active" : ""}`} onClick={() => setCategory(item)}>{item}</button>)}</div><div className="product-grid">{visible.map((product) => <article className="product-card" key={product.name}><Photo id={product.image} label={product.name} /><div className="product-card-body"><span className="product-category">{product.category}</span><h3>{product.name}</h3><p>{product.text}</p></div></article>)}</div><div className="info-banner">Our culture collection is a showcase of Ethiopian craft. Items are not available to purchase through this website.</div></div></section>
  </>;
}
