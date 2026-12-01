import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../styles/portfolioGallery.css";
import API from "../config/api";
import { optimizeImageUrl } from "../utils/cloudinaryOpt";

export default function PortfolioGallery() {
  const [folders, setFolders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    loadGallery();
  }, []);

  const loadGallery = async () => {
    setLoading(true);
    try {
      const folderRes = await axios.get(`${API}/folders`);
      const finalData = folderRes.data.map((folder) => ({
        ...folder,
        count: folder.projectCount ?? 0,
      }));

      setFolders(finalData);
      setError(false);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="portfolio-gallery-wrapper">
      <p className="gallery-small">RECENT WORK</p>

      <h2 className="gallery-title">
        Portfolio <span>Gallery</span>
      </h2>

      <div className="gallery-grid">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div className="gallery-card gallery-skeleton" key={i}>
              <div className="skeleton-img" />
              <div className="skeleton-line skeleton-title" />
              <div className="skeleton-line skeleton-sub" />
            </div>
          ))
        ) : error ? (
          <p className="gallery-error">
            Unable to load portfolio. Please try again later.
          </p>
        ) : (
          folders.map((folder) => (
            <Link
              className="gallery-card"
              key={folder._id}
              to={`/portfolio/${folder._id}`}
            >
              <div className="gallery-img-wrap">
                <img
                  src={optimizeImageUrl(folder.coverImage || folder.image, 600)}
                  alt={folder.name}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <h3>{folder.name}</h3>
              <p>{folder.count} {folder.count === 1 ? "Project" : "Projects"}</p>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
