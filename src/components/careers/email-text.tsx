import { SmartLink } from "@/components/ui/smart-link";
import type { Href } from "@/content/types";

type EmailTextProps = {
  /** A sentence that contains the address. */
  text: string;
  email: string;
  href: Href;
};

/** A sentence with an email address in it, where the address becomes the link. */
export function EmailText({ text, email, href }: EmailTextProps) {
  const at = text.indexOf(email);
  if (at === -1) return text;

  return (
    <>
      {text.slice(0, at)}
      {/* The ::after layer stretches the tap area to 44px without moving the line. */}
      <SmartLink
        href={href}
        className="relative font-medium whitespace-nowrap text-ink underline decoration-line-strong underline-offset-4 transition-colors duration-(--duration-fast) ease-out after:absolute after:inset-x-0 after:-inset-y-3 hover:text-brand hover:decoration-current"
      >
        {email}
      </SmartLink>
      {text.slice(at + email.length)}
    </>
  );
}
