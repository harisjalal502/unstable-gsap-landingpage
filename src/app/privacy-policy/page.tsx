import { CSSProperties } from "react";
import { Metadata } from "next";
import Container from "@/src/components/Container";

const containerStyle: CSSProperties = {
  padding: "3rem 0", // Extra top padding added
  margin: "5rem auto",
  maxWidth: "850px",
  fontFamily: "Arial, sans-serif",
  lineHeight: 1.6,
};

const titleStyle: CSSProperties = {
  textAlign: "center",
  fontSize: "3rem",
  fontWeight: "900",
  marginBottom: "0.5rem",
};

const subtitleStyle: CSSProperties = {
  textAlign: "center",
  fontStyle: "italic",
  marginBottom: "2rem",
};

const header2Style: CSSProperties = {
  fontSize: "2.25rem",
  fontWeight: "700",
  marginTop: "2rem",
  marginBottom: "1rem",
};

const header3Style: CSSProperties = {
  fontSize: "1.75rem",
  fontWeight: "700",
  marginTop: "1.5rem",
  marginBottom: "1rem",
};

const tableCellStyle: CSSProperties = {
  border: "1px solid #ddd",
  padding: "8px",
  verticalAlign: "top",
};

export const metadata: Metadata = {
  title: "Privacy Policy",
};

