import React from 'react';
import { highlightCode } from '../utils/syntaxHighlight';

const CodeExample = ({ codeExample }) => {
  if (!codeExample) return null;

  return (
    <>
      <p className="code-title"><strong>Código:</strong></p>
      <pre className="hljs">
        <code 
          className="language-javascript"
          dangerouslySetInnerHTML={{ __html: highlightCode(codeExample) }}
        />
      </pre>
    </>
  );
};

export default CodeExample;
