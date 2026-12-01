export function optimizeImageUrl(url, width = 600) {
  if (!url || typeof url !== "string") return url;
  if (!url.includes("res.cloudinary.com") || !url.includes("/image/upload/")) {
    return url;
  }

  const marker = "/image/upload/";
  const idx = url.indexOf(marker);
  const after = url.slice(idx + marker.length);

  // Skip if URL already contains transformation parameters before version/publicId
  const firstSeg = after.split("/")[0] || "";
  if (firstSeg.includes(",") || /^(f_|q_|w_|h_|c_)/.test(firstSeg)) {
    return url;
  }

  return `${url.slice(0, idx + marker.length)}f_auto,q_auto,w_${width}/${after}`;
}
