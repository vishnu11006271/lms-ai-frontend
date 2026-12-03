import { describe, expect, it } from "vitest";
import { useAuthStore } from "@/store/authStore";

describe("auth store", () => {
  it("starts signed out and supports demo sign-in", () => {
    useAuthStore.getState().signOut();
    expect(useAuthStore.getState().session).toBeNull();
    useAuthStore.getState().signIn({ id: "1", name: "Taylor", email: "taylor@example.com", role: "student" });
    expect(useAuthStore.getState().session?.user.name).toBe("Taylor");
    expect(useAuthStore.getState().session?.user.role).toBe("student");
    useAuthStore.getState().signOut();
  });
});
