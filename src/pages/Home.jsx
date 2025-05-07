import React from 'react';
import Hero from '../components/Hero/Hero';
import { Link } from 'react-router';
import CompanyList from './CompanyList';

const Home = () => {
    return (
    
    <div>
        <div>
            <Hero/>
        </div>
         <main className="flex-1 flex flex-col md:flex-row">
                        
                        <section className="hidden md:block md:w-1/6 bg-slate-50 p-4">
                            left
                        </section>
        
                       
                        <section className="w-full md:flex-1 bg-teal-50 p-4">
                            <CompanyList></CompanyList>
                        </section>
        
                        <section className="hidden md:block md:w-1/6 bg-slate-50 p-4">
                            right
                        </section>
                    </main>
    </div>
    );
};

export default Home;