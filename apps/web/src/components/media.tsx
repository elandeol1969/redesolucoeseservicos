export function Media({ src, alt, className = '', eager = false, sizes = '(min-width: 768px) 50vw, 100vw' }: { src: string; alt: string; className?: string; eager?: boolean; sizes?: string }) {
  return <img src={src} srcSet={`${src}?width=375 375w, ${src}?width=768 768w, ${src}?width=1024 1024w`} sizes={sizes} alt={alt} width={1344} height={896} className={className} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} />;
}
