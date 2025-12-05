import { Dispatch, ReactNode, SetStateAction } from "react";
import { Project } from "../../types/Project";

export interface IProjectCard {
    project: Project,
    onClick?: Dispatch<SetStateAction<number | undefined>>;
    isAdmin?: boolean
    children?: ReactNode
}