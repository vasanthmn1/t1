import React from "react";

import styles from "./ContactPage.module.css"; // CSS Module

const ContactPage = () => {
    return (
        <div className={styles.pageWrapper}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.overlay}></div>

                <div className={`shadow-lg rounded-4 p-4 ${styles.contentBox}`}>
                    <h1 className="mb-3 text-center">Contact Us</h1>

                    <p className="mb-2">
                        <strong>Email:</strong> example@gmail.com
                    </p>
                    <p className="mb-2">
                        <strong>Phone:</strong> +91 98765 43210
                    </p>
                    <p className="mb-0">
                        <strong>Address:</strong> 123, Main Street, Chennai, India
                    </p>
                </div>
            </section>

            {/* Extra Content */}
            <section className={styles.moreContent}>
                <div className="container py-5">
                    <h2 className="mb-3">More Content</h2>
                    <p>Scroll down… The background image stays fixed.</p>
                </div>
            </section>
        </div>
    );
};

export default ContactPage;
