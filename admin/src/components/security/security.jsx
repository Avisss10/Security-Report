import React, { Suspense, lazy, useRef } from 'react';
import SecHeader from './secHeader';
import { ui } from '../../styles/ui';
const SecContent = lazy(() => import('./secContent'));

const Security = () => {
  const secContentRef = useRef();
  const handleAddSecurity = (newSecurity) => {
    if (secContentRef.current) {
      secContentRef.current.handleAddSecurity(newSecurity);
    }
  };

  return (
    <div className="space-y-6">
      <SecHeader onAddSecurity={handleAddSecurity} />
      <Suspense
        fallback={
          <div className={ui.loadingWrap}>
            <div className={ui.spinner}></div>
          </div>
        }>
        <SecContent ref={secContentRef} />
      </Suspense>
    </div>
  );
};

export default Security;
