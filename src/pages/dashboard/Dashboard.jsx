export default function Dashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Welcome to MediAxis Pro
      </h1>

      <div className="grid grid-cols-4 gap-6">

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500">Patients</h3>
          <p className="text-3xl font-bold mt-2">235</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500">Doctors</h3>
          <p className="text-3xl font-bold mt-2">28</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500">Appointments</h3>
          <p className="text-3xl font-bold mt-2">54</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500">Revenue</h3>
          <p className="text-3xl font-bold mt-2">₹2.4L</p>
        </div>

      </div>
    </div>
  );
}