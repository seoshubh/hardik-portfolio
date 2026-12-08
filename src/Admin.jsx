
import { useEffect, useState } from 'react'
import "./Admin.css";

const menuItems = [
  "Dashboard",
  "Hero / Banner",
  "About Hardik",
  "Area of Expertise",
  "Business Ventures",
  "Professional Journey",
  "Education",
  "Contact",
  "Header & Footer",
  "Website Settings",
];

const initialData = {
  "Hero / Banner": {
    name: "Hardik Vyas",
    heading: "Building Businesses. Creating Impact.",
    subtitle: "Entrepreneur | Business Professional",
    description: "Welcome to the official portfolio of Hardik Vyas.",
    buttonText: "Explore My Journey",
    buttonLink: "#about",
    bannerImage: "",
  },

  "About Hardik": {
    heading: "About Hardik",
    introduction: "",
    biography: "",
    aboutImage: "",
    additionalImage: "",
  },

  "Area of Expertise": {
    items: [
      { title: "IT Services", description: "", image: "" },
      { title: "Cybersecurity", description: "", image: "" },
    ],
  },

  "Business Ventures": {
    items: [
      { name: "VTechEdge", description: "", website: "", logo: "", image: "" },
      { name: "VTech Secure", description: "", website: "", logo: "", image: "" },
    ],
  },

  "Professional Journey": {
    items: [
      { role: "", organization: "", period: "", description: "" },
    ],
  },

  Education: {
    items: [
      { qualification: "", institution: "", period: "", description: "" },
    ],
  },

  Contact: {
    heading: "Get in Touch",
    message: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "https://www.linkedin.com/in/hardikkumar-vyas/",
    instagram: "",
    facebook: "",
    otherLink: "",
  },

  "Header & Footer": {
    headerLogo: "",
    headerText: "Hardik Vyas",
    navigationLinks: "Home, About, Expertise, Ventures, Contact",
    footerLogo: "",
    footerText: "© Hardik Vyas. All rights reserved.",
    socialLinks: "LinkedIn",
  },

  "Website Settings": {
    websiteTitle: "Hardik Vyas | Official Portfolio",
    favicon: "",
    metaDescription: "",
    metaKeywords: "",
    socialImage: "",
  },
};

const descriptions = {
  "Hero / Banner": "Edit the homepage banner text and its assigned image.",
  "About Hardik": "Edit the About section information and images.",
  "Area of Expertise": "Manage expertise items and their assigned images.",
  "Business Ventures": "Manage business names, descriptions, logos and images.",
  "Professional Journey": "Manage professional experience entries.",
  Education: "Manage education and qualification entries.",
  Contact: "Manage contact information and social media links.",
  "Header & Footer": "Manage existing header and footer text, logos and links.",
  "Website Settings": "Manage website title, favicon and SEO information.",
};

const repeatableSections = [
  "Area of Expertise",
  "Business Ventures",
  "Professional Journey",
  "Education",
];

const repeatableFields = {
  "Area of Expertise": [
    ["title", "Expertise title", "text"],
    ["description", "Description", "textarea"],
    ["image", "Assigned image or icon", "image"],
  ],
  "Business Ventures": [
    ["name", "Business name", "text"],
    ["description", "Description", "textarea"],
    ["website", "Website link", "text"],
    ["logo", "Business logo", "image"],
    ["image", "Business image", "image"],
  ],
  "Professional Journey": [
    ["role", "Role or position", "text"],
    ["organization", "Organization", "text"],
    ["period", "Period", "text"],
    ["description", "Description", "textarea"],
  ],
  Education: [
    ["qualification", "Qualification", "text"],
    ["institution", "Institution", "text"],
    ["period", "Period", "text"],
    ["description", "Additional details", "textarea"],
  ],
};

