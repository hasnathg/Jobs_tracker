import React from 'react';
import { Link, useLoaderData } from 'react-router';

const CompanyList = () => {
    const companies = useLoaderData();
    return (
        <div className="p-8">
      <h2 className="text-3xl font-bold mb-6">Companies</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {companies.map((company) => (
          <Link
            to={`/company/${company.id}`}
            key={company.id}
            className="card shadow-xl p-4 text-center hover:scale-105 transition"
          >
            <img src={company.logo} alt={company.name} className="w-20 mx-auto mb-2" />
            <h3 className="text-lg font-semibold">{company.name}</h3>
          </Link>
        ))}
      </div>
    </div>
    );
};

export default CompanyList;