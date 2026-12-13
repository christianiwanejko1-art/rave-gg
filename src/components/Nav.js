import { NavLink } from "react-router-dom";
import styled from "styled-components";

function Nav( { isExpanded, setIsExpanded } ) {

    const navLinks = [
        { name: "Home", path: "/"},
        { name: "Casino", path: "https://skinrave.gg/"},
        { name: "Featured", path: "/battles"},
        { name: "Top Cases", path: "/cases"},
        { name: "Battle Stats", path: "/battlestats"},
        { name: "Roulette Stats", path: "/"}
    ]

    const StyledNav = styled.div`
        grid-column: 1;
        border-right: 2px solid #444648a9;
        position: fixed;
        top: 0;
        height: 100%;
        width: ${({ isExpanded }) => 
            isExpanded ? "240px" : "fit-content"};
    `

    const StyledNavImg = styled.img`
        width: 40px;
        padding: 8px;
        margin: 12px;
    `

    const StyledNavBtn = styled.button`
        background-color: transparent;
        border: none;
    `

    return (
        <StyledNav isExpanded={isExpanded}>
            <StyledNavBtn onClick={()=> {
                setIsExpanded(!isExpanded);
            }}><StyledNavImg src="./assets/menu.png" /></StyledNavBtn>
            <ul>
            {navLinks.map((link) => (
        <li key={link.name}>
            {link.path.startsWith("https://") ? (
                <a href={link.path} target="_blank" rel="noopener noreferrer">
                    {link.name}
                </a>
            ) : (
                <NavLink to={link.path}>
                    {link.name}
                </NavLink>
            )}
        </li>
        
    ))}
    </ul>   </StyledNav>
 )
};

export default Nav;