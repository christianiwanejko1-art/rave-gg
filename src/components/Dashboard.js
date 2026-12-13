import styled from "styled-components";
import "../styles/index.css";


const StyledH1 = styled.h1`
    font-family: "Google Sans", sans-serif;
    color: white;
    font-size: 64px;
`

const StyledButton = styled.button`
    background-color: ${ ({ color }) => color === "white" ? "#fff" : "#000" };
    border: none;
    border-radius: 128px;
    padding: 8px;
`

function PlatformIcons() {
    const StyledImgCTA = styled.img`
        width: 40px;
        height: 40px;
        object-fit: contain;
        background-color: #0c0d0f;
        padding: 8px;
        margin: 12px;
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
            <StyledButton>Register and Play now!</StyledButton>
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
            border: 1px solid ${ color === "dark" ? "#fff" : "#0c0d0f"};
            color: ${ color === "dark" ? "#fff" : "#0c0d0f"};
            margin: 8px;
            padding: 8px 16px;
            border-radius: 8px;
        `
        const StyledDashboard = styled.div`
            background-color: ${color === "dark" ? "#0c0d0f" : color === "beige" ? "#FFC9B0" : color === "lightBlue" ? "#B194FF" : "transparent"};
            color: ${color === "dark" ? "#fff" : "#000"};
            border-radius: 16px;
            margin: 8px;
        `;

        return (
            <>
                {id !== 'winners' && id !== "welcome" ? (
                    <StyledDashboard id={ id }>
                        <StyledDashboardDivBtn>
                            {titleText}
                        </StyledDashboardDivBtn>

                        <h2>{h2Text}</h2>
                        <p>{pText}</p>
                    </StyledDashboard>
                ) : id === "welcome" ? (
                    <StyledDashboard id={ id }>
                        <StyledDashboardDivBtn>
                            {titleText}
                        </StyledDashboardDivBtn>

                        <h2>{h2Text}</h2>
                        <p>{pText}</p>
                        <StyledButton color={ "white" }>Use code three</StyledButton>
                        <img src={ "/assets/affiliate-bannerS.png" }/>
                    </StyledDashboard>                    
                ) : (
                    <StyledDashboard id={ id }>
                        <h2>{h2Text}</h2>
                    </StyledDashboard>
                )}
            </>
        );
    }

    return (
        <div id="dashboardItems">
            <DashboardDiv id="winners" h2Text="Winners" color="dark"/>
            <DashboardDiv id="welcome" titleText="Welcome Bonus" h2Text="Welcome Bonus" pText='Use code "three" for 3 free cases!' color="dark"/>
            <DashboardDiv id="viewBattles" titleText="View Battles" h2Text="View Battles" pText='View the latest winning battles and their cases!' color="lightBlue"/>
            <DashboardDiv id="exclusive" titleText="Exclusive Games" h2Text="Exclusive Games" pText='At Skinrave, we’re committed to providing the most rewarding and lowest house edge CS2 (CSGO) Case unboxing and case battles website. Join us today and play with confidence, knowing that luck is on your side.' color="beige"/>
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