"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Factory, Loader2, LogIn } from "lucide-react";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import useAuthStore from "@/store/authStore";
import { loginUser } from "@/services/auth";

import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const loginSchema = z.object({
  employee_id: z
    .string()
    .min(1, "Employee ID is required"),

  password: z
    .string()
    .min(1, "Password is required"),
});

export default function LoginForm() {
  const router = useRouter();

  const login = useAuthStore((state) => state.login);

  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      employee_id: "",
      password: "",
    },
  });

  async function onSubmit(values) {
    try {
      setLoading(true);
      setServerError("");

      const response = await loginUser(values);

      login(response.token);

      router.replace("/dashboard");
    } catch (error) {
      setServerError(
        error?.response?.data?.message ||
          "Invalid Employee ID or Password."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-md rounded-2xl border-0 shadow-2xl">

      <CardHeader className="space-y-6 pb-2">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-600">

          <Factory className="h-10 w-10 text-white" />

        </div>

        <div className="text-center">

          <h1 className="text-3xl font-bold text-slate-900">
            XoomGrid
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Assembly Production Dashboard
          </p>

        </div>

      </CardHeader>

      <CardContent>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >

          <div>

            <Label>
              Employee ID
            </Label>

            <Input
              placeholder="Enter Employee ID"
              {...register("employee_id")}
            />

            {errors.employee_id && (
              <p className="mt-1 text-sm text-red-500">
                {errors.employee_id.message}
              </p>
            )}

          </div>

          <div>

            <Label>
              Password
            </Label>

            <Input
              type="password"
              placeholder="Enter Password"
              {...register("password")}
            />

            {errors.password && (
              <p className="mt-1 text-sm text-red-500">
                {errors.password.message}
              </p>
            )}

          </div>

          {serverError && (
            <div className="rounded-lg bg-red-100 p-3 text-sm text-red-700">
              {serverError}
            </div>
          )}

          <Button
            className="w-full"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Signing In...
              </>
            ) : (
              <>
                <LogIn className="mr-2 h-4 w-4" />
                Login
              </>
            )}
          </Button>

        </form>

      </CardContent>

    </Card>
  );
}