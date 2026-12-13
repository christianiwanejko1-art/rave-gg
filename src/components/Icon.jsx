import { ReactComponent as HomeIcon } from "../assets/icons/home.svg";
import { ReactComponent as CasinoIcon } from "../assets/icons/casino.svg";
import { ReactComponent as FeaturedIcon } from "../assets/icons/featured.svg";
import { ReactComponent as CasesIcon } from "../assets/icons/cases.svg";
import { ReactComponent as BattleIcon } from "../assets/icons/battles.svg";
import { ReactComponent as RouletteIcon } from "../assets/icons/roulette.svg";
import { ReactComponent as NavIcon } from "../assets/icons/navicon.svg";

import styled from "styled-components";

const icons = {
    Home: HomeIcon,
    Casino: CasinoIcon,
    Featured: FeaturedIcon,
    Cases: CasesIcon,
    Battles: BattleIcon,
    Roulette: RouletteIcon,
    NavIcon: NavIcon
};


const StyledIcon = styled.svg`
    width: ${({ size }) => size || "24px"};
    height: ${({ size }) => size || "24px"};
    color: ${({ color }) => color || "#727579"};
    margin-right: 16px;
    margin: ${({ ids }) => ids === "NavIcon" ? "32px" : "0 16px 0 0"}
`;

function Icon({ids, name, size, color }) {
    const SelectedIcon = icons[name];

    if (!SelectedIcon) return null;

    return (
        <StyledIcon ids={ ids } as={SelectedIcon} size={size} color={color} />
    );
}

export default Icon;
    