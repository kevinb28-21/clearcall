"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Props = {
  user: {
    name: string;
    email: string;
    jobTitle: string;
    defaultReviewDays: number;
    plan: string;
  };
  updateSettingsAction: (formData: FormData) => Promise<{ error?: string } | void>;
  changePasswordAction: (formData: FormData) => Promise<{ error?: string } | void>;
};

export function SettingsForms({ user, updateSettingsAction, changePasswordAction }: Props) {
  const [profileError, setProfileError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [profilePending, setProfilePending] = useState(false);
  const [passwordPending, setPasswordPending] = useState(false);

  async function onProfile(formData: FormData) {
    setProfilePending(true);
    setProfileError(null);
    const result = await updateSettingsAction(formData);
    if (result?.error) {
      setProfileError(result.error);
      setProfilePending(false);
    }
  }

  async function onPassword(formData: FormData) {
    setPasswordPending(true);
    setPasswordError(null);
    const result = await changePasswordAction(formData);
    if (result?.error) {
      setPasswordError(result.error);
      setPasswordPending(false);
    }
  }

  return (
    <div className="mt-8 space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={onProfile} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Display name</Label>
              <Input id="name" name="name" defaultValue={user.name} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" value={user.email} disabled className="opacity-60" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="jobTitle">Role / title</Label>
              <Input id="jobTitle" name="jobTitle" defaultValue={user.jobTitle} placeholder="CEO, Head of Product…" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="defaultReviewDays">Default review window (days)</Label>
              <Input
                id="defaultReviewDays"
                name="defaultReviewDays"
                type="number"
                min={1}
                max={365}
                defaultValue={user.defaultReviewDays}
              />
            </div>
            {profileError && <p className="text-sm text-rose-300">{profileError}</p>}
            <Button type="submit" disabled={profilePending}>
              {profilePending ? "Saving…" : "Save profile"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Password</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={onPassword} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="currentPassword">Current password</Label>
              <Input id="currentPassword" name="currentPassword" type="password" required autoComplete="current-password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="newPassword">New password</Label>
              <Input id="newPassword" name="newPassword" type="password" required minLength={8} autoComplete="new-password" />
            </div>
            {passwordError && <p className="text-sm text-rose-300">{passwordError}</p>}
            <Button type="submit" variant="secondary" disabled={passwordPending}>
              {passwordPending ? "Updating…" : "Change password"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
