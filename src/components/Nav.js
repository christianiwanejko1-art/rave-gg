import { NavLink } from "react-router-dom";
import styled from "styled-components";
import Icon from "./Icon";

function Nav( { isExpanded, setIsExpanded } ) {

    const navLinks = [
        { name: "Home", path: "/"},
        { name: "Casino", path: "https://skinrave.gg/"},
        { name: "Featured", path: "/battles"},
        { name: "Cases", path: "/cases"},
        { name: "Battles", path: "/battlestats"},
        { name: "Roulette", path: "/"}
    ]



    const StyledNav = styled.div`
        grid-column: 1;
        border-right: 2px solid black;
        background-color: rgb(12, 13, 15);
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

    const StyledUl = styled.ul`
        text-align: ${({ isExpanded }) => 
            isExpanded ? "left" : "center"
        }

    `

    const StyledLi = styled.li`
        padding: 16px 32px;
    `

    return (
        <StyledNav isExpanded={isExpanded}>
            <StyledNavBtn onClick={()=> {
                setIsExpanded(!isExpanded);
            }}><Icon ids="NavIcon" name="NavIcon"></Icon></StyledNavBtn>
            <StyledUl isExpanded={ isExpanded }>
            {navLinks.map((link) => (
        <StyledLi key={link.name}>
            {link.path.startsWith("https://") ? (
                <a href={link.path} target="_blank" rel="noopener noreferrer">
                    <Icon name={ link.name } /> {isExpanded ? link.name : false}
                </a>
            ) : (
                <NavLink to={link.path}>
                    <Icon name={ link.name } /> {isExpanded ? link.name : false}
                </NavLink>
            )}
        </StyledLi>
        
    ))}
    </StyledUl>   </StyledNav>
 )
};

export default Nav;