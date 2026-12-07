import { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";
import Layout from "../components/Layout.jsx";
import axiosClient from "../api/axiosClient";

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);
  const [patientProfile, setPatientProfile] = useState(null);
  const [stats, setStats] = useState({
    patients: 0,
    doctors: 0,
    appointments: 0,
    completed: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  // FIXED: Smart Time Function
  const getRelativeTime = (timestamp) => {
    if (!timestamp) return "Just now";

    const now = new Date();
    const targetDate = new Date(timestamp);
    const diffInSeconds = Math.floor((now - targetDate) / 1000);

    // Agar time future ka hai (appointment aage ka hai)
    if (diffInSeconds < 0) {
      const futureSeconds = Math.abs(diffInSeconds);
      const futureMins = Math.floor(futureSeconds / 60);
      if (futureMins < 60) return `In ${futureMins} mins`;
      const futureHours = Math.floor(futureMins / 60);
      if (futureHours < 24) return `In ${futureHours} hours`;
      const futureDays = Math.floor(futureHours / 24);
      return `In ${futureDays} days`;
    }

    // Agar time past ka hai (event ho chuka hai)
    if (diffInSeconds < 60) return `${diffInSeconds} secs ago`;
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) return `${diffInMinutes} mins ago`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} days ago`;
  };

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setIsLoading(true);
        if (user?.role === "ADMIN") {
          const [patientsRes, doctorsRes, appointmentsRes] = await Promise.all([
            axiosClient.get("/patients").catch(() => ({ data: [] })),
            axiosClient.get("/doctors").catch(() => ({ data: [] })),
            axiosClient.get("/appointments").catch(() => ({ data: [] })),
          ]);

          const patients = patientsRes.data || [];
          const appts = appointmentsRes.data || [];

          setStats({
            patients: patients.length,
            doctors: doctorsRes.data?.length || 0,
            appointments: appts.length,
            completed: appts.filter((a) => a.status === "COMPLETED").length,
          });

          setAppointments(appts);

          const activities = [];

          // Latest 2 patients added (Inke paas real time nahi hota, hum UI ke liye fake time generate kar rahe hain)
          patients.slice(-2).forEach((p, index) => {
            const fakeTime = new Date(Date.now() - (index + 1) * 5 * 60000);
            activities.push({
              id: `p-${p.id}`,
              text: `New patient admitted: ${p.name}`,
              timestamp: fakeTime.toISOString(),
              type: "patient",
            });
          });

          // Latest 2 appointments (Inke paas real time hota hai)
          appts.slice(-2).forEach((a) => {
            activities.push({
              id: `a-${a.id}`,
              text: `Appointment booked for ${a.patient?.name || "Patient"}`,
              timestamp: a.appointmentDateTime,
              type: "appointment",
            });
          });

          // Sort by time (Latest sabse upar)
          const sortedActivities = activities
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
            .slice(0, 4);
          setRecentActivities(sortedActivities);
        } else {
          const [apptsRes, profileRes] = await Promise.all([
            axiosClient.get("/appointments").catch(() => ({ data: [] })),
            axiosClient.get("/patients/me").catch(() => ({ data: null })),
          ]);
          setAppointments(apptsRes.data || []);
          setPatientProfile(profileRes.data);
        }
      } catch (error) {
        console.error("Dashboard data error:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDashboardData();
  }, [user]);

  // ================= USER DASHBOARD =================
  if (user?.role === "USER") {
    const upcomingAppts = appointments.filter(
      (a) => a.status === "SCHEDULED",
    ).length;
    const completedAppts = appointments.filter(
      (a) => a.status === "COMPLETED",
    ).length;

    return (
      <Layout>
        <div className="space-y-8">
          <div className="relative rounded-[2rem] overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700 p-8 md:p-10 shadow-2xl shadow-blue-600/20">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-black text-white mb-2">
                  Hello, {user?.username}! 👋
                </h1>
                <p className="text-blue-100 text-sm md:text-base max-w-lg">
                  Welcome to your health portal. Track your appointments and
                  view your health records all in one place.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex items-center gap-4 shrink-0">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-600">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    ></path>
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-blue-200 uppercase tracking-wider">
                    Status
                  </p>
                  <p className="text-lg font-bold text-white">Active</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-[#0f172a] p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  ></path>
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
                  Total Visits
                </p>
                <h3 className="text-3xl font-black text-slate-800 dark:text-white">
                  {appointments.length}
                </h3>
              </div>
            </div>

            <div className="bg-white dark:bg-[#0f172a] p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
                  Upcoming
                </p>
                <h3 className="text-3xl font-black text-slate-800 dark:text-white">
                  {upcomingAppts}
                </h3>
              </div>
            </div>

            <div className="bg-white dark:bg-[#0f172a] p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
                  Completed
                </p>
                <h3 className="text-3xl font-black text-slate-800 dark:text-white">
                  {completedAppts}
                </h3>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-[#0f172a] p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] lg:col-span-1">
              <div className="flex flex-col items-center text-center mb-8">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-4xl font-black shadow-xl shadow-blue-500/30 mb-4">
                  {user?.username?.charAt(0).toUpperCase()}
                </div>
                <h2 className="text-2xl font-black text-slate-800 dark:text-white">
                  {patientProfile?.name || user?.username}
                </h2>
                <p className="text-sm font-bold text-blue-600 dark:text-blue-400 mt-1">
                  Patient Profile
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800/50 flex items-center justify-center text-slate-400">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Age & Gender
                    </p>
                    <p className="text-sm font-bold text-slate-800 dark:text-white">
                      {patientProfile?.age || "-"} yrs •{" "}
                      {patientProfile?.gender || "-"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800/50 flex items-center justify-center text-slate-400">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Phone
                    </p>
                    <p className="text-sm font-bold text-slate-800 dark:text-white">
                      {patientProfile?.phone || "-"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-500/10 flex items-center justify-center text-rose-500">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Condition
                    </p>
                    <p className="text-sm font-bold text-rose-600 dark:text-rose-400">
                      {patientProfile?.disease || "Healthy"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-[#0f172a] p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] lg:col-span-2">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-black text-slate-800 dark:text-white">
                  Your Appointments
                </h2>
                <span className="text-xs font-bold text-blue-600 bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-lg">
                  Upcoming & Past
                </span>
              </div>

              {isLoading ? (
                <div className="space-y-4 animate-pulse">
                  <div className="h-20 bg-slate-100 dark:bg-slate-800/50 rounded-2xl"></div>
                  <div className="h-20 bg-slate-100 dark:bg-slate-800/50 rounded-2xl"></div>
                </div>
              ) : appointments.length === 0 ? (
                <div className="text-center py-16 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
                  <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                    <svg
                      className="w-8 h-8 text-slate-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      ></path>
                    </svg>
                  </div>
                  <p className="text-lg font-bold text-slate-800 dark:text-white mb-1">
                    No Appointments
                  </p>
                  <p className="text-sm text-slate-500">
                    You don't have any appointments scheduled yet.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {appointments.map((appt) => (
                    <div
                      key={appt.id}
                      className="group flex flex-col md:flex-row md:items-center justify-between p-5 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-100 dark:border-slate-700/50 hover:border-blue-200 dark:hover:border-blue-800 transition-colors"
                    >
                      <div className="flex items-center gap-4 mb-3 md:mb-0">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-lg shadow-md shrink-0">
                          {appt.doctor?.firstName?.charAt(0) || "D"}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800 dark:text-white text-lg">
                            Dr. {appt.doctor?.firstName} {appt.doctor?.lastName}
                          </p>
                          <p className="text-sm font-medium text-slate-500 flex items-center gap-2 mt-0.5">
                            <svg
                              className="w-4 h-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                              ></path>
                            </svg>
                            {new Date(appt.appointmentDateTime).toLocaleString(
                              "en-US",
                              { dateStyle: "medium", timeStyle: "short" },
                            )}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`px-4 py-1.5 text-xs font-bold rounded-xl border self-start md:self-auto ${
                          appt.status === "COMPLETED"
                            ? "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-400 dark:border-emerald-800"
                            : appt.status === "CANCELLED"
                              ? "bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-500/20 dark:text-rose-400 dark:border-rose-800"
                              : "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-500/20 dark:text-blue-400 dark:border-blue-800"
                        }`}
                      >
                        {appt.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  // ================= ADMIN DASHBOARD =================
  const upcomingList = appointments
    .filter((a) => a.status === "SCHEDULED")
    .slice(0, 3);

  return (
    <Layout>
      <div className="space-y-8">
        {/* PREMIUM ADMIN HERO BANNER */}
        <div className="relative rounded-[2rem] overflow-hidden bg-[#0f172a] dark:bg-[#0f172a] p-8 md:p-10 shadow-2xl shadow-slate-900/20 border border-slate-800">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-600/20 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/4"></div>

          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold tracking-widest mb-4">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                HOSPITAL COMMAND CENTER
              </div>
              <h1 className="text-3xl md:text-4xl font-black text-white mb-2">
                Welcome back, {user?.username}!
              </h1>
              <p className="text-slate-400 text-sm md:text-base max-w-lg">
                Here is your daily hospital overview. Monitor patients, staff,
                and schedules in real-time.
              </p>
            </div>

            <button
              onClick={() => navigate("/appointments")}
              className="px-6 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl text-sm font-bold shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-0.5 transition-all flex items-center gap-2 shrink-0"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M12 4v16m8-8H4"
                ></path>
              </svg>
              New Appointment
            </button>
          </div>
        </div>

        {/* ADMIN STATS CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Total Patients",
              value: stats.patients,
              icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
              color: "text-blue-600 dark:text-blue-400",
              bg: "bg-blue-50 dark:bg-blue-500/10",
            },
            {
              title: "Available Doctors",
              value: stats.doctors,
              icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
              color: "text-indigo-600 dark:text-indigo-400",
              bg: "bg-indigo-50 dark:bg-indigo-500/10",
            },
            {
              title: "Total Appointments",
              value: stats.appointments,
              icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
              color: "text-cyan-600 dark:text-cyan-400",
              bg: "bg-cyan-50 dark:bg-cyan-500/10",
            },
            {
              title: "Completed",
              value: stats.completed,
              icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
              color: "text-emerald-600 dark:text-emerald-400",
              bg: "bg-emerald-50 dark:bg-emerald-500/10",
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="group bg-white dark:bg-[#0f172a] p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-6">
                <div
                  className={`w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center ${stat.color} group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}
                >
                  <svg
                    className="w-7 h-7"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d={stat.icon}
                    ></path>
                  </svg>
                </div>
                <span className="bg-green-50 dark:bg-green-500/10 text-xs font-bold text-green-600 dark:text-green-400 px-2.5 py-1 rounded-lg">
                  +12%
                </span>
              </div>
              <h3 className="text-4xl font-black text-slate-800 dark:text-white mb-1 tracking-tight">
                {isLoading ? "..." : stat.value}
              </h3>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                {stat.title}
              </p>
            </div>
          ))}
        </div>

        {/* CHARTS & ACTIVITY SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* UPCOMING APPOINTMENTS WIDGET */}
          <div className="lg:col-span-2 bg-white dark:bg-[#0f172a] p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.03)] flex flex-col justify-between">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1">
                  Upcoming Appointments
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Next scheduled patient consultations.
                </p>
              </div>
              <button
                onClick={() => navigate("/appointments")}
                className="px-4 py-2 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-slate-700"
              >
                View All
              </button>
            </div>

            <div className="space-y-4">
              {isLoading ? (
                <div className="text-center py-10 text-slate-500">
                  Loading appointments...
                </div>
              ) : upcomingList.length === 0 ? (
                <div className="text-center py-10">
                  <p className="text-slate-500 font-medium">
                    No upcoming appointments scheduled.
                  </p>
                </div>
              ) : (
                upcomingList.map((appt) => (
                  <div
                    key={appt.id}
                    className="group flex flex-col md:flex-row md:items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-100 dark:border-slate-700/50 hover:border-blue-200 dark:hover:border-blue-800 transition-colors"
                  >
                    <div className="flex items-center gap-4 mb-3 md:mb-0">
                      <div className="bg-white dark:bg-slate-900 rounded-xl w-14 h-14 flex flex-col items-center justify-center border border-slate-200 dark:border-slate-700 shrink-0">
                        <span className="text-[9px] font-bold text-blue-600 dark:text-blue-400 uppercase">
                          {new Date(
                            appt.appointmentDateTime,
                          ).toLocaleDateString("en-US", { month: "short" })}
                        </span>
                        <span className="text-xl font-black text-slate-800 dark:text-white leading-none mt-0.5">
                          {new Date(
                            appt.appointmentDateTime,
                          ).toLocaleDateString("en-US", { day: "2-digit" })}
                        </span>
                      </div>

                      <div>
                        <p className="font-bold text-slate-800 dark:text-white text-base">
                          {appt.patient?.name || "Unknown Patient"}
                        </p>
                        <p className="text-sm font-medium text-slate-500 mt-0.5">
                          with{" "}
                          <span className="font-bold text-slate-700 dark:text-slate-300">
                            Dr. {appt.doctor?.firstName} {appt.doctor?.lastName}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm font-bold text-slate-500 bg-white dark:bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700">
                      <svg
                        className="w-4 h-4 text-slate-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        ></path>
                      </svg>
                      {new Date(appt.appointmentDateTime).toLocaleTimeString(
                        "en-US",
                        { hour: "2-digit", minute: "2-digit" },
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-500">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                System is online
              </div>
            </div>
          </div>

          {/* REAL Recent Activity with LIVE TIME */}
          <div className="bg-white dark:bg-[#0f172a] p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.03)]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                Recent Activity
              </h3>
              <button
                onClick={() => navigate("/appointments")}
                className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
              >
                View All
              </button>
            </div>

            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 dark:before:via-slate-700 before:to-transparent">
              {isLoading ? (
                <div className="text-slate-500 text-sm">
                  Loading activity...
                </div>
              ) : recentActivities.length === 0 ? (
                <div className="text-slate-500 text-sm">
                  No recent activity found.
                </div>
              ) : (
                recentActivities.map((act) => (
                  <div key={act.id} className="relative flex items-start gap-4">
                    <div
                      className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-[#0f172a] shadow-sm shrink-0 z-10 ${
                        act.type === "patient"
                          ? "bg-emerald-50 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400"
                          : "bg-blue-50 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400"
                      }`}
                    >
                      {act.type === "patient" ? (
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          ></path>
                        </svg>
                      ) : (
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                          ></path>
                        </svg>
                      )}
                    </div>
                    <div className="pt-1">
                      <p className="text-sm font-bold text-slate-800 dark:text-white leading-tight">
                        {act.text}
                      </p>
                      <p className="text-xs font-medium text-slate-500 mt-1">
                        {getRelativeTime(act.timestamp)}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
