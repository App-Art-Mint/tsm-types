export type RouteProps = {
	id?: string;
	title: string;
	href: string;
	items?: RouteProps[];
	hideNavLink?: boolean;
};
