import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";

export function HomeAuthControls() {
  return <Suspense fallback={<span className="size-11" aria-hidden="true"/>}>
    <Show when="signed-out">
      <SignInButton><Button variant="text" className="px-2 sm:px-4">Sign in</Button></SignInButton>
      <SignUpButton><Button className="px-2 sm:px-4">Sign up</Button></SignUpButton>
    </Show>
    <Show when="signed-in">
      <UserButton appearance={{ elements: { avatarBox: "size-11 sm:size-[54px]" } }}/>
    </Show>
  </Suspense>;
}
