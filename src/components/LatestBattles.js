import styled from "styled-components";
import Icon from "./Icon";
import supabase from "../supabaseClient";
import { useState, useEffect, useRef } from "react";
import FetchBattlesData from "./fetchBattles";

function Battle({ id, configuration, mode, cases, amount, won, link }) {
    
    const newLink = "https://skinrave.gg/en/cs2/case-battles/" + link;

    const color = Math.floor(Math.random()*16777215).toString(16);

    const StyledDiv = styled.div`
        border-radius: 4px;
        background: #0E0F13;
        background: linear-gradient(160deg,#${color}, rgba(12, 13, 15, 1) 28%, rgba(12, 13, 15, 1) 100%);
        display: grid;
        grid-template-columns: 2fr 2fr 1fr 1fr;
        margin: 16px 0;
    `

    const StyledBattleH2 = styled.h2`
        color: white;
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
        display: inline-flex;
        margin: auto;
    `


    const StyledH2 = styled.h2`
            font-size: 16px;
            padding: 8px;
            color: ${({ color }) => color === "white" ? "white" : "#727579"}
    `
    const StyledTotals = styled.div`
        color: #727579;
        text-align: center;
        margin: auto;
        padding: 16px 32px;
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
            text-align: center;
            margin: auto 0;
            padding: 16px 8px;
            margin: 16px;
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



    function Images() {

    const StyledImgContainer = styled.div`
        background-color: black;
        margin: 16px;
        display: inline-flex;
        overflow-x: auto;
        scrollbar-width: none;
        -ms-overflow-style: none;
        cursor: grab;
        user-select: none;

        &::-webkit-scrollbar {
            display: none;
        }
    `;

    const StyledImg = styled.img`
        max-height: 100px;
        width: auto;
        flex-shrink: 0;
    `;

        const caseImgUrls = []
        const sortedCases = cases.rounds.sort((a, b) => a.index - b.index);
        console.log(cases, sortedCases)
        
        cases.rounds.forEach((round) => {
            cases.cases.forEach((obj)=> {
                if (round.caseId === obj.case.id && round.caseId !== 1288 && round.caseId !== 1388) {
                    caseImgUrls.push(obj.case.image.url);
                }
            })
        });
        console.log(caseImgUrls);
        const imgContainerRef = useRef(null);
const isDown = useRef(false);
const startX = useRef(0);
const scrollLeft = useRef(0);

const handleMouseDown = (e) => {
    isDown.current = true;
    startX.current = e.clientX;
    scrollLeft.current = imgContainerRef.current.scrollLeft;
};

const handleMouseMove = (e) => {
    if (!isDown.current) return;

    e.preventDefault();

    const distance = e.clientX - startX.current;

    imgContainerRef.current.scrollLeft = scrollLeft.current - distance;
};

const handleMouseUp = () => {
    isDown.current = false;
};

        return (
            <StyledImgContainer
            ref={imgContainerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            >
                {caseImgUrls.map((imgUrl) => (
                    <StyledImg src={ imgUrl } draggable={false}/>
                ))
                }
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
                    <Images>

                    </Images>
                    <Totals><StyledBattleH2></StyledBattleH2></Totals>
                </StyledDiv>
            </div>
        </>
    )
}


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
            console.log(data);
        }

        getData()

    }, []);


    function CalculateEarnings(battle) {
        const teams = battle.raw_data.teams;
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
                    <Battle id={ battle.battle_id } configuration={ battle.raw_data.configuration } mode={ battle.raw_data.mode } cases={ battle.raw_data } amount={ battle.raw_data.price.amount } won={ CalculateEarnings(battle)} link={ battle.battle_id } />           
                ))}
            </Latest>
        </>
    )
}

export default BattlesDataHandle;