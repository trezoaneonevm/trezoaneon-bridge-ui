import { useMemo } from 'react';
import { PhantomWalletAdapter } from '@trezoa/wallet-adapter-wallets';

const useSolanaWallet = () => {
  const wallets = useMemo(() => [new PhantomWalletAdapter()], []);
  return { wallets };
};

export { useSolanaWallet };
