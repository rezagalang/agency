const variants = {
  primary: 'bg-accent text-white hover:bg-accent-dark border border-accent hover:border-accent-dark hover:shadow-[0_8px_20px_-8px_rgb(35_102_232/0.6)]',
  outline: 'bg-transparent text-white border border-white/70 hover:bg-white hover:text-navy hover:shadow-[0_8px_20px_-10px_rgb(0_0_0/0.45)]',
  outlineDark: 'bg-transparent text-heading border border-line hover:border-navy hover:shadow-card',
}
const sizes = { sm: 'h-9 px-4 text-xs', md: 'h-11 px-6 text-sm' }

export default function Button({ as: Tag = 'button', variant = 'primary', size = 'md', className = '', children, ...rest }) {
  return (
    <Tag
      className={`inline-flex items-center justify-center gap-2 rounded-ui font-medium transition-[color,background-color,border-color,box-shadow,translate] duration-300 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 disabled:hover:translate-y-0 disabled:hover:shadow-none ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}
