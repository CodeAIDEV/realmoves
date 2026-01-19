import Image from 'next/image';

export const Icons = {
  logo: (props: { className?: string }) => (
    <Image src="/logo.svg" alt="RealMoves Connect Logo" width={140} height={40} {...props} />
  ),
};
