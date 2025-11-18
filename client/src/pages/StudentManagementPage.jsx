import React, { useState, useEffect } from 'react';
import axios from 'axios';

const StudentManagementPage = () => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const response = await axios.get('http://localhost:3001/api/classes');
        setClasses(response.data);
      } catch (err) {
        setError('Failed to fetch classes.');
      } finally {
        setLoading(false);
      }
    };

    fetchClasses();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

  return (
    <div className="p-6 md:p-8 lg:p-10">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <header className="flex flex-col md:flex-row flex-wrap justify-between items-center gap-4 mb-8">
          <div>
            <p className="text-gray-900 dark:text-white text-3xl font-black leading-tight tracking-[-0.033em]">Student Management</p>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Manage classes, view student lists, and add new students.</p>
          </div>
          <div className="flex flex-shrink-0 gap-3 flex-wrap justify-end">
            <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors">
              <span className="material-symbols-outlined mr-2 text-base">add</span>
              <span className="truncate">Add Single Student</span>
            </button>
            <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-300 dark:border-gray-700 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <span className="material-symbols-outlined mr-2 text-base">upload_file</span>
              <span className="truncate">Bulk Upload (.csv)</span>
            </button>
          </div>
        </header>

        {/* Class Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {classes.map((classInfo) => (
            <a key={classInfo.id} className="group block cursor-pointer" href="#">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700 group-hover:border-primary/50 dark:group-hover:border-primary/70">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">{classInfo.name}</h3>
                  <div className="flex items-center justify-center size-10 bg-primary/10 rounded-lg">
                    <span className="material-symbols-outlined text-primary">school</span>
                  </div>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Teacher: {classInfo.teacher}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{classInfo.studentCount} Students</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentManagementPage;
