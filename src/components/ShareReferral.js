import { useRef, useState } from "react";

import "../styles/ShareReferral.css";

function ShareReferral() {

  const referralLink =
    "https://gobusiness.com/referral/ABCXYZ";

  const referralCode =
    "ABCXYZ";

  const linkRef = useRef(null);
  const codeRef = useRef(null);

  const [linkCopied, setLinkCopied] =
    useState(false);

  const [codeCopied, setCodeCopied] =
    useState(false);

  const copyLink = async () => {

    await navigator.clipboard.writeText(
      referralLink
    );

    setLinkCopied(true);

    setTimeout(() => {
      setLinkCopied(false);
    }, 2000);

  };

  const copyCode = async () => {

    await navigator.clipboard.writeText(
      referralCode
    );

    setCodeCopied(true);

    setTimeout(() => {
      setCodeCopied(false);
    }, 2000);

  };

  return (

    <div className="share-card">

      <h3>
        Refer friends and earn more
      </h3>

      <div className="share-grid">

        <div>

          <label>
            YOUR REFERRAL LINK
          </label>

          <div className="copy-box">

            <input
              ref={linkRef}
              value={referralLink}
              readOnly
              onClick={() =>
                linkRef.current.select()
              }
            />

            <button onClick={copyLink}>
              {linkCopied ? "Copied ✓" : "Copy"}
            </button>

          </div>

        </div>

        <div>

          <label>
            YOUR REFERRAL CODE
          </label>

          <div className="copy-box">

            <input
              ref={codeRef}
              value={referralCode}
              readOnly
              onClick={() =>
                codeRef.current.select()
              }
            />

            <button onClick={copyCode}>
              {codeCopied ? "Copied ✓" : "Copy"}
            </button>

          </div>

        </div>

      </div>

    </div>

  );

}

export default ShareReferral;