const standardFields = {
  "Hero / Banner": [
    ["name", "Display name", "text"],
    ["heading", "Main heading", "text"],
    ["subtitle", "Subtitle", "text"],
    ["description", "Description", "textarea"],
    ["buttonText", "Button text", "text"],
    ["buttonLink", "Button link", "text"],
    ["bannerImage", "Banner image", "image"],
  ],
  "About Hardik": [
    ["heading", "Section heading", "text"],
    ["introduction", "Short introduction", "textarea"],
    ["biography", "Full biography", "textarea"],
    ["aboutImage", "About image", "image"],
    ["additionalImage", "Additional About image", "image"],
  ],
  Contact: [
    ["heading", "Contact heading", "text"],
    ["message", "Contact message", "textarea"],
    ["email", "Email address", "text"],
    ["phone", "Phone number", "text"],
    ["location", "Location", "text"],
    ["linkedin", "LinkedIn URL", "text"],
    ["instagram", "Instagram URL", "text"],
    ["facebook", "Facebook URL", "text"],
    ["otherLink", "Other social link", "text"],
  ],
  "Header & Footer": [
    ["headerLogo", "Header logo", "image"],
    ["headerText", "Header text", "text"],
    ["navigationLinks", "Navigation links", "textarea"],
    ["footerLogo", "Footer logo", "image"],
    ["footerText", "Footer text", "text"],
    ["socialLinks", "Social links", "textarea"],
  ],
  "Website Settings": [
    ["websiteTitle", "Website title", "text"],
    ["favicon", "Favicon image", "image"],
    ["metaDescription", "SEO description", "textarea"],
    ["metaKeywords", "SEO keywords", "textarea"],
    ["socialImage", "Social sharing image", "image"],
  ],
};

function Admin() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [data, setData] = useState(initialData);
const [isAuthenticated, setIsAuthenticated] = useState(false)
const [loginEmail, setLoginEmail] = useState('')
const [loginPassword, setLoginPassword] = useState('')
const [loginError, setLoginError] = useState('')
useEffect(() => {
  fetch("https://hardik-portfolio-d1ma.onrender.com/api/portfolio")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Could not load portfolio content.");
      }
      return response.json();
    })
    .then((result) => {
      if (result.success && Object.keys(result.data).length > 0) {
        setData({
          ...initialData,
          ...result.data,
        });
      }
    })
    .catch((error) => {
      console.error("Admin portfolio loading error:", error);
    });
}, []);

const handleLogin = async (event) => {
  event.preventDefault();
  setLoginError("");

  try {
    const response = await fetch(
      "https://hardik-portfolio-d1ma.onrender.com/api/admin/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          email: loginEmail,
          password: loginPassword,
        }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      setLoginError(result.message || "Login failed.");
      return;
    }

    setIsAuthenticated(true);
    setLoginPassword("");
    setLoginError("");
  } catch (error) {
    setLoginError("Unable to connect to the server.");
  }
};
const handlePublish = async () => {
  setNotice("Publishing your changes...");

  try {
    const response = await fetch(
      "https://hardik-portfolio-d1ma.onrender.com/api/admin/publish",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ data }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Publishing failed.");
    }

    setNotice("Portfolio published successfully!");
  } catch (error) {
    setNotice(error.message || "Unable to publish changes.");
  }
};

