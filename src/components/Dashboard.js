import styled from "styled-components";
import "../styles/index.css";


const StyledH1 = styled.h1`
    font-family: "Google Sans", sans-serif;
    color: white;
`

const StyledButton = styled.button`
    background-color: #B194FF;
    border: none;
    border-radius: 128px;
    padding: 8px;
`

function PlatformIcons() {
    const StyledImgCTA = styled.img`
        width: 30px;
        height: 30px;
        object-fit: contain;
        background-color: #020203;
    `
    function PlatformIcon({ src }) {
        return (
            <StyledImgCTA src={ src }/>
        )
    }
    return (
        <>
            <PlatformIcon src="/assets/SteamW.png" />
            <PlatformIcon src="/assets/DiscordW.png" />
            <PlatformIcon src="/assets/GoogleW.png" />
        </>
    )
}

function Register() {
    
    return (
        <>
            <StyledButton>Register and Play for Free</StyledButton>
            <p>or register with</p>
            <PlatformIcons />
        </>
    )
}

function DashboardIntro() {
    
    return (
        <div id="dashboardIntro">
            <StyledH1>Skinrave.gg Battle Odds</StyledH1>
            <p>View the latest big wins!</p>
            <Register />
        </div>
    )
};

function DashboardItems() {
    function DashboardDiv( {id, titleText, h2Text, pText, color} ){
        const StyledDashboardDivBtn = styled.button`
            background-color: transparent;
            border: 2px solid white;
            color: white;
        `
        const StyledDashboard = styled.div`
            background-color: ${color === "dark" ? "#020203" : color === "beige" ? "#FFC9B0" : color === "lightBlue" ? "#B194FF" : "transparent"};
        `;

        return (
            <>
                {id !== 'winners' ? (
                    <StyledDashboard>
                        <StyledDashboardDivBtn>
                            {titleText}
                        </StyledDashboardDivBtn>

                        <h2>{h2Text}</h2>
                        <p>{pText}</p>
                    </StyledDashboard>
                ) : (
                    <StyledDashboard>
                        <h2>{h2Text}</h2>
                    </StyledDashboard>
                )}
            </>
        );
    }

    return (
        <div id="dashboardItems">
            <DashboardDiv id="winners" h2Text="Winners" color="dark"/>
            <DashboardDiv titleText="Welcome Bonus" h2Text="Welcome Bonus" pText='Use code "three" for 3 free cases!' color="dark"/>
            <DashboardDiv titleText="View Battles" h2Text="View Battles" pText='View the latest winning battles and their cases!' color="lightBlue"/>
            <DashboardDiv titleText="Exclusive Games" h2Text="Exclusive Games" pText='At Skinrave, we’re committed to providing the most rewarding and lowest house edge CS2 (CSGO) Case unboxing and case battles website. Join us today and play with confidence, knowing that luck is on your side.' color="beige"/>
        </div>
    )
};



function Dashboard() {
    
    return (
        <div id="Dashboard">
            <DashboardIntro />
            <DashboardItems />
        </div>
    )
};

export default Dashboard;