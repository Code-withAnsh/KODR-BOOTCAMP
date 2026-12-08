import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import useApi from "../../../shared/api";
import { useState } from "react";
const Register = () => {
  const api = useApi();
  const { register, handleSubmit } = useForm();
  const [form, setform] = useState({ name: "", email: "", password: "" });

  const onSubmit = async (data) => {
    try {
      const response = await api.post("/auth/register", data);
      console.log(response.data);
      
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#101936] px-4 py-10">
      <section
        aria-labelledby="register-title"
        className="w-full max-w-md rounded-xl border border-[#2d3b68] bg-[#172447] px-7 py-8 shadow-xl shadow-black/20 sm:px-9 sm:py-10"
      >
        <header className="mb-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#d5b56d]">
            Account
          </p>
          <h1
            id="register-title"
            className="text-3xl font-semibold tracking-tight text-[#f4f1e8]"
          >
            Create an account
          </h1>
          <p className="mt-2 text-sm leading-6 text-[#b9c2d8]">
            Enter your details to get started.
          </p>
        </header>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-[#d7deed]"
              >
                Name
              </label>
              <input
                id="name"
                {...register("name")}
                type="text"
                placeholder="Your name"
                className="w-full rounded-lg border border-[#3b4b78] bg-[#101936] px-3.5 py-3 text-sm text-[#f4f1e8] outline-none placeholder:text-[#8995b3] focus:border-[#d5b56d] focus:ring-2 focus:ring-[#d5b56d]/20"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-[#d7deed]"
              >
                Email
              </label>
              <input
                id="email"
                {...register("email")}
                type="email"
                placeholder="name@example.com"
                className="w-full rounded-lg border border-[#3b4b78] bg-[#101936] px-3.5 py-3 text-sm text-[#f4f1e8] outline-none placeholder:text-[#8995b3] focus:border-[#d5b56d] focus:ring-2 focus:ring-[#d5b56d]/20"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-[#d7deed]"
              >
                Password
              </label>
              <input
                id="password"
                {...register("password")}
                type="password"
                placeholder="Enter your password"
                className="w-full rounded-lg border border-[#3b4b78] bg-[#101936] px-3.5 py-3 text-sm text-[#f4f1e8] outline-none placeholder:text-[#8995b3] focus:border-[#d5b56d] focus:ring-2 focus:ring-[#d5b56d]/20"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-7 w-full rounded-lg bg-[#d5b56d] px-4 py-3 text-sm font-semibold text-[#152044] transition-colors hover:bg-[#e1c47d] focus:outline-none focus:ring-2 focus:ring-[#d5b56d] focus:ring-offset-2 focus:ring-offset-[#172447]"
          >
            Create account
          </button>
        </form>
      </section>
    </main>
  );
};

export default Register;
