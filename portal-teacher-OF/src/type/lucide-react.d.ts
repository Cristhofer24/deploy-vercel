declare module "lucide-react" {
    import * as React from "react";

    export interface IconProps extends React.SVGProps<SVGSVGElement> {
        size?: number | string;
        color?: string;
        strokeWidth?: number | string;
        absoluteStrokeWidth?: boolean;
    }

    export type Icon = React.ForwardRefExoticComponent<
        IconProps & React.RefAttributes<SVGSVGElement>
    >;

    export const LayoutDashboard: Icon;
    export const Users: Icon;
    export const FileText: Icon;
    export const LogOut: Icon;
}
