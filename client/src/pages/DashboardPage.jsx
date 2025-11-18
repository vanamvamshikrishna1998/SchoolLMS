import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DashboardPage = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await axios.get('http://localhost:3001/api/dashboard');
        setDashboardData(response.data);
      } catch (err) {
        setError('Failed to fetch dashboard data.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

  const { stats, attendanceTrends, recentActivity } = dashboardData;

  return (
    <div className="p-8 space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="flex flex-col gap-2 rounded-xl p-6 border border-gray-200 dark:border-gray-700/50 bg-white dark:bg-gray-800/20 shadow-sm">
          <p className="text-[#333333] dark:text-gray-200 text-base font-medium">Total Students</p>
          <p className="text-[#333333] dark:text-white text-3xl font-bold">{stats.totalStudents}</p>
        </div>
        <div className="flex flex-col gap-2 rounded-xl p-6 border border-gray-200 dark:border-gray-700/50 bg-white dark:bg-gray-800/20 shadow-sm">
          <p className="text-[#333333] dark:text-gray-200 text-base font-medium">Active Staff</p>
          <p className="text-[#333333] dark:text-white text-3xl font-bold">{stats.activeStaff}</p>
        </div>
        <div className="flex flex-col gap-2 rounded-xl p-6 border border-gray-200 dark:border-gray-700/50 bg-white dark:bg-gray-800/20 shadow-sm">
          <p className="text-[#333333] dark:text-gray-200 text-base font-medium">Today's Attendance</p>
          <p className="text-[#333333] dark:text-white text-3xl font-bold">{stats.todaysAttendance}</p>
        </div>
        <div className="flex flex-col gap-2 rounded-xl p-6 border border-gray-200 dark:border-gray-700/50 bg-white dark:bg-gray-800/20 shadow-sm">
          <p className="text-[#333333] dark:text-gray-200 text-base font-medium">Open Alerts</p>
          <p className="text-[#333333] dark:text-white text-3xl font-bold">{stats.openAlerts}</p>
        </div>
      </div>

      {/* Charts and Links */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2 flex flex-col gap-4 rounded-xl border border-gray-200 dark:border-gray-700/50 bg-white dark:bg-gray-800/20 p-6 shadow-sm">
          <p className="text-[#333333] dark:text-gray-200 text-lg font-medium">Weekly Attendance Trends</p>
          <div className="flex items-baseline gap-2">
            <p className="text-[#333333] dark:text-white text-4xl font-bold">{attendanceTrends.weekly}</p>
            <p className="text-gray-500 dark:text-gray-400 text-base">{attendanceTrends.change}</p>
          </div>
          <div className="grid min-h-[220px] grid-flow-col gap-6 grid-rows-[1fr_auto] items-end justify-items-center px-3 pt-4">
            {attendanceTrends.data.map(item => (
              <div key={item.day} className="bg-primary/20 dark:bg-primary/40 rounded-t-md w-full hover:bg-primary/40 dark:hover:bg-primary/60 transition-colors" style={{ height: `${item.value}%` }}></div>
            ))}
            {attendanceTrends.data.map(item => (
              <p key={item.day} className="text-gray-500 dark:text-gray-400 text-sm font-medium">{item.day}</p>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-4 rounded-xl border border-gray-200 dark:border-gray-700/50 bg-white dark:bg-gray-800/20 p-6 shadow-sm">
          <h3 className="text-[#333333] dark:text-gray-200 text-lg font-bold">Quick Links</h3>
          <div className="flex flex-col gap-4">
            <a className="flex items-center gap-4 rounded-lg p-4 bg-gray-50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors" href="#">
              <div className="flex items-center justify-center size-10 rounded-full bg-primary/20 text-primary"><span className="material-symbols-outlined">person_add</span></div>
              <p className="text-[#333333] dark:text-gray-200 font-medium">Add New Student</p>
            </a>
            <a className="flex items-center gap-4 rounded-lg p-4 bg-gray-50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors" href="#">
              <div className="flex items-center justify-center size-10 rounded-full bg-primary/20 text-primary"><span className="material-symbols-outlined">description</span></div>
              <p className="text-[#333333] dark:text-gray-200 font-medium">Generate Attendance Report</p>
            </a>
            <a className="flex items-center gap-4 rounded-lg p-4 bg-gray-50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors" href="#">
              <div className="flex items-center justify-center size-10 rounded-full bg-primary/20 text-primary"><span className="material-symbols-outlined">calendar_today</span></div>
              <p className="text-[#333333] dark:text-gray-200 font-medium">Manage School Events</p>
            </a>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="flex flex-col gap-4 rounded-xl border border-gray-200 dark:border-gray-700/50 bg-white dark:bg-gray-800/20 p-6 shadow-sm">
        <h3 className="text-[#333333] dark:text-gray-200 text-lg font-bold">Recent Activity</h3>
        <div className="flex flex-col divide-y divide-gray-200 dark:divide-gray-700/50">
          {recentActivity.map(activity => (
            <div key={activity.id} className="flex items-center justify-between py-4">
              <p className="text-[#333333] dark:text-gray-200 text-sm">{activity.description}</p>
              <p className="text-gray-500 dark:text-gray-400 text-sm flex-shrink-0">{activity.time}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
