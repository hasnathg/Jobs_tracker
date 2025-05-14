import { useState } from "react";
import { useLoaderData, useParams } from "react-router";

function CompanyDetails() {
  const companies = useLoaderData();
  const { id } = useParams();
  const company = companies.find((c) => c.id === id);
  const [selectedJob, setSelectedJob] = useState(null);

  if (!company) return <p>Company not found.</p>;

  return (
    <div className="p-8">
      {/* Container to center content */}
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <h2 className="text-3xl font-bold">{company.name}</h2>
          <p>{company.industry} • {company.location}</p>
          <a href={company.website} target="_blank" className="text-blue-500 underline">Visit Website</a>
        </div>

        <h3 className="text-2xl mb-4">Available Jobs</h3>
        {company.jobs.length === 0 ? (
          <p>No jobs available.</p>
        ) : (
          <div className="space-y-4">
            {company.jobs.map((job) => (
              <div key={job.id} className="card shadow p-4">
                <h4 className="text-xl font-semibold">{job.title}</h4>
                <p>{job.jobType} • {job.salary}</p>
                <button onClick={() => setSelectedJob(job)} className="btn btn-sm btn-outline mt-2">
                  View Details
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Modal for job details */}
        {selectedJob && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded shadow-lg w-full max-w-lg relative">
              <button className="absolute top-2 right-2" onClick={() => setSelectedJob(null)}>✕</button>
              <h3 className="text-2xl font-bold mb-2">{selectedJob.title}</h3>
              <img src={selectedJob.bannerImage} alt="" className="mb-4 w-full rounded" />
              <p className="mb-2">{selectedJob.description}</p>
              <ul className="list-disc pl-5 mb-4">
                {selectedJob.requirements.map((req, i) => (
                  <li key={i}>{req}</li>
                ))}
              </ul>
              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Apply Now
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CompanyDetails;
