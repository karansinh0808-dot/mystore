import React, { useState } from 'react'

export default function Text() {
  const [showText, setShowText] = useState(false);

  return (
    <div>
      <button onClick={() => setShowText(!showText)}>
        {showText ? "Hide" : "Show"}
      </button>

      {showText && (
        <p>
          This is a sample paragraph that can be shown or hidden.
        </p>
      )}
    </div>
  );

}
