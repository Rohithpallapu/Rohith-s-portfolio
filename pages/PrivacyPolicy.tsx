import React from 'react';
import { motion } from 'framer-motion';

const PrivacyPolicy: React.FC = () => {
    return (
        <div className="pt-32 pb-20 px-6 md:px-12 max-w-[1440px] mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl mx-auto space-y-8"
            >
                <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-8">Privacy Policy</h1>

                <div className="space-y-6 text-gray-600 leading-relaxed">
                    <p>Last updated: {new Date().toLocaleDateString()}</p>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-black">1. Introduction</h2>
                        <p>
                            Welcome to my portfolio. This Privacy Policy explains how I collect, use, disclosure, and safeguard your information when you visit my website.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-black">2. Information Collection</h2>
                        <p>
                            I may collect information about you in a variety of ways. The information I may collect on the Site includes:
                        </p>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>Personal Data: Name, email address, and other information you voluntarily provide.</li>
                            <li>Derivative Data: Information our servers automatically collect when you access the Site.</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-black">3. Contact</h2>
                        <p>
                            If you have questions or comments about this Privacy Policy, please contact me through the contact page.
                        </p>
                    </section>
                </div>
            </motion.div>
        </div>
    );
};

export default PrivacyPolicy;
