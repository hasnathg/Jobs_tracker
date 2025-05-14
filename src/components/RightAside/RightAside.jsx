import { MotionConfig } from 'framer-motion';
import React from 'react';
import { motion } from 'framer-motion';

const skillResources = [
  {
    id: 1,
    title: 'freeCodeCamp',
    image: 'https://design-style-guide.freecodecamp.org/downloads/fcc_primary_large.jpg',
    link: 'https://www.freecodecamp.org/',
  },
  {
    id: 2,
    title: 'Frontend Masters',
    image: 'https://static.frontendmasters.com/assets/fm-twitter-card.png',
    link: 'https://frontendmasters.com/',
  },
  {
    id: 3,
    title: 'MDN Web Docs',
    image: 'https://developer.mozilla.org/mdn-social-share.0ca9dbda.png',
    link: 'https://developer.mozilla.org/',
  },
];

const RightAside = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white p-4 rounded shadow"
    >
      <h2 className="text-xl font-bold mb-4 text-center">Enhance Your Skills</h2>
      <div className="space-y-4">
        {skillResources.map(resource => (
          <motion.a
            key={resource.id}
            href={resource.link}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            className="block bg-slate-100 rounded-lg overflow-hidden shadow hover:shadow-md transition-shadow duration-300"
          >
            <img
              src={resource.image}
              alt={resource.title}
              className="w-full h-32 object-cover"
            />
            <div className="p-3 text-center font-semibold text-teal-700">
              {resource.title}
            </div>
          </motion.a>
        ))}
      </div>
    </motion.div>
  );
};

export default RightAside;
