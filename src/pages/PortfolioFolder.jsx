import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import PortfolioModal from "../components/PortfolioModal";
import { optimizeImageUrl } from "../utils/cloudinaryOpt";
import { usePageMeta } from "../utils/usePageMeta";
import "../styles/portfolioGallery.css";

import API from "../config/api";

export default function PortfolioFolder() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [items, setItems] = useState([]);
  const [folderName, setFolderName] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);

  usePageMeta({
    title: folderName ? `${folderName} — Portfolio | Editiv Agency` : "Portfolio | Editiv Agency",
    description: folderName
      ? `Explore ${folderName} creative work and campaigns by Editiv Agency.`
      : "Explore portfolio work and campaigns by Editiv Agency.",
  });

  useEffect(() => {
    const fetchFolderAndItems = async () => {
      try {
        const [itemsRes, foldersRes] = await Promise.all([
          axios.get(`${API}/portfolio?folderId=${id}`),
          axios.get(`${API}/folders`),
        ]);
        setItems(itemsRes.data);
        const match = foldersRes.data.find((f) => f._id === id);
        if (match?.name) setFolderName(match.name);
      } catch (err) {
        console.error("Fetch projects error:", err);
      }
    };
    fetchFolderAndItems();
  }, [id]);

  return (
    <main className="portfolio-section">
      <button
        type="button"
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        ← Back to folders
      </button>

      {folderName && (
        <h1 className="gallery-title" style={{ marginBottom: "28px" }}>
          {folderName}
        </h1>
      )}

      <div className="project-grid">
        {items.map((item) => (
          <div
            key={item._id}
            className="project-card"
            onClick={() => setSelectedItem(item)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelectedItem(item);
              }
            }}
          >
            <img
              src={optimizeImageUrl(item.image, 700)}
              alt={item.title || "Portfolio item"}
              loading="lazy"
              decoding="async"
            />
            <h4>{item.title}</h4>
          </div>
        ))}
      </div>

      {selectedItem && (
        <PortfolioModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </main>
  );
}
