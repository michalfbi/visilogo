import React from 'react';

/* Marketing consent is always optional: no form on the site may depend on it. */
const ConsentCheckbox = ({ marketingConsent, setMarketingConsent, disabled }) => (
  <label className="check">
    <input
      type="checkbox"
      name="marketing_consent"
      checked={marketingConsent}
      onChange={(e) => setMarketingConsent(e.target.checked)}
      disabled={disabled}
    />
    <span>
      Chcę też otrzymywać od VisiLogo informacje o ofercie (opcjonalnie). Zgodę mogę cofnąć w każdej chwili.
    </span>
  </label>
);

export default ConsentCheckbox;
