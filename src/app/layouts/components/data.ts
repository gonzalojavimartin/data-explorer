import {MenuItemType} from '@/app/types/layout';

type UserDropdownItemType = {
    label?: string;
    icon?: string;
    url?: string;
    isDivider?: boolean;
    isHeader?: boolean;
    class?: string;
};

export const userDropdownItems: UserDropdownItemType[] = [
    {
        label: 'Mi perfil',
        icon: 'tablerUserCircle',
        url: '#'
    },
    {
        label: 'Cerrar sesion',
        icon: 'tablerLogout2',
        url: '#',
        class: 'text-danger fw-semibold'
    }
];

export const menuItems: MenuItemType[] = [
    {label: 'Navegacion', isTitle: true},
    {
        label: 'Dashboard',
        icon: 'tablerLayoutDashboard',
        url: '/dashboard'
    }
];

export const horizontalMenuItems: MenuItemType[] = [
    {
        label: 'Dashboard',
        icon: 'tablerLayoutDashboard',
        url: '/dashboard'
    }
];
