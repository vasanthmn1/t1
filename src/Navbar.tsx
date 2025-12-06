import React, { useState } from "react";

type MenuItem = {
    label: string;
    dropdown?: string[];
};

const menuItems: Array<MenuItem> = [
    {
        label: "Home", dropdown: []
    },
    { label: "About", dropdown: ["Team", "Company", "Mission", "Vision", "Careers"] },
    { label: "Services", dropdown: ["Web Design", "Marketing", "SEO", "Consulting", "Strategy"] },
    { label: "Products", dropdown: ["Product A", "Product B", "Product C", "Product D", "Product E"] },
    { label: "Contact", dropdown: ["Email Us", "Call Us", "Support", "Locations", "FAQ"] },
];

const Navbar: React.FC = () => {
    const [openMenu, setOpenMenu] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<number | null>(null);

    return (
        <div>
            <nav className="navbar">
                <div className="navbar-inner">
                    <div className="logo">MySite</div>

                    <button
                        className={`hamburger ${openMenu ? "active" : ""}`}
                        onClick={() => setOpenMenu(!openMenu)}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                    <ul className={`menu ${openMenu ? "open" : ""}`}>
                        {menuItems.map((item, index) => {
                            const hasDropdown = item.dropdown && item.dropdown.length > 0;

                            return (
                                <li
                                    key={item.label}
                                    className={`menu-item ${hasDropdown && openDropdown === index ? "open" : ""
                                        }`}
                                >
                                    <button
                                        className="menu-link"
                                        onClick={() =>
                                            hasDropdown
                                                ? setOpenDropdown(openDropdown === index ? null : index)
                                                : undefined
                                        }
                                    >
                                        {item.label}
                                    </button>

                                    {hasDropdown && (
                                        <ul className="dropdown">
                                            {item.dropdown!.map((sub) => (
                                                <li key={sub}>
                                                    <a href="#">{sub}</a>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </nav>
            {/*  */}
            <div className="image-glass-wrapper" >
                <a href="">
                    <img src="https://gtecirinjalakuda.com/public/web_themeone/assets/img/course-3.webp" className="img-fluid" alt="..." />
                </a>
            </div>
            {/* 00 */}

            <div className="section-title">
                <div className="section-title-top">
                    <span className="section-label">WHY US?</span>
                    <span className="section-line"></span>
                </div>

                <h2 className="section-heading">MISSION &amp; VISION</h2>
            </div>

        </div>
    );
};

export default Navbar;
