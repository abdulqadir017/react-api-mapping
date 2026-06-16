import React, { useState, useEffect } from 'react';

const UserList = () => {
    
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await fetch('https://dummyjson.com/users?limit=9');
                const data = await response.json();

                
                setUsers(data?.users || []);
            } catch (error) {
                console.error("Data fetch krne me masla aya:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    
    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[400px]">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
            </div>
        );
    }

    
    return (
        <section className="py-12 px-4 max-w-6xl mx-auto">
            <div className="mb-10 text-center">
                <h2 className="text-3xl font-bold text-white mb-2">Team Members (API Data Mapping)</h2>
                <p className="text-slate-400">Fetched dynamically from DummyJSON API using useState & useEffect</p>
            </div>

        
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {users.map((user) => (
                    <div
                        key={user?.id}
                        className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-6 hover:border-cyan-500/40 transition-all duration-300 flex flex-col items-center text-center group"
                    >
                        
                        <div className="w-24 h-24 bg-slate-900 rounded-full p-2 mb-4 ring-2 ring-slate-700 group-hover:ring-cyan-500 transition-all">
                            <img
                                src={user?.image}
                                alt={user?.firstName}
                                className="w-full h-full object-contain"
                            />
                        </div>

                        
                        <h3 className="text-xl font-bold text-white">
                            {user?.firstName} {user?.lastName}
                        </h3>

                        
                        <p className="text-sm text-cyan-400 font-medium mb-3">
                            {user?.company?.title || "Software Engineer"}
                        </p>

                        <div className="w-full h-[1px] bg-slate-700/50 my-3"></div>

                
                        <div className="w-full text-left space-y-2 text-sm text-slate-400">
                            <p>
                                <span className="text-slate-500 font-medium">Email:</span> {user?.email}
                            </p>
                            <p>
                                <span className="text-slate-500 font-medium">Company:</span> {user?.company?.name}
                            </p>
                            <p>
                                <span className="text-slate-500 font-medium">City:</span> {user?.address?.city}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default UserList;