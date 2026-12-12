import { NavLink } from "react-router-dom";

function Nav() {

    const navLinks = [
        { name: "Home", path: "/"},
        { name: "Casino", path: "https://skinrave.gg/"},
        { name: "Featured", path: "/battles"},
        { name: "Top Cases", path: "/cases"},
        { name: "Battle Stats", path: "/battlestats"},
        { name: "Roulette Stats", path: "/"}
    ]

    return (
        <>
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
 </>   )
};

export default Nav;