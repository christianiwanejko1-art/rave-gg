import styled from "styled-components";
import Icon from "./Icon";
import supabase from "../supabaseClient";
import { useState, useEffect } from "react";

async function fetchBattles() {
            try {
                const response = await fetch(
                    "http://34.73.146.167:3001/battles"
                );

                const data = await response.json();
                console.log(data);
            } catch (error) {
                console.error("Error fetching battles:", error);
            }
        }

const data = await fetchBattles();
console.log(data);

function Battle({ id, configuration, mode, cases, amount, won }) {
    
    const color = Math.floor(Math.random()*16777215).toString(16);

    const StyledDiv = styled.div`
        border-radius: 4px;
        background: #0E0F13;
        background: linear-gradient(160deg,#${color}, rgba(12, 13, 15, 1) 28%, rgba(12, 13, 15, 1) 100%);
        width: 100%;
        display: grid;
        grid-template-columns: 1.25fr auto max-content 1fr
    `

    const StyledBattleH2 = styled.h2`
        color: white;
        width: fit-content;
        background-color: ${({ jp, name }) => name === "view" ? "#727579" :
            jp === "yellow" ? "#dbd51dab" : `#${color}80`
        };
        padding: ${({ padding }) => padding === "higher" ? "8px 32px" : "8px"};
        margin: 4px;
        font-size: 16px;
        border-radius: 4px;
        display: inline-flex;
        
    `;

    const StyledBattleH2S = styled.div`
        padding: 12px 36px;
        width: fit-content;
        grid-column: 1;
    `

    const StyledImgContainer = styled.div`
        background-color: black;
        display: grid;
        grid-auto-columns: max-content;
        grid-column: 2;
        margin: 12px
    `

    const StyledH2 = styled.h2`
            font-size: 16px;
            padding: 8px;
            color: ${({ color }) => color === "white" ? "white" : "#727579"}
    `
    const StyledTotals = styled.div`
        color: #727579;
        grid-column: 4;
        text-align: center;
        margin: auto;
        ;

    `

    function Win({ won }) {

        return (
            <StyledTotals>
                <StyledBattleH2 padding={ "higher" } name="view">View Battle</StyledBattleH2>
                <StyledH2>Winner(s) won: { won }T</StyledH2>
            </StyledTotals>
        )
    }
    

    function Cost({ amount }) {
        const StyledH2Container = styled.div`
            color: #727579;
            background-color: #16171B;
            margin: 8px;
            text-align: center;
            margin: auto 0;
            padding: 16px 8px;
            margin: 8px;
            border-radius: 8px;
        `


        return (
            <StyledH2Container>
                <StyledH2>Cost</StyledH2>
                <StyledH2 color="white">{ amount }t</StyledH2>
            </StyledH2Container>
        )
    }



    function Totals(){

        return (
            <>     
                <Cost amount={ amount }></Cost>

                <Win won={ won }></Win>
            </>
        )
    }

    function CaseImages() {
        function CaseImg({ CaseImg }) {
            <img src={ CaseImg } alt=""/>
    }

        return (
            <StyledImgContainer>
                
            </StyledImgContainer>
        )
    }

    return (    
        <>  
            <div class="Battle">
                <StyledDiv>
                    <StyledBattleH2S>
                        <StyledBattleH2>{ id }</StyledBattleH2>
                        <StyledBattleH2>{ configuration }</StyledBattleH2>
                        <StyledBattleH2 jp="yellow" >{ mode }</StyledBattleH2>
                    </StyledBattleH2S>
                    <CaseImages></CaseImages>
                    <Totals><StyledBattleH2></StyledBattleH2></Totals>
                </StyledDiv>
            </div>
        </>
    )
}

function LatestBattles() {
    const Latest = styled.div`
        grid-column: 2 / 11;
    `
    const BattlesLogo = styled.div`
        display: inline-flex;
        color: white;
        align-items: center;
        margin: 32px 0;
    `

    return (
        <>
            <Latest id="LatestBattles">
                <BattlesLogo>
                    <Icon name="Battles" />
                    <h1>Latest Battles</h1>
                </BattlesLogo>
                <Battle id="13005944" configuration="2v2v2" mode="Jackpot" cases="" amount="164.79" won="200.00"/>
                <Battle id="13005944" configuration="2v2v2" mode="Jackpot" cases="" amount="164.79" won="200.00"/>
                <Battle id="13005944" configuration="2v2v2" mode="Jackpot" cases="" amount="164.79" won="200.00"/>
            </Latest>
        </>
    )
}

export default LatestBattles;