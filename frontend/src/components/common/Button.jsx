const variants = {
  primary: 'bg-accent text-white hover:bg-accent-dark border border-accent hover:border-accent-dark',
  outline: 'bg-transparent text-white border border-white/70 hover:bg-white hover:text-navy',
  outlineDark: 'bg-transparent text-heading border border-line hover:border-navy',
}
const sizes = { sm: 'h-9 px-4 text-xs', md: 'h-11 px-6 text-sm' }

export default function Button({ as: Tag = 'button', variant = 'primary', size = 'md', className = '', children, ...rest }) {
  return (
    <Tag
      className={`inline-flex items-center justify-center gap-2 rounded-ui font-medium transition-colors ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}
