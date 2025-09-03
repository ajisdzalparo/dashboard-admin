import {
  Bell,
  DollarSign,
  House,
  Info,
  Mail,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Users
} from 'lucide-react'

const ICON = {
  House,
  DollarSign,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Mail,
  Users,
  Bell,
  Info
}

const appRoute = Object.freeze({
  dashboard: '/dashboard',
  product: '/product',
  clients: '/clients',
  sales: '/sales',
  messages: '/messages',
  notifications: '/notifications',
  help: '/help'
})

export const AdminMenu = Object.freeze([
  { name: 'Dashboard', icon: ICON.House, path: appRoute.dashboard },
  { name: 'Products', icon: ICON.ShoppingBag, path: appRoute.product },
  { name: 'Clients', icon: ICON.Users, path: appRoute.clients },
  { name: 'Messages', icon: ICON.Mail, path: appRoute.messages },
  { name: 'Notifications', icon: ICON.Bell, path: appRoute.notifications },
  { name: 'Help', icon: ICON.Info, path: appRoute.help }
])
