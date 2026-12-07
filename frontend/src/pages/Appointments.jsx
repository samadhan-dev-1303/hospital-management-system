import { useState, useEffect, useContext } from "react";
import Layout from "../components/Layout.jsx";
import axiosClient from "../api/axiosClient";
import { AuthContext } from "../context/AuthContext.jsx";

export default function Appointments() {
  const { user } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    patientId: "",
    doctorId: "",
    appointmentDateTime: "",
    status: "SCHEDULED",
  });
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [appointmentToDelete, setAppointmentToDelete] = useState(null);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [apptsRes, docsRes, patsRes] = await Promise.all([
        axiosClient.get("/appointments"),
        axiosClient.get("/doctors"),
        user?.role === "ADMIN"
          ? axiosClient.get("/patients").catch(() => ({ data: [] }))
          : Promise.resolve({ data: [] }),
      ]);
      setAppointments(apptsRes.data || []);
      setDoctors(docsRes.data || []);
      setPatients(patsRes.data || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  const getDoctorName = (doctor) =>
    doctor ? `Dr. ${doctor.firstName} ${doctor.lastName}` : "Unknown Doctor";
  const getPatientName = (patient) =>
    patient ? patient.name : "Unknown Patient";

  const filteredAppointments = appointments.filter((a) => {
    const docName = getDoctorName(a.doctor).toLowerCase();
    const patName = getPatientName(a.patient).toLowerCase();
    const search = searchTerm.toLowerCase();
    return docName.includes(search) || patName.includes(search);
  });

  const openAddModal = () => {
    setEditingId(null);
    setFormData({
      patientId: "",
      doctorId: "",
      appointmentDateTime: "",
      status: "SCHEDULED",
    });
    setFormError("");
    setIsModalOpen(true);
  };

  const openEditModal = (appt) => {
    setEditingId(appt.id);
    let formattedDate = "";
    if (appt.appointmentDateTime) {
      const d = new Date(appt.appointmentDateTime);
      d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
      formattedDate = d.toISOString().slice(0, 16);
    }
    setFormData({
      patientId: appt.patient?.id || "",
      doctorId: appt.doctor?.id || "",
      appointmentDateTime: formattedDate,
      status: appt.status || "SCHEDULED",
    });
    setFormError("");
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    setIsSubmitting(true);

    try {
      const payload = {
        doctor: { id: Number(formData.doctorId) },
        appointmentDateTime: formData.appointmentDateTime,
        status: formData.status,
      };

      if (user?.role === "ADMIN") {
        payload.patient = { id: Number(formData.patientId) };
      }

      if (editingId) {
        await axiosClient.put(`/appointments/${editingId}`, payload);
      } else {
        await axiosClient.post("/appointments", payload);
      }

      setIsModalOpen(false);
      fetchData();
    } catch (error) {
      setFormError(error.response?.data || "Operation failed. Check details.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!appointmentToDelete) return;
    try {
      setIsSubmitting(true);
      await axiosClient.delete(`/appointments/${appointmentToDelete.id}`);
      setIsDeleteModalOpen(false);
      setAppointmentToDelete(null);
      fetchData();
    } catch (error) {
      alert("Failed to delete appointment. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "COMPLETED":
        return "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800";
      case "CANCELLED":
        return "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400 border-rose-200 dark:border-rose-800";
      default:
        return "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400 border-blue-200 dark:border-blue-800";
    }
  };

  const getMonth = (dtString) =>
    !dtString
      ? "-"
      : new Date(dtString).toLocaleDateString("en-US", { month: "short" });
  const getDay = (dtString) =>
    !dtString
      ? "-"
      : new Date(dtString).toLocaleDateString("en-US", { day: "2-digit" });
  const getTime = (dtString) =>
    !dtString
      ? "-"
      : new Date(dtString).toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        });

  return (
    <Layout>
      <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-800 dark:text-white tracking-tight">
            Appointments
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            {user?.role === "ADMIN"
              ? "Manage patient consultations and schedules."
              : "View and manage your scheduled consultations."}
          </p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-72 group">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors">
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
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                ></path>
              </svg>
            </span>
            <input
              type="text"
              placeholder="Search doctor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 pr-4 py-3 w-full bg-slate-100 dark:bg-slate-900 border-none rounded-2xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:bg-white dark:focus:bg-slate-800 outline-none transition-all dark:text-white shadow-inner"
            />
          </div>
          <button
            onClick={openAddModal}
            className="px-5 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl text-sm font-bold shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 hover:-translate-y-0.5 transition-all flex items-center gap-2 whitespace-nowrap"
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
            Book Appointment
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="bg-white dark:bg-slate-900 rounded-[2rem] p-6 h-56 animate-pulse border border-slate-100 dark:border-slate-800"
            >
              <div className="w-16 h-16 bg-slate-200 dark:bg-slate-800 rounded-2xl mb-4"></div>
              <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-3/4 mb-2"></div>
            </div>
          ))}
        </div>
      ) : filteredAppointments.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-16 text-center border border-slate-100 dark:border-slate-800">
          <div className="w-24 h-24 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-10 h-10 text-blue-500"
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
          <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">
            No Appointments
          </h3>
          <p className="text-slate-500 dark:text-slate-400">
            Schedule a new consultation to get started.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAppointments.map((appt) => (
            <div
              key={appt.id}
              className="group relative bg-white dark:bg-[#0f172a] rounded-[2rem] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-200 dark:border-slate-800 hover:shadow-[0_20px_40px_rgb(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="flex justify-between items-start mb-5">
                <div className="bg-blue-50 dark:bg-slate-800/80 rounded-2xl w-16 h-16 flex flex-col items-center justify-center border border-blue-100 dark:border-slate-700 shadow-sm group-hover:scale-105 transition-transform">
                  <span className="text-[10px] font-bold text-blue-600 dark:text-cyan-400 uppercase tracking-wider">
                    {getMonth(appt.appointmentDateTime)}
                  </span>
                  <span className="text-2xl font-black text-slate-800 dark:text-white leading-none my-0.5">
                    {getDay(appt.appointmentDateTime)}
                  </span>
                  <span className="text-[9px] font-bold text-slate-500 dark:text-slate-400">
                    {getTime(appt.appointmentDateTime)}
                  </span>
                </div>

                <div className="flex gap-1.5">
                  {user?.role === "ADMIN" && (
                    <button
                      onClick={() => openEditModal(appt)}
                      className="p-2 bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900/40 rounded-xl transition-all shadow-sm border border-slate-200 dark:border-slate-700"
                      title="Edit"
                    >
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
                          d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                        ></path>
                      </svg>
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setAppointmentToDelete(appt);
                      setIsDeleteModalOpen(true);
                    }}
                    className="p-2 bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-red-600 hover:bg-red-100 dark:hover:bg-red-900/40 rounded-xl transition-all shadow-sm border border-slate-200 dark:border-slate-700"
                    title="Cancel Appointment"
                  >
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
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      ></path>
                    </svg>
                  </button>
                </div>
              </div>

              <div className="mb-5">
                <span
                  className={`text-[10px] font-bold px-2.5 py-1 rounded-md inline-block mb-2 border ${getStatusStyle(appt.status)}`}
                >
                  {appt.status || "SCHEDULED"}
                </span>
                <h3 className="text-xl font-black text-slate-800 dark:text-white leading-tight group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors break-words">
                  {getPatientName(appt.patient)}
                </h3>
              </div>

              <div className="mt-auto bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700/50 p-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm shadow-md shrink-0 mt-0.5">
                    {appt.doctor?.firstName?.charAt(0) || "D"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                      Consulting Doctor
                    </p>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200 leading-snug">
                      {getDoctorName(appt.doctor)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ADD/EDIT APPOINTMENT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
            onClick={() => setIsModalOpen(false)}
          ></div>

          <div className="relative w-full max-w-md bg-white dark:bg-[#0f172a] h-full shadow-2xl flex flex-col animate-slide-in-right overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h2 className="text-2xl font-black text-slate-800 dark:text-white">
                  {editingId ? "Edit Appointment" : "New Appointment"}
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  {editingId
                    ? "Update appointment details."
                    : "Schedule a new consultation."}
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
              >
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
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5 flex-1">
              {user?.role === "ADMIN" && (
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Patient
                  </label>
                  <select
                    required
                    value={formData.patientId}
                    onChange={(e) =>
                      setFormData({ ...formData, patientId: e.target.value })
                    }
                    className="w-full h-12 px-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none dark:text-white"
                  >
                    <option value="">Select a patient</option>
                    {patients.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} (ID: {p.id})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Doctor
                </label>
                <select
                  required
                  value={formData.doctorId}
                  onChange={(e) =>
                    setFormData({ ...formData, doctorId: e.target.value })
                  }
                  className="w-full h-12 px-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none dark:text-white"
                >
                  <option value="">Select a doctor</option>
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      Dr. {d.firstName} {d.lastName} ({d.specialization})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Date & Time
                </label>
                <input
                  required
                  type="datetime-local"
                  value={formData.appointmentDateTime}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      appointmentDateTime: e.target.value,
                    })
                  }
                  className="w-full h-12 px-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none dark:text-white"
                />
              </div>

              {user?.role === "ADMIN" && (
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                    className="w-full h-12 px-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none dark:text-white"
                  >
                    <option value="SCHEDULED">Scheduled</option>
                    <option value="COMPLETED">Completed</option>
                    <option value="CANCELLED">Cancelled</option>
                  </select>
                </div>
              )}

              {formError && (
                <p className="text-red-500 text-sm font-bold text-center">
                  {formError}
                </p>
              )}

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-14 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg rounded-xl shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 transition-all flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <span className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  ) : editingId ? (
                    "Update Appointment"
                  ) : (
                    "Book Appointment"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
            onClick={() => setIsDeleteModalOpen(false)}
          ></div>

          <div className="relative bg-white dark:bg-[#0f172a] rounded-[2rem] p-8 max-w-sm w-full shadow-2xl border border-slate-100 dark:border-slate-800 transform scale-100 transition-all">
            <div className="w-20 h-20 bg-red-100 dark:bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-red-600 dark:text-red-400">
              <svg
                className="w-10 h-10"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                ></path>
              </svg>
            </div>

            <h3 className="text-2xl font-black text-center text-slate-800 dark:text-white mb-2">
              {user?.role === "ADMIN"
                ? "Delete Appointment?"
                : "Cancel Appointment?"}
            </h3>
            <p className="text-center text-slate-500 dark:text-slate-400 mb-8 font-medium">
              Are you sure you want to{" "}
              {user?.role === "ADMIN" ? "delete" : "cancel"} this appointment?
              This action cannot be undone.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setIsDeleteModalOpen(false)}
                className="flex-1 py-3.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                Keep it
              </button>
              <button
                onClick={handleDelete}
                disabled={isSubmitting}
                className="flex-1 py-3.5 bg-red-600 text-white font-bold rounded-xl shadow-lg shadow-red-600/30 hover:bg-red-700 transition-all flex items-center justify-center"
              >
                {isSubmitting ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                ) : user?.role === "ADMIN" ? (
                  "Delete"
                ) : (
                  "Cancel"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
