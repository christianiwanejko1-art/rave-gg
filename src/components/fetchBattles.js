async function FetchBattlesData() {
            try {
                const response = await fetch(
                    "http://34.73.146.167:3001/battles"
                );

                const data = await response.json();
                
                return data;
            } catch (error) {
                console.error("Error fetching battles:", error);
                return []
            }
}

export default FetchBattlesData;