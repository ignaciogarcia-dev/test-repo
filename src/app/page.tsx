export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 max-w-4xl mx-auto px-4 py-16 w-full">
        <div className="text-center space-y-8">
          <h1 className="text-4xl font-bold tracking-tight">
            Welcome to the Blog
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            A clean and simple blog platform
          </p>
          <div className="pt-4">
            <a
              href="/blog"
              className="inline-block px-6 py-3 bg-foreground text-background rounded-lg hover:opacity-90 transition-opacity"
            >
              View Blog Posts
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
