import './Button.css';

export default function Button({ href = '#', variant = 'solid', size = 'md', children, ...rest }) {
  return (
    <a className={`btn btn--${variant} btn--${size}`} href={href} {...rest}>
      {children}
    </a>
  );
}
