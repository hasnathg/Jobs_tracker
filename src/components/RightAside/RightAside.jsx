import React from 'react';

const skillsResources = [
  {
    id: 1,
    name: 'freeCodeCamp',
    image: 'https://www.freecodecamp.org/news/content/images/2021/09/fcc_primary_large.png',
    url: 'https://www.freecodecamp.org/',
  },
  {
    id: 2,
    name: 'Coursera',
    image: 'https://d3njjcbhbojbot.cloudfront.net/web/images/favicons/apple-touch-icon.png',
    url: 'https://www.coursera.org/',
  },
  {
    id: 3,
    name: 'edX',
    image: 'https://www.edx.org/images/logos/edx-logo-elm.svg',
    url: 'https://www.edx.org/',
  },
];

const RightAside = () => {
  return (
    <div className="flex flex-col gap-4 h-full">
      <div>
        <h2 className="text-xl font-bold mb-2">Enhance Your Skills</h2>
        {skillsResources.map(resource => (
          <a
            key={resource.id}
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="card bg-base-100 shadow-sm hover:shadow-md transition"
          >
            <figure className="h-32 overflow-hidden">
              <img src={resource.image} alt={resource.name} className="object-contain w-full h-full" />
            </figure>
            <div className="card-body py-2 px-4">
              <h3 className="card-title text-sm">{resource.name}</h3>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default RightAside;
