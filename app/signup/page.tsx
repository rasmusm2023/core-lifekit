"use client";

import { AuthLayout } from "@/components/AuthLayout";
import { Button, FormControl, Link, Stack, Text, TextInput } from "@primer/react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";

export default function SignUpPage() {
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/dashboard");
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start building your personal second brain in minutes."
      footer={
        <Text as="span">
          Already have an account?{" "}
          <Link as={NextLink} href="/login">
            Log in
          </Link>
        </Text>
      }
    >
      <form onSubmit={handleSubmit}>
        <Stack direction="vertical" gap="normal">
          <FormControl required>
            <FormControl.Label>Name</FormControl.Label>
            <TextInput
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Your name"
              block
            />
          </FormControl>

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
              autoComplete="new-password"
              placeholder="Create a password"
              block
            />
          </FormControl>

          <Button type="submit" variant="primary" block>
            Create account
          </Button>
        </Stack>
      </form>
    </AuthLayout>
  );
}
