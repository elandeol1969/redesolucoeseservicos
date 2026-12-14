import { useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { Menu, X } from 'lucide-react';
import { useDisclosure } from '@/hooks/use-disclosure';

export function SiteHeader() {
  const { pathname } = useLocation();
  const menu = useDisclosure({ lockScroll: true });

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)');
    const closeOnDesktop = () => {
      if (desktop.matches) menu.close();
    };

    closeOnDesktop();
    desktop.addEventListener('change', closeOnDesktop);

    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, [menu.close]);

  return <header className={`site-header ${pathname === '/' ? 'home-header' : ''}`}>
    <a className="skip-link" href="#conteudo">Ir para o conteúdo principal</a>
    <Link to="/" className="brand" aria-label="RED-e Soluções — início"><img className="brand-orb" src="/favicon.png" alt="" aria-hidden="true" /><span>RED-e Soluções</span></Link>
    <nav className="desktop-nav" aria-label="Navegação principal"><NavLink to="/" className={({ isActive }) => isActive ? 'active' : undefined}>Início</NavLink><NavLink to="/tecnologia" className={({ isActive }) => isActive ? 'active' : undefined}>Soluções</NavLink><NavLink to="/sobre" className={({ isActive }) => isActive ? 'active' : undefined}>Sobre</NavLink><NavLink className={({ isActive }) => `contact-link${isActive ? ' active' : ''}`} to="/contato">Contato</NavLink></nav>
    <button className="menu-toggle" {...menu.triggerProps} aria-label={menu.isOpen ? 'Fechar menu' : 'Abrir menu'}>{menu.isOpen ? <X /> : <Menu />}</button>
    {menu.isOpen && <nav className="mobile-nav" {...menu.panelProps} aria-label="Navegação móvel"><Link to="/" onClick={menu.close}>Início</Link><Link to="/tecnologia" onClick={menu.close}>Soluções</Link><Link to="/sobre" onClick={menu.close}>Sobre</Link><Link to="/contato" onClick={menu.close}>Contato</Link></nav>}
  </header>;
}