const PrivacyPolicy = () => {
  return (
    <Container>
      <div style={containerStyle}>
        <h1 style={titleStyle}>Privacy Policy</h1>
        <p style={subtitleStyle}>Last updated March 28, 2025</p>

        <p>
          This Privacy Notice for <strong>UnstableML</strong> (
          <em>"we," "us," or "our"</em>), describes how and why we might access,
          collect, store, use, and/or share (<em>"process"</em>) your personal
          information when you use our services (<em>"Services"</em>), including
          when you:
        </p>
        <ul>
          <li>
            Visit our website at{" "}
            <a
              href="https://unstableml.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://unstableml.com
            </a>
            , or any website of ours that links to this Privacy Notice
          </li>
          <li>
            Engage with us in other related ways, including any sales,
            marketing, or events
          </li>
        </ul>
        <p>
          <strong>Questions or concerns?</strong> Reading this Privacy Notice
          will help you understand your privacy rights and choices. We are
          responsible for making decisions about how your personal information
          is processed. If you do not agree with our policies and practices,
          please do not use our Services. If you still have any questions or
          concerns, please contact us at{" "}
          <a href="mailto:support@unstableml.com" style={{ color: "#007bff" }}>
            support@unstableml.com
          </a>
          .
        </p>

        <h2 style={header2Style}>Summary of Key Points</h2>
        <p>
          This summary provides key points from our Privacy Notice, but you can
          find out more details about any of these topics by clicking the link
          following each key point or by using our table of contents below to
          find the section you are looking for.
        </p>
        <ul>
          <li>
            <strong>What personal information do we process?</strong> When you
            visit, use, or navigate our Services, we may process personal
            information depending on how you interact with us and the Services,
            the choices you make, and the products and features you use.{" "}
            <em>Learn more about personal information you disclose to us.</em>
          </li>
          <li>
            <strong>Do we process any sensitive personal information?</strong>{" "}
            Some of the information may be considered "special" or "sensitive"
            in certain jurisdictions, for example your racial or ethnic origins,
            sexual orientation, and religious beliefs. We do not process
            sensitive personal information.
          </li>
          <li>
            <strong>Do we collect any information from third parties?</strong>{" "}
            We do not collect any information from third parties.
          </li>
          <li>
            <strong>How do we process your information?</strong> We process your
            information to provide, improve, and administer our Services,
            communicate with you, for security and fraud prevention, and to
            comply with law. We may also process your information for other
            purposes with your consent.{" "}
            <em>Learn more about how we process your information.</em>
          </li>
          <li>
            <strong>
              In what situations and with which parties do we share personal
              information?
            </strong>{" "}
            We may share information in specific situations and with specific
            third parties.{" "}
            <em>
              Learn more about when and with whom we share your personal
              information.
            </em>
          </li>
          <li>
            <strong>How do we keep your information safe?</strong> We have
            adequate organizational and technical processes and procedures in
            place to protect your personal information. However, no electronic
            transmission over the internet or information storage technology can
            be guaranteed to be 100% secure, so we cannot promise or guarantee
            that hackers, cybercriminals, or other unauthorized third parties
            will not be able to defeat our security and improperly collect,
            access, steal, or modify your information.{" "}
            <em>Learn more about how we keep your information safe.</em>
          </li>
          <li>
            <strong>What are your rights?</strong> Depending on where you are
            located geographically, the applicable privacy law may mean you have
            certain rights regarding your personal information.{" "}
            <em>Learn more about your privacy rights.</em>
          </li>
          <li>
            <strong>How do you exercise your rights?</strong> The easiest way to
            exercise your rights is by submitting a data subject access request,
            or by contacting us. We will consider and act upon any request in
            accordance with applicable data protection laws.
          </li>
        </ul>
        <p>
          Want to learn more about what we do with any information we collect?
          Review the Privacy Notice in full.
        </p>

        <h2 style={header2Style}>Table of Contents</h2>
        <ol style={{ paddingLeft: "1.25rem" }}>
          <li>WHAT INFORMATION DO WE COLLECT?</li>
          <li>HOW DO WE PROCESS YOUR INFORMATION?</li>
          <li>
            WHAT LEGAL BASES DO WE RELY ON TO PROCESS YOUR PERSONAL INFORMATION?
          </li>
          <li>WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION?</li>
          <li>DO WE USE COOKIES AND OTHER TRACKING TECHNOLOGIES?</li>
          <li>DO WE OFFER ARTIFICIAL INTELLIGENCE-BASED PRODUCTS?</li>
          <li>HOW DO WE HANDLE YOUR SOCIAL LOGINS?</li>
          <li>HOW LONG DO WE KEEP YOUR INFORMATION?</li>
          <li>HOW DO WE KEEP YOUR INFORMATION SAFE?</li>
          <li>DO WE COLLECT INFORMATION FROM MINORS?</li>
          <li>WHAT ARE YOUR PRIVACY RIGHTS?</li>
          <li>CONTROLS FOR DO-NOT-TRACK FEATURES</li>
          <li>DO UNITED STATES RESIDENTS HAVE SPECIFIC PRIVACY RIGHTS?</li>
          <li>DO OTHER REGIONS HAVE SPECIFIC PRIVACY RIGHTS?</li>
          <li>DO WE MAKE UPDATES TO THIS NOTICE?</li>
          <li>HOW CAN YOU CONTACT US ABOUT THIS NOTICE?</li>
          <li>
            HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA WE COLLECT FROM YOU?
          </li>
        </ol>

        <h2 style={header2Style}>1. WHAT INFORMATION DO WE COLLECT?</h2>
        <h3 style={header3Style}>Personal information you disclose to us</h3>
        <p>
          <strong>In Short:</strong> We collect personal information that you
          provide to us.
        </p>
        <p>
          We collect personal information that you voluntarily provide to us
          when you register on the Services, express an interest in obtaining
          information about us or our products and Services, when you
          participate in activities on the Services, or otherwise when you
          contact us.
        </p>
        <p>
          <strong>Personal Information Provided by You.</strong> The personal
          information that we collect depends on the context of your
          interactions with us and the Services, the choices you make, and the
          products and features you use. The personal information we collect may
          include the following:
        </p>
        <ul>
          <li>Names</li>
          <li>Email addresses</li>
          <li>Phone numbers</li>
          <li>Billing addresses</li>
          <li>Debit/credit card numbers</li>
        </ul>
        <p>
          <strong>Sensitive Information.</strong> We do not process sensitive
          information.
        </p>
        <p>
          <strong>Payment Data.</strong> We may collect data necessary to
          process your payment if you choose to make purchases, such as your
          payment instrument number, and the security code associated with your
          payment instrument. All payment data is handled and stored by Stripe.{" "}
          <a
            href="http://stripe.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Stripe&apos;s Privacy Notice
          </a>
          .
        </p>
        <p>
          <strong>Social Media Login Data.</strong> We may provide you with the
          option to register with us using your existing social media account
          details, like your Facebook, X, or other social media account. If you
          choose to register in this way, we will collect certain profile
          information about you from the social media provider, as described in
          the section called <em>"HOW DO WE HANDLE YOUR SOCIAL LOGINS?"</em>{" "}
          below.
        </p>
        <p>
          All personal information that you provide to us must be true,
          complete, and accurate, and you must notify us of any changes to such
          personal information.
        </p>

        <h3 style={header3Style}>Information automatically collected</h3>
        <p>
          <strong>In Short:</strong> Some information — such as your Internet
          Protocol (IP) address and/or browser and device characteristics — is
          collected automatically when you visit our Services.
        </p>
        <p>
          We automatically collect certain information when you visit, use, or
          navigate the Services. This information does not reveal your specific
          identity (like your name or contact information) but may include
          device and usage information, such as your IP address, browser and
          device characteristics, operating system, language preferences,
          referring URLs, device name, country, location, and other technical
          information. This information is primarily needed to maintain the
          security and operation of our Services, and for our internal analytics
          and reporting purposes.
        </p>
        <p>The information we collect includes:</p>
        <ul>
          <li>
            <strong>Log and Usage Data.</strong> Service-related, diagnostic,
            usage, and performance information our servers automatically collect
            when you access or use our Services, which we record in log files
            (e.g., IP address, browser type, pages viewed, date/time stamps,
            device event information, etc.).
          </li>
          <li>
            <strong>Device Data.</strong> Information about your computer,
            phone, tablet, or other device you use to access the Services (e.g.,
            IP address, device/application IDs, location, browser type, ISP,
            operating system, system configuration).
          </li>
          <li>
            <strong>Location Data.</strong> Information about your device&apos;s
            location (precise or imprecise). How much information we collect
            depends on the device you use and its settings. You can opt out of
            allowing us to collect this information, but doing so may affect
            your ability to use certain features.
          </li>
          <li>
            <strong>Google API.</strong> Our use of information received from
            Google APIs will adhere to the Google API Services User Data Policy,
            including the Limited Use requirements.
          </li>
        </ul>

        <h2 style={header2Style}>2. HOW DO WE PROCESS YOUR INFORMATION?</h2>
        <p>
          <strong>In Short:</strong> We process your information to provide,
          improve, and administer our Services, communicate with you, for
          security and fraud prevention, and to comply with law. We may also
          process your information for other purposes with your consent.
        </p>
        <p>
          We process your personal information for a variety of reasons,
          including:
        </p>
        <ul>
          <li>
            <strong>Account creation and authentication:</strong> To facilitate
            account creation and authentication and otherwise manage user
            accounts.
          </li>
          <li>
            <strong>Respond to inquiries / user support:</strong> To respond to
            your inquiries and solve any potential issues you might have.
          </li>
          <li>
            <strong>Request feedback:</strong> To request feedback and to
            contact you about your use of our Services.
          </li>
          <li>
            <strong>Marketing and promotional communications:</strong> To send
            you marketing and promotional communications, in accordance with
            your preferences.
          </li>
          <li>
            <strong>Deliver targeted advertising:</strong> To develop and
            display personalized content and advertising tailored to your
            interests, location, etc.
          </li>
          <li>
            <strong>Protect our Services:</strong> To keep our Services safe and
            secure, including fraud monitoring and prevention.
          </li>
          <li>
            <strong>Identify usage trends:</strong> To better understand how our
            Services are being used and improve them.
          </li>
          <li>
            <strong>Determine effectiveness of campaigns:</strong> To better
            understand how to provide marketing and promotional campaigns that
            are most relevant to you.
          </li>
          <li>
            <strong>Vital interests:</strong> To save or protect an individual’s
            vital interest (e.g., to prevent harm).
          </li>
          <li>
            <strong>Authentication:</strong> We require user phone numbers for
            account creation solely to prevent duplicate or spam accounts. Phone
            numbers may be used in the future for account or billing
            communications.
          </li>
        </ul>

        <h2 style={header2Style}>
          3. WHAT LEGAL BASES DO WE RELY ON TO PROCESS YOUR INFORMATION?
        </h2>
        <p>
          <strong>In Short:</strong> We only process your personal information
          when we believe it is necessary and we have a valid legal reason
          (i.e., legal basis) to do so under applicable law, like with your
          consent, to comply with laws, to provide you with services to enter
          into or fulfill our contractual obligations, to protect your rights,
          or to fulfill our legitimate business interests.
        </p>
        <p>
          <strong>If you are located in the EU or UK,</strong> this section
          applies to you under the GDPR and UK GDPR. We rely on the following
          legal bases:
        </p>
        <ul>
          <li>
            <strong>Consent:</strong> You have given us permission to use your
            personal information for a specific purpose. You can withdraw your
            consent at any time.
          </li>
          <li>
            <strong>Performance of a Contract:</strong> We process your personal
            information when necessary to fulfill our contractual obligations to
            you.
          </li>
          <li>
            <strong>Legitimate Interests:</strong> We process your information
            when it is reasonably necessary to achieve our legitimate business
            interests and those interests do not outweigh your interests and
            fundamental rights and freedoms.
          </li>
          <li>
            <strong>Legal Obligations:</strong> We process your information
            where we believe it is necessary for compliance with our legal
            obligations.
          </li>
          <li>
            <strong>Vital Interests:</strong> We process your information when
            necessary to protect your vital interests or those of a third party.
          </li>
        </ul>
        <p>
          <strong>If you are located in Canada,</strong> we may process your
          information if you have given us specific permission (express consent)
          or where your permission can be inferred (implied consent). In some
          exceptional cases, we may be legally permitted to process your
          information without your consent.
        </p>

        <h2 style={header2Style}>
          4. WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION?
        </h2>
        <p>
          <strong>In Short:</strong> We may share information in specific
          situations described in this section and/or with the following third
          parties.
        </p>
        <p>
          We may need to share your personal information in the following
          situation:
        </p>
        <ul>
          <li>
            <strong>Business Transfers:</strong> We may share or transfer your
            information in connection with, or during negotiations of, any
            merger, sale of company assets, financing, or acquisition of all or
            a portion of our business to another company.
          </li>
        </ul>

        <h2 style={header2Style}>
          5. DO WE USE COOKIES AND OTHER TRACKING TECHNOLOGIES?
        </h2>
        <p>
          <strong>In Short:</strong> We may use cookies and other tracking
          technologies to collect and store your information.
        </p>
        <p>
          We may use cookies and similar tracking technologies (like web beacons
          and pixels) to gather information when you interact with our Services.
          Some online tracking technologies help us maintain the security of our
          Services and your account, prevent crashes, fix bugs, save your
          preferences, and assist with basic site functions.
        </p>
        <p>
          We also permit third parties and service providers to use online
          tracking technologies on our Services for analytics and advertising.
          To the extent these online tracking technologies are deemed a
          &quot;sale&quot;/&quot;sharing&quot; under applicable US state laws,
          you can opt out by submitting a request as described in{" "}
          <em>
            &quot;DO UNITED STATES RESIDENTS HAVE SPECIFIC PRIVACY RIGHTS?&quot;
          </em>
        </p>
        <p>
          <strong>Google Analytics:</strong> We may share your information with
          Google Analytics to track and analyze the use of the Services. To opt
          out of Google Analytics, visit{" "}
          <a
            href="https://tools.google.com/dlpage/gaoptout"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://tools.google.com/dlpage/gaoptout
          </a>
          . You can also opt out through{" "}
          <a
            href="http://optout.networkadvertising.org/"
            target="_blank"
            rel="noopener noreferrer"
          >
            http://optout.networkadvertising.org/
          </a>{" "}
          and{" "}
          <a
            href="http://www.networkadvertising.org/mobile-choice"
            target="_blank"
            rel="noopener noreferrer"
          >
            http://www.networkadvertising.org/mobile-choice
          </a>
          .
        </p>

        <h2 style={header2Style}>
          6. DO WE OFFER ARTIFICIAL INTELLIGENCE-BASED PRODUCTS?
        </h2>
        <p>
          <strong>In Short:</strong> We offer products, features, or tools
          powered by artificial intelligence, machine learning, or similar
          technologies.
        </p>
        <p>
          As part of our Services, we offer products, features, or tools powered
          by AI. These tools are designed to enhance your experience and provide
          you with innovative solutions. The terms in this Privacy Notice govern
          your use of the AI Products.
        </p>
        <p>
          <strong>Use of AI Technologies:</strong> We provide AI Products
          through third-party service providers (e.g., OpenAI, Black Forest
          Labs, Ideogram, fal.ai, DeepSeek). Your input, output, and personal
          information will be shared with these providers as necessary to enable
          your use of our AI Products.
        </p>
        <p>
          <strong>Our AI Products:</strong> These may include:
        </p>
        <ul>
          <li>Video generation</li>
          <li>Image generation</li>
          <li>AI automation</li>
        </ul>
        <p>
          <strong>Data Processing with AI:</strong> All personal information
          processed using our AI Products is handled according to this Privacy
          Notice and our agreements with third parties.
        </p>

        <h2 style={header2Style}>7. HOW DO WE HANDLE YOUR SOCIAL LOGINS?</h2>
        <p>
          <strong>In Short:</strong> If you choose to register or log in to our
          Services using a social media account, we may have access to certain
          information about you.
        </p>
        <p>
          Our Services offer you the ability to register and log in using your
          third-party social media account details (like Facebook or X). Where
          you choose to do this, we will receive certain profile information
          about you from your social media provider, which may include your
          name, email address, friends list, profile picture, and other
          information you choose to make public.
        </p>
        <p>
          We will use the information we receive only for the purposes described
          in this Privacy Notice or as otherwise made clear to you. We do not
          control how your personal information is used by your social media
          provider; please review their privacy notices for details.
        </p>

        <h2 style={header2Style}>8. HOW LONG DO WE KEEP YOUR INFORMATION?</h2>
        <p>
          <strong>In Short:</strong> We keep your information for as long as
          necessary to fulfill the purposes outlined in this Privacy Notice
          unless otherwise required by law.
        </p>
        <p>
          We only keep your personal information for as long as it is necessary
          for the purposes set out in this Privacy Notice, unless a longer
          retention period is required or permitted by law. No purpose in this
          notice will require us keeping your personal information for longer
          than the period of time in which users have an account with us.
        </p>

        <h2 style={header2Style}>9. HOW DO WE KEEP YOUR INFORMATION SAFE?</h2>
        <p>
          <strong>In Short:</strong> We aim to protect your personal information
          through a system of organizational and technical security measures.
        </p>
        <p>
          We have implemented appropriate and reasonable technical and
          organizational security measures designed to protect the security of
          any personal information we process. However, despite our safeguards,
          no electronic transmission or storage technology can be guaranteed
          100% secure. You should only access the Services within a secure
          environment.
        </p>

        <h2 style={header2Style}>10. DO WE COLLECT INFORMATION FROM MINORS?</h2>
        <p>
          <strong>In Short:</strong> We do not knowingly collect data from or
          market to children under 18 years of age.
        </p>
        <p>
          We do not knowingly collect, solicit data from, or market to children
          under 18 years of age. By using the Services, you represent that you
          are at least 18. If we learn that personal information from users less
          than 18 years of age has been collected, we will delete such data as
          soon as reasonably practicable.
        </p>

        <h2 style={header2Style}>11. WHAT ARE YOUR PRIVACY RIGHTS?</h2>
        <p>
          <strong>In Short:</strong> Depending on your state of residence in the
          US or in some regions, such as the European Economic Area (EEA),
          United Kingdom (UK), Switzerland, and Canada, you have rights that
          allow you greater access to and control over your personal
          information.
        </p>
        <p>
          These rights may include the right to request access to your personal
          information, request correction or deletion, restrict or object to the
          processing of your personal information, and, if applicable, data
          portability. You can exercise these rights by contacting us.
        </p>
        <p>
          <strong>Withdrawing your consent:</strong> If we are relying on your
          consent to process your personal information, you have the right to
          withdraw your consent at any time. This will not affect processing
          carried out before the withdrawal.
        </p>
        <p>
          <strong>Opting out of marketing communications:</strong> You can
          unsubscribe from our marketing emails at any time. However, we may
          still communicate with you regarding service updates or other
          non-marketing purposes.
        </p>
        <p>
          <strong>Account Information:</strong> If you would like to review or
          change the information in your account or terminate your account, you
          can contact us directly.
        </p>

        <h2 style={header2Style}>12. CONTROLS FOR DO-NOT-TRACK FEATURES</h2>
        <p>
          Most web browsers and some mobile operating systems include a
          Do-Not-Track (DNT) feature or setting. Currently, no uniform standard
          for recognizing and implementing DNT signals has been finalized.
          Therefore, we do not respond to DNT browser signals or any other
          mechanism that automatically communicates your choice not to be
          tracked online.
        </p>

        <h2 style={header2Style}>
          13. DO UNITED STATES RESIDENTS HAVE SPECIFIC PRIVACY RIGHTS?
        </h2>
        <p>
          <strong>In Short:</strong> If you are a resident of certain US states,
          you may have specific rights regarding your personal information.
        </p>
        <p>
          These rights may include the right to request access to the personal
          information we maintain about you, request details about how we have
          processed it, correct inaccuracies, obtain a copy, or delete your
          personal information. More information is provided below.
        </p>

        <h3 style={header3Style}>
          Categories of Personal Information We Collect
        </h3>
        <p>
          We have collected the following categories of personal information in
          the past twelve (12) months:
        </p>
        <table
          style={{
            borderCollapse: "collapse",
            width: "100%",
            margin: "1rem 0",
            border: "1px solid #ddd",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#f7f7f7" }}>
              <th style={tableCellStyle}>Category</th>
              <th style={tableCellStyle}>Examples</th>
              <th style={tableCellStyle}>Collected</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={tableCellStyle}>A. Identifiers</td>
              <td style={tableCellStyle}>
                Contact details (real name, alias, postal address, telephone or
                mobile number, unique personal identifier, IP address, email
                address, account name)
              </td>
              <td style={tableCellStyle}>YES</td>
            </tr>
            <tr>
              <td style={tableCellStyle}>
                B. Personal information as defined in the California Customer
                Records statute
              </td>
              <td style={tableCellStyle}>
                Name, contact information, education, employment, employment
                history, and financial information
              </td>
              <td style={tableCellStyle}>YES</td>
            </tr>
            <tr>
              <td style={tableCellStyle}>
                C. Protected classification characteristics under state or
                federal law
              </td>
              <td style={tableCellStyle}>
                Gender, age, date of birth, race and ethnicity, national origin,
                marital status, other demographic data
              </td>
              <td style={tableCellStyle}>NO</td>
            </tr>
            <tr>
              <td style={tableCellStyle}>D. Commercial information</td>
              <td style={tableCellStyle}>
                Transaction information, purchase history, financial details,
                payment information
              </td>
              <td style={tableCellStyle}>NO</td>
            </tr>
            <tr>
              <td style={tableCellStyle}>E. Biometric information</td>
              <td style={tableCellStyle}>Fingerprints and voiceprints</td>
              <td style={tableCellStyle}>NO</td>
            </tr>
            <tr>
              <td style={tableCellStyle}>
                F. Internet or other similar network activity
              </td>
              <td style={tableCellStyle}>
                Browsing history, search history, online behavior, interest
                data, and interactions with our and other websites,
                applications, systems, and advertisements
              </td>
              <td style={tableCellStyle}>NO</td>
            </tr>
            <tr>
              <td style={tableCellStyle}>G. Geolocation data</td>
              <td style={tableCellStyle}>Device location</td>
              <td style={tableCellStyle}>NO</td>
            </tr>
            <tr>
              <td style={tableCellStyle}>
                H. Audio, electronic, sensory, or similar information
              </td>
              <td style={tableCellStyle}>
                Images and audio, video or call recordings created in connection
                with our business activities
              </td>
              <td style={tableCellStyle}>YES</td>
            </tr>
            <tr>
              <td style={tableCellStyle}>
                I. Professional or employment-related information
              </td>
              <td style={tableCellStyle}>
                Business contact details to provide Services at a business
                level, job title, work history, and professional qualifications
                (if you apply for a job)
              </td>
              <td style={tableCellStyle}>NO</td>
            </tr>
            <tr>
              <td style={tableCellStyle}>J. Education Information</td>
              <td style={tableCellStyle}>
                Student records and directory information
              </td>
              <td style={tableCellStyle}>NO</td>
            </tr>
            <tr>
              <td style={tableCellStyle}>
                K. Inferences drawn from collected personal information
              </td>
              <td style={tableCellStyle}>
                Inferences drawn from any of the collected personal information
                listed above to create a profile or summary about, for example,
                an individual’s preferences and characteristics
              </td>
              <td style={tableCellStyle}>NO</td>
            </tr>
            <tr>
              <td style={tableCellStyle}>L. Sensitive personal Information</td>
              <td style={tableCellStyle} />
              <td style={tableCellStyle}>NO</td>
            </tr>
          </tbody>
        </table>
        <p>
          We may also collect other personal information outside of these
          categories through instances where you interact with us in person,
          online, or by phone or mail.
        </p>

        <p>
          <strong>How We Use and Share Personal Information:</strong> See{" "}
          <em>"HOW DO WE PROCESS YOUR INFORMATION?"</em> and{" "}
          <em>"WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION?"</em>
        </p>
        <p>
          We have not disclosed, sold, or shared any personal information to
          third parties for a business or commercial purpose in the preceding
          twelve (12) months. We will not sell or share personal information in
          the future belonging to website visitors, users, and other consumers.
        </p>

        <p>
          <strong>Your Rights:</strong> You have rights under certain US state
          data protection laws. However, these rights are not absolute, and in
          certain cases, we may decline your request as permitted by law. These
          rights may include:
        </p>
        <ul>
          <li>
            Right to know whether or not we are processing your personal data
          </li>
          <li>Right to access your personal data</li>
          <li>Right to correct inaccuracies in your personal data</li>
          <li>Right to request the deletion of your personal data</li>
          <li>
            Right to obtain a copy of the personal data you previously shared
            with us
          </li>
          <li>Right to non-discrimination for exercising your rights</li>
          <li>
            Right to opt out of the processing of your personal data if it is
            used for targeted advertising, sale, or profiling in furtherance of
            decisions that produce legal or similarly significant effects
          </li>
        </ul>

        <h3 style={header3Style}>How to Exercise Your Rights</h3>
        <p>
          To exercise these rights, you can contact us by submitting a data
          subject access request, by emailing us at{" "}
          <a href="mailto:support@unstableml.com" style={{ color: "#007bff" }}>
            support@unstableml.com
          </a>
          , or by referring to the contact details at the bottom of this
          document. Under certain US state data protection laws, you can
          designate an authorized agent to make a request on your behalf.
        </p>
        <p>
          If we decline to take action regarding your request, you may appeal
          our decision by emailing us. If your appeal is denied, you may submit
          a complaint to your state attorney general.
        </p>
        <p>
          <strong>California "Shine The Light" Law:</strong> California
          residents may request and obtain information about categories of
          personal information (if any) we disclosed to third parties for direct
          marketing purposes once a year and free of charge. Submit your request
          in writing using the contact details below.
        </p>

        <h2 style={header2Style}>
          14. DO OTHER REGIONS HAVE SPECIFIC PRIVACY RIGHTS?
        </h2>
        <p>
          <strong>In Short:</strong> You may have additional rights based on the
          country you reside in.
        </p>
        <h3 style={header3Style}>Australia and New Zealand</h3>
        <p>
          We collect and process your personal information under the obligations
          and conditions set by Australia&apos;s Privacy Act 1988 and New
          Zealand&apos;s Privacy Act 2020.
        </p>
        <p>
          If you do not wish to provide the personal information necessary to
          fulfill the applicable purpose, it may affect our ability to offer you
          the products or services that you want, respond to or help with your
          requests, manage your account, or confirm your identity.
        </p>
        <p>
          You have the right to request access to or correction of your personal
          information. If you believe we are unlawfully processing your personal
          information, you have the right to submit a complaint to the Office of
          the Australian Information Commissioner or the New Zealand Privacy
          Commissioner.
        </p>
        <h3 style={header3Style}>Republic of South Africa</h3>
        <p>
          You have the right to request access to or correction of your personal
          information. If you are unsatisfied with how we address your complaint
          regarding our processing of personal information, you can contact:
        </p>
        <p>
          <strong>The Information Regulator (South Africa)</strong>
          <br />
          General enquiries:{" "}
          <a href="mailto:enquiries@inforegulator.org.za">
            enquiries@inforegulator.org.za
          </a>
          <br />
          Complaints (complete POPIA/PAIA form 5):{" "}
          <a href="mailto:PAIAComplaints@inforegulator.org.za">
            PAIAComplaints@inforegulator.org.za
          </a>{" "}
          &amp;{" "}
          <a href="mailto:POPIAComplaints@inforegulator.org.za">
            POPIAComplaints@inforegulator.org.za
          </a>
        </p>

        <h2 style={header2Style}>15. DO WE MAKE UPDATES TO THIS NOTICE?</h2>
        <p>
          <strong>In Short:</strong> Yes, we will update this notice as
          necessary to stay compliant with relevant laws.
        </p>
        <p>
          We may update this Privacy Notice from time to time. The updated
          version will be indicated by an updated &quot;Revised&quot; date at
          the top of this Privacy Notice. If we make material changes to this
          Privacy Notice, we may notify you either by prominently posting a
          notice of such changes or by directly sending you a notification. We
          encourage you to review this Privacy Notice frequently.
        </p>

        <h2 style={header2Style}>
          16. HOW CAN YOU CONTACT US ABOUT THIS NOTICE?
        </h2>
        <p>
          If you have questions or comments about this notice, you may email us
          at{" "}
          <a href="mailto:support@unstableml.com" style={{ color: "#007bff" }}>
            support@unstableml.com
          </a>{" "}
          or contact us by post at:
        </p>
        <address style={{ whiteSpace: "pre-line" }}>
          UnstableML
          {"\n"}20200 Lucille Ave Apt 120
          {"\n"}Cupertino, CA 95014
          {"\n"}United States
        </address>

        <h2 style={header2Style}>
          17. HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA WE COLLECT FROM
          YOU?
        </h2>
        <p>
          Based on the applicable laws of your country or state of residence in
          the US, you may have the right to request access to the personal
          information we collect from you, details about how we have processed
          it, correct inaccuracies, or delete your personal information. You may
          also have the right to withdraw your consent to our processing of your
          personal information. These rights may be limited in some
          circumstances by applicable law. To request to review, update, or
          delete your personal information, please fill out and submit a data
          subject access request or contact us at the email address provided
          above.
        </p>
      </div>
    </Container>
  );
};

export default PrivacyPolicy;
