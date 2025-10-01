// app/page.tsx

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-yellow-50 p-8">
      {/* Heading */}
      <h1 className="text-5xl font-bold text-yellow-900 mb-4">
        The Art of Expression
      </h1>

      {/* Subtext */}
      <p className="text-lg text-yellow-700 mb-6 text-center max-w-xl">
        Creativity is intelligence having fun.  
        Paint your imagination and let your ideas come alive.
      </p>

      {/* Picture */}
      <img
        src="/art.jpg"
        alt="Art"
        className="max-w-3xl w-full rounded-2xl shadow-lg"
      />
    </main>
  );
}
