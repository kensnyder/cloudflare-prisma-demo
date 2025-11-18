import type { ComponentProps } from 'react';
import type { Merge } from 'type-fest';

export type Props = Merge<
  ComponentProps<'div'>,
  {
    hello: string;
  }
>;

export default function Template({ className = '', ...moreProps }: Props) {
  return (
    <div className={`Template ${className}`} {...moreProps}>
      <p>My component content goes here</p>
    </div>
  );
}
