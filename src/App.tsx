import React from 'react';

import { ClientProvider } from '@dxos/react-client';
import { useClient } from '@dxos/react-client';

const ClientStatus = () => {
  const client = useClient();

  return (
    <div>
      <h1>DXOS WASM Trap Reproduction</h1>
      <p>Client initialized: {client ? 'true' : 'false'}</p>
      <pre>{JSON.stringify(client?.toJSON(), null, 2)}</pre>
    </div>
  );
};

export const App = () => {
  return (
    <ClientProvider>
      <ClientStatus />
    </ClientProvider>
  );
};
