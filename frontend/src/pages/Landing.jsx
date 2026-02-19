function Landing() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center text-center">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">
        AI Powered Job Matching
      </h1>
      <p className="text-gray-600 mb-6">
        Connect talent with opportunity intelligently.
      </p>
      <div className="flex gap-4">
        <a href="/register" className="bg-blue-600 text-white px-6 py-2 rounded">
          Get Started
        </a>
        <a href="/login" className="border border-blue-600 text-blue-600 px-6 py-2 rounded">
          Login
        </a>
      </div>
    </div>
  );
}

export default Landing;
