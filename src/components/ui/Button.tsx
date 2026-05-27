import {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from 'react';

type ButtonVariant = 'primary' | 'outline' | 'dark' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseButtonProps {
  children: ReactNode;
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

type ButtonAsAnchor = BaseButtonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonAsButton = BaseButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonProps = ButtonAsAnchor | ButtonAsButton;

const variants: Record<ButtonVariant, string> = {
  primary:
    'brand-cta',
  outline:
    'brand-outline',
  dark:
    'bg-[#1A1A18] text-white hover:bg-[#2C2C2A]',
  ghost:
    'text-[#2C2C2A] hover:bg-[#5BC8EE]/10 hover:text-[#007FA3]',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export default function Button(props: ButtonProps) {
  const { children, className = '', variant = 'primary', size = 'md' } = props;

  const buttonClassName = [
    'inline-flex items-center justify-center gap-2 rounded-full font-bold transition-all duration-300 motion-safe:hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5BC8EE]',
    variants[variant],
    sizes[size],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if ('href' in props && props.href) {
    const anchorProps = { ...props };
    delete anchorProps.className;
    delete anchorProps.variant;
    delete anchorProps.size;

    return (
      <a {...anchorProps} className={buttonClassName}>
        {children}
      </a>
    );
  }

  const buttonOnlyProps = props as ButtonAsButton;
  const buttonProps = { ...buttonOnlyProps };
  delete buttonProps.className;
  delete buttonProps.variant;
  delete buttonProps.size;
  delete buttonProps.href;

  return (
    <button {...buttonProps} className={buttonClassName}>
      {children}
    </button>
  );
}
