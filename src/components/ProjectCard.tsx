import React from 'react';
import { motion } from 'framer-motion';

type Props = {
    title: string;
    role: string;
    description?: string;
    href: string;
    image: string;
    alt: string;
    reverse?: boolean;
};

export const ProjectCard: React.FC<Props> = ({ title, role, description, href, image, alt, reverse }) => {
    return (
        <motion.div
            initial={{ x: reverse ? 50 : -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1, transition: { duration: 1, delay: 0.2 } }}
            viewport={{ once: true, amount: 0.2 }}
            className={`w-full overflow-hidden flex flex-col md:flex-row gap-8 md:gap-16 items-center ${
                reverse ? 'md:flex-row-reverse' : ''
            }`}
        >
            {/* Project Image */}
            <div className="w-full md:w-1/2 overflow-hidden rounded-3xl border border-white/10">
                <a href={href} target="_blank" rel="noreferrer" className="block w-full h-full">
                    <motion.img
                        alt={alt}
                        src={image}
                        loading="lazy"
                        className="w-full h-auto object-cover"
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: 'tween', stiffness: 200 }}
                    />
                </a>
            </div>

            {/* Project Details */}
            <div className="w-full md:w-1/2 flex flex-col items-start gap-4 text-white">
                <div>
                    <span className="text-sm tracking-wide text-white/75">{role}</span>
                    <h3 className="text-white font-anton text-4xl md:text-5xl mt-2 leading-tight">{title}</h3>
                </div>
                {description && (
                    <p className="max-w-prose text-base leading-relaxed text-white/80">{description}</p>
                )}

                <a
                    href={href}
                    aria-label={`View ${title}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-xl bg-white/10 text-white font-anton backdrop-blur
                               h-11 px-5 shadow hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/40 mt-4"
                >
                    VIEW PROJECT
                </a>
            </div>
        </motion.div>
    );
};