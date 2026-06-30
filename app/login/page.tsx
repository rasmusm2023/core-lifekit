"use client";

import { AuthLayout } from "@/components/AuthLayout";
import { Button, FormControl, Link, Stack, Text, TextInput } from "@primer/react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";

export default function LoginPage() {
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/dashboard");
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to open your daily planner and second brain."
      footer={
        <Text as="span">
          Don&apos;t have an account?{" "}
          <Link as={NextLink} href="/signup">
            Sign up
          </Link>
        </Text>
      }
    >
      <form onSubmit={handleSubmit}>
        <Stack direction="vertical" gap="normal">
          <FormControl required>
            <FormControl.Label>Email</FormControl.Label>
            <TextInput
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              block
            />
          </FormControl>

          <FormControl required>
            <FormControl.Label>Password</FormControl.Label>
            <TextInput
              type="password"
              name="password"
              autoComplete="current-password"
              placeholder="Your password"
              block
            />
          </FormControl>

          <Button type="submit" variant="primary" block>
            Log in
          </Button>
        </Stack>
      </form>
    </AuthLayout>
  );
}
