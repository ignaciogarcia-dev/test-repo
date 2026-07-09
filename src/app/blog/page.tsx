export default function BlogPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="border-b">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold">Blog</h1>
        </div>
      </header>
      
      <main className="flex-1 max-w-4xl mx-auto px-4 py-12 w-full">
        <div className="space-y-12">
          {/* Placeholder for blog posts */}
          <p className="text-center text-gray-600 dark:text-gray-400">
            No blog posts yet. Stay tuned!
          </p>
        </div>
      </main>
      
      <footer className="border-t mt-auto">
        <div className="max-w-4xl mx-auto px-4 py-6 text-center text-sm text-gray-600 dark:text-gray-400">
          <p>&copy; {new Date().getFullYear()} Blog. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
