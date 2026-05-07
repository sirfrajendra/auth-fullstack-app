import Image from "next/image";

export default function HomePage() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">
        Authentication App
      </h1>

      <div className="mt-5 flex gap-4">
        <a href="/login">Login</a>
        <a href="/register">Register</a>
      </div>
    </div>
  );
}
