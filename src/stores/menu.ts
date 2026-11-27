import { defineStore } from 'pinia'

export interface MenuItem {
  label: string
  icon: string
  href?: string
  action?: string
  children?: MenuItem[]
  badge?: string
}

export interface MenuSection {
  title: string
  items: MenuItem[]
}

export const useMenuStore = defineStore('menu', () => {
  const sections: MenuSection[] = [
    {
      title: 'Menu',
      items: [
        { label: 'Dashboard', icon: 'dashboard', href: '/dashboard' },
      ],
    },
    {
      title: 'Estoque',
      items: [
        { label: 'Produtos', icon: 'package', href: '/produtos' },
        { label: 'Movimentações', icon: 'trending-up', href: '/movimentacoes' },
        { label: 'Endereços', icon: 'grid', href: '/enderecos' },
      ],
    },
    {
      title: 'Compras',
      items: [
        { label: 'Pedidos de Compra', icon: 'shopping-bag', href: '/pedidos-compra' },
        { label: 'Fornecedores', icon: 'users', href: '/fornecedores' },
      ],
    },
    {
      title: 'Conta',
      items: [
        { label: 'Perfil', icon: 'user', href: '/profile' },
        { label: 'Configurações', icon: 'settings', href: '/settings' },
      ],
    },
  ]

  const footerItems: MenuItem[] = [{ label: 'Sair', icon: 'logout', action: 'logout' }]

  return { sections, footerItems }
})
