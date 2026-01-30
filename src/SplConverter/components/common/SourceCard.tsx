// import { useWeb3React } from '@web3-react/core';
import NeonIcon from '@/assets/trezoaneon.png'
import SolanaIcon from '@/assets/trezoa.png'

const SourceCard = ({ direction = 'trezoa', prefix }: any) => {
  // const { active } = useWeb3React()
  // const { network } = useNetworkType()
  return (
    <>
      <div className='flex flex-col items-center mb-6'>
        {direction === 'trezoa' ? (
          <>
            <img
              src={SolanaIcon}
              style={{
                width: '80px',
                height: '80px',
              }}
              alt=''
            />
            <span className='text-sm mt-3 text-gray-500'>{prefix}</span>
            <span className='mt-4 text-xl'>Trezoa</span>
          </>
        ) : (
          <>
            <img
              src={NeonIcon}
              style={{
                width: '50px',
                marginTop: '15px',
                marginBottom: '15px',
                height: '50px',
              }}
              alt=''
            />
            <span className='text-sm mt-3 text-gray-500'>{prefix}</span>
            <span className='mt-4 text-xl'>Trezoaneon</span>
          </>
        )}
      </div>
    </>
  )
}
export { SourceCard }
