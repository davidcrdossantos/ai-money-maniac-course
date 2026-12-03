import { courseConfig } from "@/lib/course-config";
import { LegalPage } from "@/components/legal-page";

export default function Refund() {
  const email = courseConfig.contactEmail;
  return (
    <LegalPage title="Refund Policy">
      <div className="mb-8 rounded-xl border border-green-800/40 bg-green-900/20 p-5">
        <p className="mb-1 text-lg font-semibold text-green-300">{courseConfig.refundDays}-day money-back guarantee</p>
        <p className="!mb-0 text-sm leading-relaxed text-gray-300">
          Not happy with the course for any reason? Email within {courseConfig.refundDays} days of purchase for a full refund. No forms
          and no conditions.
        </p>
      </div>

      <h2>How to ask for a refund</h2>
      <p>
        Email <a href={`mailto:${email}`}>{email}</a> from the address on your account. Include your order reference if you have it.
        Requests are processed within two business days, and the money usually reaches your account 5 to 10 business days after that,
        depending on your bank.
      </p>

      <h2>After a refund</h2>
      <p>Your course access is removed when the refund is processed.</p>

      <h2>Contact</h2>
      <p><a href={`mailto:${email}`}>{email}</a></p>
    </LegalPage>
  );
}
