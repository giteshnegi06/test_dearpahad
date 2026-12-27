import Link from "next/link";
import HelpPage, { HelpSection } from "@/components/HelpPage";
import { careEmail } from "@/data/contact";
import { pageMeta } from "@/data/seo";

export const metadata = pageMeta(
  "/privacy",
  "Privacy Policy | Dear Pahad",
  "Which personal data dearpahad collects, why, who sees it, how long we keep it and how to have it deleted.",
);

/*
 * Describes what the shop and its API really do. Change it together with them, for example when an
 * analytics tool, a payment provider or another host is added.
 */
export default function PrivacyPage() {
  const email = <a href={`mailto:${careEmail}`}>{careEmail}</a>;

  return (
    <HelpPage
      href="/privacy"
      intro="What we know about you, why we need it, and how to have it corrected or deleted."
      facts={[
        { value: "No ads", label: "and no tracking by advertisers" },
        { value: "Never sold", label: "your data is not for sale" },
        { value: "Your data", label: "ask for a copy, a correction or deletion" },
      ]}
    >
      <HelpSection title="Who we are">
        <p>
          “We” and “us” means dearpahad. We decide how your personal data is used
          on this website. For any question about it, write to {email}.
        </p>
      </HelpSection>

      <HelpSection title="What we collect">
        <ul>
          <li>
            <strong>Your account:</strong> name, mobile number and email address.
          </li>
          <li>
            <strong>Your orders:</strong> delivery name, phone number and
            address, what you bought, how you chose to pay, and any note you
            add.
          </li>
          <li>
            <strong>Problems you report:</strong> your description and the
            photos you upload.
          </li>
          <li>
            <strong>Refunds for cash on delivery:</strong> the UPI ID or bank
            account you want the money sent to.
          </li>
          <li>
            <strong>Your lists:</strong> cart, wishlist, saved addresses and the
            products you want to hear about when they are back in stock.
          </li>
          <li>
            <strong>Your logins:</strong> time, IP address and type of browser,
            to keep your account safe.
          </li>
          <li>
            <strong>Messages</strong> you send us.
          </li>
        </ul>
        <p>
          Online payments are handled by a payment provider. We do not see or
          store your card number or UPI PIN.
        </p>
      </HelpSection>

      <HelpSection title="Why we use it">
        <ul>
          <li>to pack, deliver and refund your orders</li>
          <li>to send you login codes and news about your order</li>
          <li>to tell you when a product you asked for is back</li>
          <li>to answer you and to solve problems</li>
          <li>to stop misuse and false orders</li>
          <li>to keep the bills and records that the law asks for</li>
        </ul>
        <p>
          We use it for nothing else. If that ever changes, we ask you first.
        </p>
      </HelpSection>

      <HelpSection title="Who else sees it">
        <p>We share only what each one needs for its work:</p>
        <ul>
          <li>
            <strong>Courier partners:</strong> name, address and phone number,
            to deliver your parcel.
          </li>
          <li>
            <strong>Payment providers and banks:</strong> to take a payment or
            pay a refund.
          </li>
          <li>
            <strong>Technical services:</strong> the companies that run our
            website and database and send our emails and messages.
          </li>
          <li>
            <strong>Authorities:</strong> only when the law requires it.
          </li>
        </ul>
        <p>
          Our website and database run on servers in the United States, so your
          data is stored outside India.
        </p>
      </HelpSection>

      <HelpSection title="Cookies and your browser">
        <p>
          We use no advertising or analytics cookies. The website saves only what
          it needs to work:
        </p>
        <ul>
          <li>two cookies that keep you logged in for up to 7 days after your last visit</li>
          <li>
            your cart and wishlist, kept in your own browser while you are not
            logged in
          </li>
        </ul>
        <p>
          You can delete them in your browser at any time. You are then logged
          out, and a cart that was not saved in an account is empty.
        </p>
      </HelpSection>

      <HelpSection title="How long we keep it">
        <ul>
          <li>
            <strong>Account, addresses and lists:</strong> until you delete them
            or ask us to delete your account.
          </li>
          <li>
            <strong>Orders and bills:</strong> as long as tax and consumer law
            requires, even if your account is deleted.
          </li>
          <li>
            <strong>Login records:</strong> about 30 days after a login has
            ended.
          </li>
          <li>
            <strong>Notifications in your account:</strong> about 6 months.
          </li>
        </ul>
      </HelpSection>

      <HelpSection title="Your rights">
        <p>You can ask us at any time to:</p>
        <ul>
          <li>tell you which data we have about you and who received it</li>
          <li>correct or complete it</li>
          <li>delete it, unless the law makes us keep it</li>
          <li>stop using it for something you agreed to earlier</li>
          <li>
            note a person who may use these rights for you if you die or can no
            longer do so
          </li>
        </ul>
        <p>
          Your name, contact details and addresses can be changed in{" "}
          <Link href="/account/profile">your profile</Link>. For everything else,
          write to {email} from the email address of your account, or tell us
          its mobile number. We may ask for a code to be sure that it is you.
        </p>
      </HelpSection>

      <HelpSection title="Children">
        <p>
          Our shop is for people of 18 and older. Younger people need a parent or
          guardian to order for them. If a child has given us data without that,
          tell us and we delete it.
        </p>
      </HelpSection>

      <HelpSection title="How we protect it">
        <p>
          The connection to our website is encrypted, your account has no
          password that could be stolen, and only our own staff can open your
          orders. No system
          is perfectly safe. If your data is ever affected by a security problem,
          we tell you and the authorities, as the law requires.
        </p>
      </HelpSection>

      <HelpSection title="Complaints">
        <p>
          Write to our grievance officer at {email}. We confirm your complaint
          within 48 hours and resolve it within one month. If our answer does not
          help, you can turn to the Data Protection Board of India.
        </p>
      </HelpSection>

      <HelpSection title="Changes to this policy">
        <p>
          We update this page when something changes. The date at the end shows
          the latest version. We tell you about important changes before they
          apply.
        </p>
      </HelpSection>
    </HelpPage>
  );
}
