import "../styles/admin.css";

export default function AdminDashboard() {
  return (
    <div className="admin-content">
      <h1 className="admin-page-title">Admin Dashboard</h1>
      <p className="admin-page-sub">Welcome! Manage your portfolio, bookings, clients, projects, and invoices here.</p>

      {/* Add Portfolio Instructions */}
      <div className="admin-instruction-card">
        <h3 className="admin-instruction-title">1. Add Portfolio Page</h3>
        <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: "20px" }}>
          The Add Portfolio page is used for adding videos or images to your project collections.
        </p>

        <div className="admin-instruction-step">
          <h4>Step 1: Enter Project Title</h4>
          <div className="admin-instruction-images">
            <img src="/admin-guide/step-title.webp" alt="Enter Project Title" loading="lazy" decoding="async" />
          </div>
        </div>

        <div className="admin-instruction-step">
          <h4>Step 2: Select or Create a Folder</h4>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "14px", marginBottom: "12px" }}>
            If the folder already exists, select it from the dropdown. If it doesn&apos;t exist, click on <strong>Create New Folder</strong>.
            Choose a Name, choose the Folder Type (Image or Video), and choose a Thumbnail for the folder.<br /><br />
            <em>Note: Please ensure the thumbnail image size&apos;s width &amp; height match standard proportions.</em>
          </p>
          <div className="admin-instruction-images">
            <img src="/admin-guide/select-folder.webp" alt="Select Folder" loading="lazy" decoding="async" />
            <img src="/admin-guide/create-folder-mode.webp" alt="Create New Folder Mode" loading="lazy" decoding="async" />
            <img src="/admin-guide/folder-name.webp" alt="Choose Folder Name" loading="lazy" decoding="async" />
            <img src="/admin-guide/folder-type.webp" alt="Choose Folder Type" loading="lazy" decoding="async" />
            <img src="/admin-guide/folder-thumb.webp" alt="Choose Folder Thumbnail" loading="lazy" decoding="async" />
            <img src="/admin-guide/click-create-folder.webp" alt="Click Create Folder" loading="lazy" decoding="async" />
          </div>
        </div>

        <div className="admin-instruction-step">
          <h4>Step 3: Upload the Portfolio Item</h4>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "14px", marginBottom: "12px" }}>
            If a video folder is chosen, add the Google Drive Link and upload a thumbnail image for the video.
            Then click <strong>Upload Portfolio</strong>.
          </p>
          <div className="admin-instruction-images">
            <img src="/admin-guide/upload-video.webp" alt="Upload Video Item" loading="lazy" decoding="async" />
          </div>
        </div>
      </div>

      {/* Manage Portfolio Instructions */}
      <div className="admin-instruction-card">
        <h3 className="admin-instruction-title">2. Manage Portfolio Page</h3>

        <div className="admin-instruction-step">
          <h4>View and Manage Folders</h4>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "14px", marginBottom: "12px" }}>
            You&apos;ll find all the folders you have created displayed here. You can delete the whole folder at once.
          </p>
          <div className="admin-instruction-images">
            <img src="/admin-guide/all-folders.webp" alt="All Folders" loading="lazy" decoding="async" />
            <img src="/admin-guide/folder-options.webp" alt="Folder Options" loading="lazy" decoding="async" />
            <img src="/admin-guide/delete-folder.webp" alt="Delete Folder Action" loading="lazy" decoding="async" />
          </div>
        </div>

        <div className="admin-instruction-step">
          <h4>Manage Individual Items</h4>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "14px", marginBottom: "12px" }}>
            You can also enter a folder and delete only one specific image or video at a time if needed.
          </p>
          <div className="admin-instruction-images">
            <img src="/admin-guide/delete-item.webp" alt="Delete Individual Item" loading="lazy" decoding="async" />
          </div>
        </div>
      </div>

      {/* Bookings Instructions */}
      <div className="admin-instruction-card">
        <h3 className="admin-instruction-title">3. Bookings Page</h3>

        <div className="admin-instruction-step">
          <h4>Viewing Enquiries</h4>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "14px", marginBottom: "12px" }}>
            You&apos;ll find the list of everyone who has submitted an enquiry through the website.
          </p>
          <div className="admin-instruction-images">
            <img src="/admin-guide/enquiries-list.webp" alt="Enquiries List" loading="lazy" decoding="async" />
          </div>
        </div>

        <div className="admin-instruction-step">
          <h4>Updating Status</h4>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "14px", marginBottom: "12px" }}>
            When a submission is new, it shows as <strong>New</strong>. Once you have contacted them, simply click the status button to turn it to <strong>Contacted</strong>.
            When the deal is closed successfully, click <strong>Contacted</strong> again to turn it into <strong>Closed</strong>.
          </p>
          <div className="admin-instruction-images">
            <img src="/admin-guide/status-new.webp" alt="Status New" loading="lazy" decoding="async" />
            <img src="/admin-guide/status-contacted.webp" alt="Status Contacted" loading="lazy" decoding="async" />
            <img src="/admin-guide/status-closed.webp" alt="Status Closed" loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}
