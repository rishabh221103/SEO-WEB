export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
  badge?: string;
  children?: NavLinkItem[];
}

export interface MegaMenuGroup {
  title: string;
  href?: string;
  items: NavLinkItem[];
}

export interface TopNavItem {
  id: string;
  label: string;
  href: string;
  hasMegaMenu?: boolean;
  groups?: MegaMenuGroup[];
  items?: NavLinkItem[];
}

export interface FooterColumn {
  title: string;
  links: NavLinkItem[];
}

export interface NavigationData {
  mainNav: TopNavItem[];
  footerColumns: FooterColumn[];
}
