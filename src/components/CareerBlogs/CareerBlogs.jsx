import React, { useEffect, useState } from 'react';

const CareerBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [error, setError] = useState(null); 

  useEffect(() => {
    fetch('/careerBlogs.json')
      .then(res => {
        if (!res.ok) {
          throw new Error('Failed to load blog data');
        }
        return res.json();
      })
      .then(data => setBlogs(data))
      .catch(err => {
        setError('There was a problem loading the blogs. Please try again later.');
      });
  }, []);

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Career Blogs</h2>

      
      {error ? (
        <div className="text-red-500 font-semibold">{error}</div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {blogs.map(blog => (
            <div key={blog.id} className="card bg-base-100 shadow">
              <figure>
                <img src={blog.image} alt={blog.title} className="w-full h-40 object-cover" />
              </figure>
              <div className="card-body">
                <h3 className="card-title">{blog.title}</h3>
                <p>{blog.details.slice(0, 100)}...</p>
                <div className="card-actions justify-end">
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() => setSelectedBlog(blog)}
                  >
                    Read More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {selectedBlog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white max-w-2xl w-full p-6 rounded-lg overflow-y-auto max-h-[90vh] shadow-lg">
            <h2 className="text-xl font-bold mb-4">{selectedBlog.title}</h2>
            <img
              src={selectedBlog.image}
              alt={selectedBlog.title}
              className="mb-4 w-full h-52 object-cover rounded"
            />
            <p className="text-sm whitespace-pre-wrap">{selectedBlog.details}</p>
            <div className="mt-6 text-right">
              <button
                className="btn btn-sm btn-error"
                onClick={() => setSelectedBlog(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CareerBlogs;
