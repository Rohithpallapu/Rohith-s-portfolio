import React from 'react';
import { motion } from 'framer-motion';

const TermsConditions: React.FC = () => {
    return (
        <div className="pt-32 pb-20 px-6 md:px-12 max-w-[1440px] mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl mx-auto space-y-8"
            >
                <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-8">Terms & Conditions</h1>

                <div className="space-y-6 text-gray-600 leading-relaxed">
                    <p>Last updated: {new Date().toLocaleDateString()}</p>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-black">1. Agreement to Terms</h2>
                        <p>
                            These Terms and Conditions constitute a legally binding agreement made between you, whether personally or on behalf of an entity (“you”) and myself (“we,” “us” or “our”), concerning your access to and use of the website.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-black">2. Intellectual Property Rights</h2>
                        <p>
                            Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the “Content”) and the trademarks, service marks, and logos contained therein (the “Marks”) are owned or controlled by us or licensed to us.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-black">3. User Representations</h2>
                        <p>
                            By using the Site, you represent and warrant that: (1) you have the legal capacity and you agree to comply with these Terms of Use; (2) you are not a minor in the jurisdiction in which you reside; (3) you will not access the Site through automated or non-human means, whether through a bot, script or otherwise.
                        </p>
                    </section>
                </div>
            </motion.div>
        </div>
    );
};

export default TermsConditions;
