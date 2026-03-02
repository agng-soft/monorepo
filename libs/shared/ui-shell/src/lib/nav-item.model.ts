export interface NavItem {
  /** Display label */
  label: string;
  /** Router path (relative or absolute) */
  route: string;
  /** Optional Material icon name */
  icon?: string;
  /** Child routes — renders as an expandable group (future use) */
  children?: NavItem[];
}
