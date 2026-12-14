import styled from "styled-components";
import "../styles/index.css";
import { useLocation } from "react-router-dom";
import LatestBattles from "./LatestBattles";

const StyledH1 = styled.h1`
    font-family: "Google Sans", sans-serif;
    color: white;
    font-size: 64px;
`

const StyledButton = styled.button`
    background-color: ${ ({ color }) => color === "white" ? "#fff" : color === "blue" ? "#B194FF" : "#000" };
    border: none;
    border-radius: 128px;
    padding: 8px;
    margin: auto;
    font-weight: 600;
    cursor: pointer;
`

const StyledP = styled.p`
    color: white;
`

const StyledLink = styled.a`
    display: inline-block;
    text-decoration: none;
    margin: auto;
`

const StyledDashboard = styled.div`
    grid-column: 3 / 10;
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
    function PlatformIcon({ src, href }) {
        return (
            <a href={ href } target="_bla"><StyledImgCTA src={ src }/></a>
        )
    }
    return (
        <>
            <PlatformIcon href={ "https://steamcommunity.com/openid/loginform/?goto=%2Fopenid%2Flogin%3Fopenid.mode%3Dcheckid_setup%26openid.ns%3Dhttp%253A%252F%252Fspecs.openid.net%252Fauth%252F2.0%26openid.ns_sreg%3Dhttp%253A%252F%252Fopenid.net%252Fextensions%252Fsreg%252F1.1%26openid.sreg_optional%3Dnickname%252Cemail%252Cfullname%252Cdob%252Cgender%252Cpostcode%252Ccountry%252Clanguage%252Ctimezone%26openid.ns.ax%3Dhttp%253A%252F%252Fopenid.net%252Fsrv%252Fax%252F1.0%26openid.ax.mode%3Dfetch_request%26openid.ax.type.fullname%3Dhttp%253A%252F%252Faxschema.org%252FnamePerson%26openid.ax.type.firstname%3Dhttp%253A%252F%252Faxschema.org%252FnamePerson%252Ffirst%26openid.ax.type.lastname%3Dhttp%253A%252F%252Faxschema.org%252FnamePerson%252Flast%26openid.ax.type.email%3Dhttp%253A%252F%252Faxschema.org%252Fcontact%252Femail%26openid.ax.required%3Dfullname%252Cfirstname%252Clastname%252Cemail%26openid.identity%3Dhttp%253A%252F%252Fspecs.openid.net%252Fauth%252F2.0%252Fidentifier_select%26openid.claimed_id%3Dhttp%253A%252F%252Fspecs.openid.net%252Fauth%252F2.0%252Fidentifier_select%26openid.return_to%3Dhttps%253A%252F%252Fapi.skinrave.gg%252Fauth%252Fsteam%252Flogin%252Freturn%26openid.realm%3Dhttps%253A%252F%252Fapi.skinrave.gg" } src="/assets/SteamW.png" />
            <PlatformIcon href={ "https://discord.com/login?redirect_to=%2Foauth2%2Fauthorize%3Fresponse_type%3Dcode%26redirect_uri%3Dhttps%253A%252F%252Fapi.skinrave.gg%252Fauth%252Fdiscord%252Flogin%252Freturn%26scope%3Didentify%2520email%2520guilds%2520guilds.join%26state%3DDnXjlJL3pzsR6nmsZTCAveLT%26client_id%3D1251185146154192937" } src="/assets/DiscordW.png" />
            <PlatformIcon href={ "https://accounts.google.com/v3/signin/identifier?opparams=%253F&dsh=S503605544%3A1797161042601242&client_id=1044344101640-vbhihdlo6b5753f5er9t37d9vm3quhml.apps.googleusercontent.com&o2v=2&redirect_uri=https%3A%2F%2Fapi.skinrave.gg%2Fauth%2Fgoogle%2Flogin%2Freturn&response_type=code&scope=email+profile&service=lso&state=QPK50yQf9CLTFbGkZT0sK5HF&flowName=GeneralOAuthFlow&continue=https%3A%2F%2Faccounts.google.com%2Fsignin%2Foauth%2Fv3%2Fconsent%3Fauthuser%3Dunknown%26part%3DAJi8hAPJ77mD-hwBtfyBLJAzFJ1vQo0TMr06afbMp4Mfni-BKaStHHyeZKOMUjp-OELWtogy7rUoTRc1HLitsIpymGm87U7OtOWmDhjwnepXfBg8tZvMCT4lYXg62gkjygbf5Uy9uXzuFHFx-7hrOVRbTM5XFcEczuXndZh3OAAbKX4fwMf7d_9gwWNMOgV6fAEVA35UXQMvGnyRCEb8YXLJecd8BStaSjgW1J-L1OTMGJpNpjZLCNAe5DUMQt4flmJ3PkfJkdD_rGacocfW4JVhkSa9olDfBEcPJQ5Y0wfaSFimvuHrQpbdWoA4OK5NFNSC5xOHayRHG6MOYwhJBJYXpLtYz00IlqgH5Zt2wT8ddL_W1o5LyNEi7n3jTDxTxaoz0UtURnbykkfS35iX319DxcSDIbDuoMrFGhhdO_Rgkuq5ZBrRRP_XSTxU-AglyrQOxSgwMomJQmr3xPW66e82NNk_MBLNVQ%26flowName%3DGeneralOAuthFlow%26as%3DS503605544%253A1797161042601242%26client_id%3D1044344101640-vbhihdlo6b5753f5er9t37d9vm3quhml.apps.googleusercontent.com%26requestPath%3D%252Fsignin%252Foauth%252Fv3%252Fconsent%23&app_domain=https%3A%2F%2Fapi.skinrave.gg&rart=ANgoxcfxR7iBsNA632hZ-i518ZhAEj-yN-zbYPn3Mvi5VE474JvKfbscz_Vp1Ic3-fT8j9NTJqKL7izw6jy45MHXHesdenruF2S9lP_ztZibjoOFswIAY10" } src="/assets/GoogleW.png" />
        </>
    )
}

function Register() {
    
    return (
        <div id="Register">
            <StyledLink href="https://skinrave.gg/en?r=three"><StyledButton color={ "blue" }>Register and Play now!</StyledButton></StyledLink>
            <StyledP>or register with</StyledP>
            <PlatformIcons />
        </div>
    )
}
 
function DashboardIntro() {
    
    return (
        <div id="dashboardIntro">
            <StyledH1>Skinrave.gg Battle <br></br> Odds Screener</StyledH1>
            <StyledP>View the latest big wins!</StyledP>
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
                        <StyledLink href="https://skinrave.gg/en?r=three"><StyledButton color={ "white" }>Use code three</StyledButton></StyledLink>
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
    const location = useLocation();
    return location.pathname === "/battles" ? (
    <StyledDashboard>
        <LatestBattles />
    </StyledDashboard>) : (
    <StyledDashboard>
        <DashboardIntro />
        <DashboardItems />
    </StyledDashboard>)
};

export default Dashboard;