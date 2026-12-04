import React, { Suspense, lazy, useRef } from 'react';
import CabHeader from './cabHeader';
import { ui } from '../../styles/ui';
const CabContent = lazy(() => import('./cabContent'));

const cabang = () => {
  const cabContentRef = useRef();
  const handleAddCabang = (newCabang) => {
    if (cabContentRef.current) {
      cabContentRef.current.handleAddCabang(newCabang);
    }
  };

  return (
    <div className="space-y-6">
      <CabHeader onAddCabang={handleAddCabang} />
      <Suspense
        fallback={
          <div className={ui.loadingWrap}>
            <div className={ui.spinner}></div>
          </div>
        }>
        <CabContent ref={cabContentRef} />
      </Suspense>
    </div>
  );
};

export default cabang;
