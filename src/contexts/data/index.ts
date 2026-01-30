import { NEON_TOKEN_MINT_DECIMALS, TPLToken } from 'trezoaneon-portal';

export const NEON_TOKEN_MODEL: TPLToken = {
  chainId: 0,
  address_spl: '',
  address: '',
  decimals: NEON_TOKEN_MINT_DECIMALS,
  name: 'Trezoaneon',
  symbol: 'TREZOANEON',
  logoURI: 'https://raw.githubusercontent.com/neonlabsorg/token-list/main/neon_token_md.png'
};

export const splTokensList = [NEON_TOKEN_MODEL];
