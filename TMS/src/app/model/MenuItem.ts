export interface SubMenu {
  url: string;
  text: string;
  value: string;
}
export interface MenuItem {
  url: string;
  text: string;
  value: string;
  subMenus: MenuItem[];
}

 