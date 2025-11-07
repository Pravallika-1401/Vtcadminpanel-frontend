

export default function Dashboard() {
  
  return (
    
    <div className="flex w-screen h-screen bg-gradient-to-br from-teal-50 via-white to-gray-100 text-gray-800 overflow-hidden m-0 p-0">

      

      {/* Main Section */}
      <div className="flex-1 flex flex-col w-full overflow-hidden">
       

        {/* Content */}
        <div className="flex-1 p-6 md:p-10 overflow-y-auto">
          <h1 className="text-3xl md:text-4xl font-extrabold text-teal-700 mb-3">
            Welcome, Admin 👋
          </h1>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Use the sidebar to manage{" "}
            <span className="font-semibold text-teal-600">contacts</span>,
            <span className="font-semibold text-teal-600"> products</span>,
            <span className="font-semibold text-teal-600"> photos</span>,
            <span className="font-semibold text-teal-600"> videos</span>, and
            more with ease.
          </p>

          {/* Optional: Add smooth fade animation */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white/70 backdrop-blur-lg p-6 rounded-2xl shadow hover:shadow-lg transition">
              <h2 className="text-lg font-semibold text-teal-700 mb-2">
                Quick Overview
              </h2>
              <p className="text-gray-600 text-sm">
                Your latest updates and activities will appear here.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
