const gameName = "YzoO";
const gameTag = "31400";
const apiKey = "RGAPI-d71a5707-7e68-4f8e-aae0-45eca6f65202";

const s16 = 1767830400; // Epoch timestamp in seconds for s16
const rankSoloDuo = 420; // Queue ID from https://static.developer.riotgames.com/docs/lol/queues.json
const rankDuo = 6;
console.log(puuid);
const testHistory = document.querySelector('#testHistory');

function calculWinrate (wins, losses) {
  return wins / (wins + losses) * 100
}

// const getFromPuuid = () => {
//     fetch(`https://europe.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${gameName}/${gameTag}?api_key=${apiKey}`)
//     .then(response => response.json())
//     .then(newPuuid => {
//       console.log(newPuuid);
//       puuid.innerText = newPuuid.puuid;
//       getStatsSoloDuo();
//     })
//     .catch(error => console.error(error));
// };
// getFromPuuid();

const getWinrateFromPuuid = async () => {
  try {
    const response = await fetch(`https://europe.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${gameName}/${gameTag}?api_key=${apiKey}`);
    if (!response.ok) {
      throw new Error(`Nous n'avons pas trouvé ${gameName}#${gameTag}.`);
    }
    const gameIds = await response.json();
    console.log(gameIds);
    console.log(gameIds.puuid);
    const puuid = document.getElementById('puuid');
    puuid.innerText = gameIds.puuid;
    getStatsSoloDuo();
  } 
  catch (error) {
    console.log(error)
  }
}
// getWinrateFromPuuid();




const getStatsSoloDuo = async () => {
  try {
    const response = await fetch(`https://euw1.api.riotgames.com/lol/league/v4/entries/by-puuid/${puuid.innerText}?api_key=${apiKey}`);
    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des données, on retry plus tard tkt');
    }
    const data = await response.json();
    console.log(data);
    console.log(`Bonjour ${gameName}, tu es ${data[0].tier} ${data[0].rank} avec ${data[0].wins} victoires pour ${data[0].losses} défaites.
      Tu as donc : ${calculWinrate(data[0].wins, data[0].losses)}% de winrate.`)
  } catch (error) {
    console.log(error)
  }
};

const getHistoryFromPuuid = async () => {
  try {
    const response = await fetch(`https://europe.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${gameName}/${gameTag}?api_key=${apiKey}`);
    if (!response.ok) {
      throw new Error(`Nous n'avons pas trouvé ${gameName}#${gameTag}.`);
    }
    const gameIds = await response.json();
    console.log(gameIds);
    console.log(gameIds.puuid);
    const puuid = document.getElementById('puuid');
    puuid.innerText = gameIds.puuid;
    getGamesID();
  } 
  catch (error) {
    console.log(error)
  }
}
getHistoryFromPuuid();

const getGamesID = async () => {
  try {
    const response = await fetch(`https://europe.api.riotgames.com/lol/match/v5/matches/by-puuid/${puuid.innerText}/ids?startTime=${s16}&queue=${rankSoloDuo}&start=0&count=100&api_key=${apiKey}`);
    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des données, on retry plus tard tkt');
    }
    const gamesID = await response.json();
    console.log(gamesID);
    console.log(`Bonjour ${gameName}, voici l'id de ta dernière game : ${gamesID[0]}`)
    gamesID.forEach((element) => {
      const gameID = document.createElement('h3');
      gameID.innerText = `${element}`;
      gameID.id = `${element}`;
      testHistory.append(gameID);
      const newCard = document.getElementById(`${element}`);
      console.log(newCard.innerText);
      console.log(newCard.id);
      // Je contact l'API des datas des games avec le gameID récupérer au préalable
      const displayHistory = async () => {
        try {
          const response = await fetch(`https://europe.api.riotgames.com/lol/match/v5/matches/${newCard.innerText}?api_key=${apiKey}`);
          if (!response.ok) {
            throw new Error('Erreur lors de la récupération des données, on retry plus tard tkt');
          }
          const data = await response.json();
          // console.log(data);
          // console.log(data.info);
          console.log(data.info.participants);
          console.log(data.info.participants);
          
        } catch (error) {
          console.log(error)
        }
        };
      displayHistory();

    })
  } catch (error) {
    console.log(error)
  }
}

// const displayHistory = async () => {
//         try {
//           const response = await fetch(`https://europe.api.riotgames.com/lol/match/v5/matches/${newCard.innerText}?api_key=${apiKey}`);
//           if (!response.ok) {
//             throw new Error('Erreur lors de la récupération des données, on retry plus tard tkt');
//           }
//           const data = await response.json();
//           console.log(data);
//         } catch (error) {
//           console.log(error)
//         }
// };

// const getFromPuuid2 = () => {
//     fetch(`https://europe.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${gameName}/${gameTag}?api_key=${apiKey}`)
//     .then(response => response.json())
//     .then(data => {
//       console.log(data);
//       puuid.innerText = `${data.puuid}`;
//       getGamesID();
//     })
//     .catch(error => console.error(error));
// };
// getFromPuuid2();

// const getGamesID = async () => {
//         try {
//           const response = await fetch(`https://europe.api.riotgames.com/lol/match/v5/matches/by-puuid/${puuid.innerText}/ids?startTime=${s16}&queue=${rankSoloDuo}&start=0&count=100&api_key=${apiKey}`);
//           if (!response.ok) {
//             throw new Error('Erreur lors de la récupération des données, on retry plus tard tkt');
//           }
//           const gamesID = await response.json();
//           console.log(gamesID);
//           console.log(`Bonjour ${gameName}, voici ton historique `)
//           gamesID.forEach((element) => {
            // console.log(element);
            // const gameID = document.createElement('h3');
            // gameID.innerText = `${element}`;
            // testHistory.append(gameID);
            // const newH3 = document.getElementsByTagName('h3')
//             displayHistory();
//             });
//         } catch (error) {
//           console.log(error)
//         }
//       }

// // const displayHistory = ()  => {
// //     fetch(`https://europe.api.riotgames.com/lol/match/v5/matches/${gameID.innerText}?api_key=${apiKey}`)
// //     .then(response => response.json())
// //     .then(data => {
// //       console.log(data);
// //     })
// //     .catch(error => console.error(error));
// // };


