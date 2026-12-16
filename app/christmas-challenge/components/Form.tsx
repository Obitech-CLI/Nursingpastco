"use client";

import { Mail, User2 } from "lucide-react";

export default function JoinForm() {
  return (
    <form>
      <label>
        <User2 />
        <input type="text" name="username" placeholder="enter a username..." />
      </label>
      <label>
        <Mail />
        <input
          type="email"
          name="email"
          placeholder="enter an email address..."
        />
      </label>
      <button type="submit">join challenge</button>
    </form>
  );
}
