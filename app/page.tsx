import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold">Atlas Chatbot 🌍🤖</h1>
      <p className="mt-2 text-gray-500">AI support for coding and text</p>
      <Link href="/chat" className="mt-4 px-4 py-2 bg-blue-600 text-white rounded">
        Go to Chat
      </Link>
    </main>
  );
}
