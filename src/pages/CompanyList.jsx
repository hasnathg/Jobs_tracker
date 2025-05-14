import React from 'react';
import { Link, useLoaderData } from 'react-router';

const CompanyList = () => {
    const companies = useLoaderData();
    return (
        <div className="p-6">
      <h2 className="text-3xl font-bold mb-16 text-center">Explore the Companies</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 pt-12">
        {companies.map((company) => (
          <Link
            to={`/company/${company.id}`}
            key={company.id}
            className="card shadow-xl p-4 text-center hover:scale-105 transition min-h-[220px] flex flex-col justify-center"
          >
            <img src={company.logo} alt={company.name} className="w-20 mx-auto mb-4" />
            <h3 className="text-lg font-semibold">{company.name}</h3>
          </Link>
        ))}
      </div>
    </div>
    );
};

export default CompanyList;