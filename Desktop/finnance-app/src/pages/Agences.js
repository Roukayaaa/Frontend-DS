import React from 'react';
import Agences from '../components/Agences';

function AgencesPage() {
  return (
    <div className="AgencesPage d-flex justify-content-center align-items-center" style={{minHeight: '50vh'}}>
      <Agences />
    </div>
  );
}

export default AgencesPage;