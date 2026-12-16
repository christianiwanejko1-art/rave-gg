import styled from "styled-components";
import Icon from "./Icon";
import supabase from "../supabaseClient";
import { useState, useEffect } from "react";
import FetchBattlesData from "./fetchBattles";




function Battle({ id, configuration, mode, cases, amount, won, link }) {
    
    const newLink = "https://skinrave.gg/en/cs2/case-battles/" + link;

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
                <a target="_blank" href={ newLink }><StyledBattleH2 padding={ "higher" } name="view">View Battle</StyledBattleH2></a>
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

    

    return (    
        <>  
            <div class="Battle">
                <StyledDiv>
                    <StyledBattleH2S>
                        <StyledBattleH2>{ id }</StyledBattleH2>
                        <StyledBattleH2>{ configuration }</StyledBattleH2>
                        <StyledBattleH2 jp="yellow" >{ mode }</StyledBattleH2>
                    </StyledBattleH2S>
                    <Totals><StyledBattleH2></StyledBattleH2></Totals>
                </StyledDiv>
            </div>
        </>
    )
}

// function BattlesDataHandle() {
    
//     const [battles, setBattles] = useState([]);

//     useEffect(()=> {
//         async function getData() {
//             const data = await FetchBattlesData();
//             setBattles(data);
//         }

//     }, []);

//         // getData().then(data => {
//         //     console.log(data);
//         //     data.forEach((battle) => {
//         //         <Battle id={ battle.battle_id } configuration={ battle.raw_data.configuration } mode={ battle.raw_data.mode } cases="" amount={ battle.raw_data.price.amount } won={ "260" }/>
//         //     })
//         // })

// }

// function LatestBattles() {


    function BattlesDataHandle() {
        const Latest = styled.div`
        grid-column: 2 / 11;
    `
    const BattlesLogo = styled.div`
        display: inline-flex;
        color: white;
        align-items: center;
        margin: 32px 0;
    `
    const [battles, setBattles] = useState([]);
    
    useEffect(()=> {
        async function getData() {
            const data = await FetchBattlesData();
            setBattles(data);
        }

        getData()

    }, []);

        // getData().then(data => {
        //     console.log(data);
        //     data.forEach((battle) => {
        //         <Battle id={ battle.battle_id } configuration={ battle.raw_data.configuration } mode={ battle.raw_data.mode } cases="" amount={ battle.raw_data.price.amount } won={ "260" }/>
        //     })
        // })
    
    function CalculateEarnings(battle) {
        const teams = battle.raw_data.teams;
        console.log(teams)
        let winner = 0;
        teams.forEach((team) => {
            if (team.winner) {
                winner = team.earnings / team.joined;
            }
        })
        return winner.toFixed(2);
    }

    return (
        <>
            <Latest id="LatestBattles">
                <BattlesLogo>
                    <Icon name="Battles" />
                    <h1>Latest Battles</h1>
                </BattlesLogo>
                {battles.map((battle) => (
                    <Battle id={ battle.battle_id } configuration={ battle.raw_data.configuration } mode={ battle.raw_data.mode } cases="" amount={ battle.raw_data.price.amount } won={ CalculateEarnings(battle)} link={ battle.battle_id } />           
                ))}
            </Latest>
        </>
    )
}

export default BattlesDataHandle;