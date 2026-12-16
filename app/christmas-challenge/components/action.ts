"use server";

import { supabase } from "@/app/lib/supabase/supabase";

export const JoinChallenge = async (prevState: any, formData: FormData) => {
  const username = formData.get("username") as string as string;
  const email = formData.get("username") as string as string;

  try {
    if (!username || !email) {
      return {
        err: "both username and email are required",
        ok: "",
      };
    }

    const { data: existingUser, error: existingUserError } = await supabase
      .from("nursing_users")
      .select("*")
      .eq("email", email)
      .maybeSingle();

    if (existingUserError) {
      return {
        err: "something went wrong. please check your internet connection and try again",
        ok: "",
      };
    }

    if (existingUser) {
      return {
        err: "you are already a participant",
        ok: "",
      };
    }
  } catch (err) {
    console.error(err);
    return {
      err: "server error",
      ok: "",
    };
  }
};
