import { afterEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  signUp: vi.fn(),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: { signUp: mocks.signUp },
  },
}));

import { authService } from "@/modules/auth/services/auth.service";

describe("auth signup profile optionality", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });
  it("creates an account with an empty display name when the person skips profile details", async () => {
    vi.stubGlobal("window", { location: { origin: "https://vitalis.test" } });
    mocks.signUp.mockResolvedValue({ data: { user: { id: "member-1" }, session: null }, error: null });

    await authService.signUp("member@example.test", "secure-password", "");

    expect(mocks.signUp).toHaveBeenCalledWith({
      email: "member@example.test",
      password: "secure-password",
      options: {
        emailRedirectTo: expect.any(String),
        data: { display_name: "" },
      },
    });
  });
});
