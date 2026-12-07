import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";
import axiosClient from "../api/axiosClient";

export default function Login() {
  const [showLoginPanel, setShowLoginPanel] = useState(false);

  const [isLoginMode, setIsLoginMode] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [regData, setRegData] = useState({
    name: "",
    age: "",
    gender: "Male",
    phone: "",
    disease: "",
    username: "",
    password: "",
  });

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  // FORCE DARK MODE ON LOGIN PAGE
  useEffect(() => {
    document.documentElement.classList.add("dark");
    localStorage.setItem("theme", "dark");
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    const result = await login(username, password);
    if (result.success) {
      navigate("/dashboard");
    } else {
      setError(result.message);
      setIsLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");
    setIsLoading(true);
    try {
      await axiosClient.post("/auth/register", {
        ...regData,
        age: Number(regData.age),
      });
      setSuccessMsg("Registration successful! Redirecting to login...");
      setTimeout(() => {
        setIsLoginMode(true);
        setUsername(regData.username);
        setPassword("");
        setSuccessMsg("");
        setRegData({
          name: "",
          age: "",
          gender: "Male",
          phone: "",
          disease: "",
          username: "",
          password: "",
        });
      }, 2000);
    } catch (err) {
      setError(err.response?.data || "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="dark h-screen w-screen bg-[#030712] transition-colors duration-500 relative overflow-hidden font-sans flex flex-col">
      {/* --- LANDING PAGE BACKGROUND --- */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#030712] via-[#0b1120] to-[#061321]"></div>
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] animate-blob mix-blend-screen"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-cyan-600/20 rounded-full blur-[120px] animate-blob animation-delay-4000 mix-blend-screen"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[150px] animate-pulse-slow"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_20%,transparent_100%)] pointer-events-none"></div>

      {/* --- FLOATING MEDICAL ICONS --- */}
      <div className="absolute top-[15%] left-[10%] text-blue-500/20 animate-float-node-1 pointer-events-none hidden lg:block">
        <svg
          className="w-16 h-16"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1"
            d="M12 4v16m8-8H4"
          ></path>
        </svg>
      </div>

      <div className="absolute bottom-[20%] right-[12%] text-cyan-500/20 animate-float-node-2 pointer-events-none hidden lg:block">
        <svg
          className="w-24 h-24"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1"
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          ></path>
        </svg>
      </div>

      <div className="absolute top-[25%] right-[20%] text-indigo-500/15 animate-float-node-3 pointer-events-none hidden md:block">
        <svg
          className="w-12 h-12"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
          ></path>
        </svg>
      </div>

      <div className="absolute bottom-[15%] left-[20%] text-purple-500/15 animate-float-node-1 animation-delay-2000 pointer-events-none hidden md:block">
        <svg
          className="w-14 h-14"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          ></path>
        </svg>
      </div>

      <div className="absolute top-[60%] left-[8%] text-emerald-500/15 animate-float-node-2 animation-delay-4000 pointer-events-none hidden lg:block">
        <svg
          className="w-10 h-10"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            d="M13 10V3L4 14h7v7l9-11h-7z"
          ></path>
        </svg>
      </div>

      <div className="absolute top-[10%] right-[35%] text-pink-500/15 animate-float-node-3 animation-delay-3000 pointer-events-none hidden lg:block">
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          ></path>
        </svg>
      </div>

      {/* --- LANDING PAGE CONTENT --- */}
      <div className="relative z-10 flex-1 flex flex-col h-full">
        {/* Navbar */}
        <nav className="w-full px-8 py-6 flex justify-between items-center animate-fade-in-up shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.4)]">
              <svg
                className="w-7 h-7 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                  d="M12 4v16m8-8H4"
                ></path>
              </svg>
            </div>
            <span className="text-3xl font-black text-white tracking-tight">
              MediTrack
            </span>
          </div>
          <button
            onClick={() => setShowLoginPanel(true)}
            className="px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm font-bold rounded-xl backdrop-blur-md transition-all"
          >
            Sign In
          </button>
        </nav>

        {/* Hero Section */}
        <main className="flex-1 flex flex-col items-center justify-center px-4 text-center max-w-5xl mx-auto w-full">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-widest mb-8 animate-fade-in-up backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            NEXT-GEN HEALTHCARE PLATFORM
          </div>

          <h1 className="text-6xl md:text-8xl font-black text-white leading-[1.05] tracking-tighter mb-8 animate-fade-in-up animation-delay-200">
            Hospital <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 bg-[length:200%_auto] animate-gradient">
              Management System
            </span>
          </h1>

          <p className="text-slate-400 text-lg md:text-xl max-w-2xl leading-relaxed mb-12 animate-fade-in-up animation-delay-400">
            Securely manage patients, schedule appointments, and coordinate
            doctors with our intelligent, enterprise-grade platform.
          </p>

          <div className="animate-fade-in-up animation-delay-600 mb-10 w-full max-w-3xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white/5 border border-white/10 p-5 rounded-2xl backdrop-blur-sm text-left transition-all duration-300 hover:bg-white/10 hover:-translate-y-1 hover:shadow-lg">
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center mb-3">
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
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                    ></path>
                  </svg>
                </div>
                <h3 className="text-white font-bold mb-1">
                  Patient Management
                </h3>
                <p className="text-xs text-slate-400">
                  Seamless record keeping.
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 p-5 rounded-2xl backdrop-blur-sm text-left transition-all duration-300 hover:bg-white/10 hover:-translate-y-1 hover:shadow-lg">
                <div className="w-10 h-10 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center mb-3">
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
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    ></path>
                  </svg>
                </div>
                <h3 className="text-white font-bold mb-1">Smart Scheduling</h3>
                <p className="text-xs text-slate-400">
                  Automated appointments.
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 p-5 rounded-2xl backdrop-blur-sm text-left transition-all duration-300 hover:bg-white/10 hover:-translate-y-1 hover:shadow-lg">
                <div className="w-10 h-10 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-3">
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
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    ></path>
                  </svg>
                </div>
                <h3 className="text-white font-bold mb-1">Secure Data</h3>
                <p className="text-xs text-slate-400">
                  Enterprise-grade security.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* --- LOGIN MODAL --- */}
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-500 ${showLoginPanel ? "visible" : "invisible"}`}
      >
        <div
          className={`absolute inset-0 bg-slate-950/60 backdrop-blur-xl transition-opacity duration-500 ${showLoginPanel ? "opacity-100" : "opacity-0"}`}
          onClick={() => setShowLoginPanel(false)}
        ></div>

        <div
          className={`relative w-full max-w-[440px] max-h-full bg-[#0f172a]/95 backdrop-blur-2xl rounded-[2rem] shadow-[0_30px_100px_-20px_rgba(0,0,0,0.5)] border border-slate-700/50 p-6 sm:p-8 overflow-hidden transform transition-all duration-500 ease-out ${showLoginPanel ? "scale-100 opacity-100 translate-y-0" : "scale-95 opacity-0 translate-y-8"}`}
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-70"></div>

          <button
            onClick={() => setShowLoginPanel(false)}
            className="absolute top-4 right-4 p-2 bg-slate-800 text-slate-400 hover:text-white rounded-full transition-colors z-20"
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
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          </button>

          <div className="relative z-10">
            <div className="text-center mb-6">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg mb-4 shadow-blue-500/30">
                <svg
                  className="w-7 h-7 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                    d="M12 4v16m8-8H4"
                  ></path>
                </svg>
              </div>
              <h2 className="text-2xl font-black text-white mb-1">
                {isLoginMode ? "Welcome back" : "Create an account"}
              </h2>
              <p className="text-slate-400 text-xs font-medium">
                {isLoginMode
                  ? "Enter your credentials to access the portal."
                  : "Join MediTrack to manage your health."}
              </p>
            </div>

            {isLoginMode && (
              <div className="mb-5">
                <button
                  type="button"
                  onClick={() => alert("Google OAuth coming soon!")}
                  className="w-full flex items-center justify-center gap-2 h-11 bg-slate-800 border border-slate-700 rounded-xl hover:bg-slate-700/50 hover:shadow-md transition-all group"
                >
                  <svg
                    className="w-4 h-4 group-hover:scale-110 transition-transform"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  <span className="text-sm font-bold text-slate-200">
                    Continue with Google
                  </span>
                </button>
                <div className="flex items-center gap-4 my-4">
                  <div className="h-px bg-slate-700 flex-1"></div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                    Or sign in with email
                  </span>
                  <div className="h-px bg-slate-700 flex-1"></div>
                </div>
              </div>
            )}

            {isLoginMode ? (
              <form onSubmit={handleLogin} className="space-y-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">
                    Username
                  </label>
                  <div className="relative group/input">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within/input:text-blue-400 transition-colors">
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
                    </span>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full h-11 pl-10 pr-4 bg-slate-800/50 border border-slate-700 rounded-xl text-white focus:outline-none focus:bg-slate-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all font-medium text-sm"
                      placeholder="Enter your username"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">
                    Password
                  </label>
                  <div className="relative group/input">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within/input:text-blue-400 transition-colors">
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
                          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                        ></path>
                      </svg>
                    </span>
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full h-11 pl-10 pr-10 bg-slate-800/50 border border-slate-700 rounded-xl text-white focus:outline-none focus:bg-slate-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all font-medium text-sm"
                      placeholder="••••••••"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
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
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        ></path>
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        ></path>
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-1">
                  <label className="flex items-center gap-1.5 cursor-pointer group/check">
                    <input
                      type="checkbox"
                      className="w-3.5 h-3.5 text-blue-500 rounded border-slate-600 bg-slate-800 focus:ring-blue-500 cursor-pointer"
                    />
                    <span className="text-xs font-semibold text-slate-400 group-hover/check:text-slate-200 transition-colors">
                      Remember me
                    </span>
                  </label>
                  <a
                    href="#"
                    className="text-xs font-bold text-blue-400 hover:text-blue-300 hover:underline transition-colors"
                  >
                    Forgot password?
                  </a>
                </div>

                {error && (
                  <div className="p-2 bg-red-900/30 border border-red-500/50 text-red-400 text-xs rounded-lg text-center font-bold animate-shake">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-11 mt-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-black text-sm rounded-xl shadow-[0_5px_20px_-5px_rgba(37,99,235,0.5)] hover:shadow-[0_8px_25px_-5px_rgba(37,99,235,0.7)] hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center relative overflow-hidden group/submit"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/submit:animate-shimmer"></span>
                  {isLoading ? (
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  ) : (
                    "Sign In"
                  )}
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={regData.name}
                    onChange={(e) =>
                      setRegData({ ...regData, name: e.target.value })
                    }
                    className="w-full h-10 px-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none text-white transition-all text-sm"
                    placeholder="John Doe"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">
                      Age
                    </label>
                    <input
                      required
                      type="number"
                      value={regData.age}
                      onChange={(e) =>
                        setRegData({ ...regData, age: e.target.value })
                      }
                      className="w-full h-10 px-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none text-white transition-all text-sm"
                      placeholder="25"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">
                      Gender
                    </label>
                    <select
                      value={regData.gender}
                      onChange={(e) =>
                        setRegData({ ...regData, gender: e.target.value })
                      }
                      className="w-full h-10 px-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none text-white transition-all text-sm"
                    >
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">
                      Phone
                    </label>
                    <input
                      required
                      type="text"
                      value={regData.phone}
                      onChange={(e) =>
                        setRegData({ ...regData, phone: e.target.value })
                      }
                      className="w-full h-10 px-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none text-white transition-all text-sm"
                      placeholder="9876543210"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">
                      Condition
                    </label>
                    <input
                      required
                      type="text"
                      value={regData.disease}
                      onChange={(e) =>
                        setRegData({ ...regData, disease: e.target.value })
                      }
                      className="w-full h-10 px-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none text-white transition-all text-sm"
                      placeholder="Fever"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 mt-1">
                  <div>
                    <label className="block text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-1 ml-1">
                      Username
                    </label>
                    <input
                      required
                      type="text"
                      value={regData.username}
                      onChange={(e) =>
                        setRegData({ ...regData, username: e.target.value })
                      }
                      className="w-full h-10 px-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none text-white transition-all text-sm"
                      placeholder="johndoe123"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-1 ml-1">
                      Password
                    </label>
                    <input
                      required
                      type="password"
                      value={regData.password}
                      onChange={(e) =>
                        setRegData({ ...regData, password: e.target.value })
                      }
                      className="w-full h-10 px-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none text-white transition-all text-sm"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                {error && (
                  <div className="p-2 bg-red-900/30 text-red-400 text-xs rounded-lg text-center font-bold mt-2 border border-red-500/30">
                    {error}
                  </div>
                )}
                {successMsg && (
                  <div className="p-2 bg-green-900/30 text-green-400 text-xs rounded-lg text-center font-bold mt-2 border border-green-500/30">
                    {successMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-11 mt-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-black text-sm rounded-xl shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center"
                >
                  {isLoading ? (
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  ) : (
                    "Create Account"
                  )}
                </button>
              </form>
            )}

            <div className="mt-5 text-center border-t border-slate-800 pt-4">
              <p className="text-xs font-medium text-slate-400">
                {isLoginMode
                  ? "Don't have an account?"
                  : "Already have an account?"}
                <button
                  onClick={() => {
                    setIsLoginMode(!isLoginMode);
                    setError("");
                    setSuccessMsg("");
                  }}
                  className="text-blue-400 font-bold hover:underline ml-1"
                >
                  {isLoginMode ? "Register here" : "Sign In"}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
