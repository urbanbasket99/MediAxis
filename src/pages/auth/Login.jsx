const Login = () => {
  return (
    <div className="h-screen bg-slate-100 flex items-center justify-center">

      <div className="bg-white shadow-xl rounded-xl p-10 w-[400px]">

        <h1 className="text-3xl font-bold text-center text-blue-700">
          HMS Pro
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Hospital Management System
        </p>

        <input
          type="email"
          placeholder="Email"
          className="w-full border mt-8 p-3 rounded-lg"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border mt-4 p-3 rounded-lg"
        />

        <button
          className="w-full bg-blue-600 text-white py-3 rounded-lg mt-6 hover:bg-blue-700"
        >
          Login
        </button>

      </div>

    </div>
  );
};

export default Login;