useEffect(() => {
  fetch("https://hardik-portfolio-d1ma.onrender.com/api/admin/session", {
    credentials: "include",
  })
    .then((response) => {
      if (response.ok) {
        setIsAuthenticated(true);
      }
    })
    .catch((error) => {
      console.error("Admin session check failed:", error);
    });
}, []);


  const [notice, setNotice] = useState("");

  function updateField(section, field, value) {
    setData((previous) => ({
      ...previous,
      [section]: {
        ...previous[section],
        [field]: value,
      },
    }));

    setNotice("You have unsaved changes.");
  }

  function updateItem(section, index, field, value) {
    setData((previous) => {
      const updatedItems = [...previous[section].items];

      updatedItems[index] = {
        ...updatedItems[index],
        [field]: value,
      };

      return {
        ...previous,
        [section]: {
          ...previous[section],
          items: updatedItems,
        },
      };
    });

    setNotice("You have unsaved changes.");
  }

  function addItem(section) {
    const emptyItem = {};

    repeatableFields[section].forEach(([field]) => {
      emptyItem[field] = "";
    });

    setData((previous) => ({
      ...previous,
      [section]: {
        ...previous[section],
        items: [...previous[section].items, emptyItem],
      },
    }));

    setNotice("You have unsaved changes.");
  }

  function deleteItem(section, index) {
    const confirmed = window.confirm("Are you sure you want to delete this entry?");

    if (!confirmed) return;

    setData((previous) => ({
      ...previous,
      [section]: {
        ...previous[section],
        items: previous[section].items.filter(
          (_, itemIndex) => itemIndex !== index
        ),
      },
    }));

    setNotice("You have unsaved changes.");
  }

  function moveItem(section, index, direction) {
    setData((previous) => {
      const items = [...previous[section].items];
      const newIndex = index + direction;

      if (newIndex < 0 || newIndex >= items.length) {
        return previous;
      }

      const temporary = items[index];
      items[index] = items[newIndex];
      items[newIndex] = temporary;

      return {
        ...previous,
        [section]: {
          ...previous[section],
          items,
        },
      };
    });

    setNotice("You have unsaved changes.");
  }

  async function handleImageUpload(section, field, file, itemIndex = null) {
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    setNotice("Uploading image...");

    try {
      const response = await fetch(
        "https://hardik-portfolio-d1ma.onrender.com/api/admin/upload",
        {
          method: "POST",
          credentials: "include",
          body: formData,
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Image upload failed.");
      }

      if (itemIndex === null) {
        updateField(section, field, result.imageUrl);
      } else {
        updateItem(section, itemIndex, field, result.imageUrl);
      }

      setNotice("Image uploaded successfully. Remember to publish your changes.");
    } catch (error) {
      setNotice(error.message || "Unable to upload image.");
    }
  }

  function renderField(section, field, label, type) {
    const value = data[section][field] || "";

    if (type === "image") {
      return (
        <div className="admin-form-group" key={field}>
          <label>{label}</label>

          <input
            type="file"
            accept="image/*"
            onChange={(event) =>
              handleImageUpload(
                section,
                field,
                event.target.files[0]
              )
            }
          />

          {value && (
            <img
              className="admin-image-preview"
              src={value}
              alt={label}
            />
          )}
        </div>
      );
    }

    return (
      <div className="admin-form-group" key={field}>
        <label>{label}</label>

        {type === "textarea" ? (
          <textarea
            rows="5"
            value={value}
            onChange={(event) =>
              updateField(section, field, event.target.value)
            }
            placeholder={`Enter ${label.toLowerCase()}`}
          />
        ) : (
          <input
            type="text"
            value={value}
            onChange={(event) =>
              updateField(section, field, event.target.value)
            }
            placeholder={`Enter ${label.toLowerCase()}`}
          />
        )}
      </div>
    );
  }

  function renderStandardSection() {
    return (
      <div className="admin-edit-card">
        <div className="admin-card-heading">
          <h2>{activePage} Management</h2>
          <p>{descriptions[activePage]}</p>
        </div>

        <div className="admin-form-grid">
          {standardFields[activePage].map(
            ([field, label, type]) =>
              renderField(activePage, field, label, type)
          )}
        </div>

        <p className="admin-form-note">
          These changes are temporary. Permanent saving will be added
          when the backend and database are connected.
        </p>
      </div>
    );
  }

  function renderRepeatableSection() {
    const items = data[activePage].items;
    const fields = repeatableFields[activePage];

    return (
      <div className="admin-repeatable-wrap">
        <div className="admin-repeatable-toolbar">
          <div>
            <h2>{activePage}</h2>
            <p>{descriptions[activePage]}</p>
          </div>

          <button
            className="admin-primary-button"
            onClick={() => addItem(activePage)}
          >
            + Add Entry
          </button>
        </div>

        {items.length === 0 && (
          <div className="admin-empty-state">
            No entries yet. Click Add Entry to create one.
          </div>
        )}

        {items.map((item, index) => (
          <div className="admin-entry-card" key={index}>
            <div className="admin-entry-top">
              <h3>Entry {index + 1}</h3>

              <div className="admin-entry-actions">
                <button
                  onClick={() => moveItem(activePage, index, -1)}
                  disabled={index === 0}
                  type="button"
                >
                  ↑
                </button>

                <button
                  onClick={() => moveItem(activePage, index, 1)}
                  disabled={index === items.length - 1}
                  type="button"
                >
                  ↓
                </button>

                <button
                  className="admin-delete-button"
                  onClick={() => deleteItem(activePage, index)}
                  type="button"
                >
                  Delete
                </button>
              </div>
            </div>

            <div className="admin-form-grid">
              {fields.map(([field, label, type]) => (
                <div className="admin-form-group" key={field}>
                  <label>{label}</label>

                  {type === "image" ? (
                    <>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(event) =>
                          handleImageUpload(
                            activePage,
                            field,
                            event.target.files[0],
                            index
                          )
                        }
                      />

                      {item[field] && (
                        <img
                          className="admin-image-preview"
                          src={item[field]}
                          alt={label}
                        />
                      )}
                    </>
                  ) : type === "textarea" ? (
                    <textarea
                      rows="4"
                      value={item[field] || ""}
                      onChange={(event) =>
                        updateItem(
                          activePage,
                          index,
                          field,
                          event.target.value
                        )
                      }
                    />
                  ) : (
                    <input
                      type="text"
                      value={item[field] || ""}
                      onChange={(event) =>
                        updateItem(
                          activePage,
                          index,
                          field,
                          event.target.value
                        )
                      }
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        <p className="admin-form-note">
          Changes are temporary until permanent database saving is connected.
        </p>
      </div>
    );
  }

  function renderDashboard() {
    return (
      <>
        <div className="admin-welcome">
          <div>
            <span>WELCOME BACK</span>
            <h2>Manage Your Portfolio</h2>
            <p>
              Manage website content and assigned images without
              changing the website design.
            </p>
          </div>

          <div className="welcome-symbol">HV</div>
        </div>

        <div className="admin-stats">
          <div className="admin-stat-card">
            <span>Content Sections</span>
            <h2>09</h2>
            <p>Sections available to manage</p>
          </div>

          <div className="admin-stat-card">
            <span>Website Design</span>
            <h2>Protected</h2>
            <p>Layout, colors and fonts are locked</p>
          </div>

          <div className="admin-stat-card">
            <span>Changes</span>
            <h2>Preview</h2>
            <p>Not published yet</p>
          </div>
        </div>

        <div className="admin-section-heading">
          <h2>Website Content</h2>
          <p>Select a section to manage its information.</p>
        </div>

        <div className="admin-content-grid">
          {menuItems.slice(1).map((item, index) => (
            <button
              className="admin-content-card"
              key={item}
              onClick={() => setActivePage(item)}
            >
              <span className="content-card-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3>{item}</h3>
              <p>{descriptions[item]}</p>
              <span className="content-card-link">
                Manage Section →
              </span>
            </button>
          ))}
        </div>
      </>
    );
  }

if (!isAuthenticated) {
  return (
    <div className="admin-login-page">
      <form className="admin-login-card" onSubmit={handleLogin}>
        <h1>Admin Login</h1>
        <p>Sign in to manage Hardik Vyas's portfolio.</p>

        <label htmlFor="admin-email">Email Address</label>
        <input
          id="admin-email"
          type="email"
          value={loginEmail}
          onChange={(event) => setLoginEmail(event.target.value)}
          placeholder="Enter your email"
          required
        />

        <label htmlFor="admin-password">Password</label>
        <input
          id="admin-password"
          type="password"
          value={loginPassword}
          onChange={(event) => setLoginPassword(event.target.value)}
          placeholder="Enter your password"
          required
        />

        {loginError && (
          <p className="admin-login-error">{loginError}</p>
        )}

        <button type="submit">Log In</button>
      </form>
    </div>
  );
}
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="admin-logo">HV</div>

          <div>
            <h2>HARDIK VYAS</h2>
            <p>ADMIN PANEL</p>
          </div>
        </div>

        <div className="admin-menu-label">MAIN MENU</div>

        <nav className="admin-menu">
          {menuItems.map((item) => (
            <button
              key={item}
              className={
                activePage === item
                  ? "admin-menu-item active"
                  : "admin-menu-item"
              }
              onClick={() => setActivePage(item)}
            >
              <span>{item === "Dashboard" ? "▦" : "◇"}</span>
              <span>{item}</span>
            </button>
          ))}
        </nav>

        <div className="admin-sidebar-bottom">
          <p>Hardik Vyas Portfolio</p>
          <span>Content Management System</span>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div>
            <p className="admin-breadcrumb">
              ADMIN / {activePage.toUpperCase()}
            </p>
            <h1>{activePage}</h1>
          </div>

          <div className="admin-user">
  <div className="admin-avatar">HV</div>
  <div>
    <strong>Administrator</strong>
    <span>Website Manager</span>
  </div>
</div>

<button
  className="admin-primary-button"
  onClick={handlePublish}
>
  Publish
</button>
</header>

        {notice && (
          <p className="admin-notice">{notice}</p>
        )}

        <section className="admin-content">
          {activePage === "Dashboard" && renderDashboard()}

          {repeatableSections.includes(activePage) &&
            renderRepeatableSection()}

          {activePage !== "Dashboard" &&
            !repeatableSections.includes(activePage) &&
            renderStandardSection()}
        </section>
      </main>
    </div>
  );
}

export default Admin;
