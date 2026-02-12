const gameName = "YzoO";
const gameTag = "31400";
const apiKey = "RGAPI-ff67d0e1-6792-4924-a9ee-ebd9450edeab";
const s16 = 1767830400;
const rankSoloDuo = 420;

function calculWinrate (wins, losses) {
  return wins / (wins + losses) * 100
}


//! RECUPERER LE PUUID D'UN JOUEUR

const getPuuid = async () => {
  try {
    const response = await fetch(`https://europe.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${gameName}/${gameTag}?api_key=${apiKey}`);
    if (!response.ok) {
      throw new Error(`Nous n'avons pas trouvé ${gameName}#${gameTag}.`);
    }
    const gameIds = await response.json();
    console.log(gameIds);
    // console.log(gameIds.puuid);
    // STOCK LE PUUID DANS LE LOCALSTORAGE
    localStorage.setItem("puuid", gameIds.puuid);
  } 
  catch (error) {
    console.log(error)
  }
}
getPuuid();

const puuid = localStorage.getItem("puuid");
console.log(puuid);


//! RECUPERER LE WINRATE ET LE RANG 

const getStatsSoloDuo = async () => {
  try {
    const response = await fetch(`https://euw1.api.riotgames.com/lol/league/v4/entries/by-puuid/${puuid}?api_key=${apiKey}`);
    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des données, on retry plus tard tkt');
    }
    const data = await response.json();
    console.log(data);
    console.log(`Bonjour ${gameName}, tu es ${data[0].tier} ${data[0].rank} ${data[0].leaguePoints}lp avec ${data[0].wins} victoires pour ${data[0].losses} défaites.
      Tu as donc : ${calculWinrate(data[0].wins, data[0].losses)}% de winrate.`)
  } catch (error) {
    console.log(error)
  }
};
getStatsSoloDuo();


//! RECUPERER LES ID DES GAMES D'UN JOUEUR

const getGamesID = async () => {
  try {
    const response = await fetch(`https://europe.api.riotgames.com/lol/match/v5/matches/by-puuid/${puuid}/ids?startTime=${s16}&queue=${rankSoloDuo}&start=0&count=100&api_key=${apiKey}`);
    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des données, on retry plus tard tkt');
    }
    const gamesID = await response.json();
    console.log(gamesID);
    // console.log(`Bonjour ${gameName}, voici l'id de ta dernière game : ${gamesID[0]}`);
    // Envoie sous forme de tableau les ID des games dans le local storage
    // localStorage.setItem("gamesIdTemp", JSON.stringify(gamesID));
    for (const element of gamesID) {
      getMatchHistory(element);
      displayElements("p", element);
      // const gameID = document.createElement('h3');
      // gameID.innerText = `${element}`;
      // testHistory.append(gameID);
      // const newH3 = document.getElementsByTagName('h3')
    }
  } catch (error) {
    console.log(error)
  }
};
getGamesID();

// console.log(localStorage);

// const gamesID = JSON.parse(localStorage.getItem('gamesIdTemp'));
// console.log(gamesID);


//! RECUPERER LES INFOS DE CHAQUE GAME AVEC LEURES ID

// const getMatchHistory = async (element) => {
//   try {
//     const response = await fetch(`https://europe.api.riotgames.com/lol/match/v5/matches/${element}?api_key=${apiKey}`);
//     if (!response.ok) {
//       throw new Error('Erreur lors de la récupération des données, on retry plus tard tkt');
//     }
//     const dataGame = await response.json();
//     console.log(dataGame);
//   } catch (error) {
//     console.log(error)
//   }
// };





const getMatchHistory = (element) => {
  fetch(`https://europe.api.riotgames.com/lol/match/v5/matches/${element}?api_key=${apiKey}`)
  .then(response => response.json())
  .then(dataGame => {

    // AFFICHE DES ELEMENTS DE LA GAME SUR LE HTML
    const serv = dataGame.info.platformId;
    const gameId = dataGame.info.gameId;
    console.log(dataGame);
    // displayInElements(dataGame.info.gameId, serv, gameId, "Game ID");

    displayInElements(dataGame.info.gameDuration, serv, gameId, "Durée de la game");
    displayInElements(dataGame.info.gameEndTimestamp, serv, gameId, "Date et heure de fin de game");

    //  AFFICHE DES ELEMENTS DU JOUEUR DANS LA GAME SUR LE HTML
    // displayInElements(dataGame.info.gameId, serv, gameId);
    for (let i = 0; i < dataGame.info.participants.length; i++) {
      const element = dataGame.info.participants[i];
      const puuid = localStorage.getItem("puuid");
      if (element.puuid === puuid) {
        console.log(element)
        // console.log(`GG : ${element.riotIdGameName}`);
        displayInElements(element.riotIdGameName, serv, gameId, "Pseudo");
        displayInElements(element.championName, serv, gameId, "Champion joué");
        displayInElements((element.individualPosition === "UTILITY" ? element.role : element.individualPosition), serv, gameId, "Role");
        displayInElements(`${element.kills}/${element.deaths}/${element.assists}`, serv, gameId, "Score")
        displayInElements(`${Math.round(((element.kills + element.assists) / element.deaths)*100)/100}`, serv, gameId, "KDA")
        displayInElements((element.win ? "Victoire :)" : "Défaite :("), serv, gameId);
      }
    }
  })
  .catch(error => console.error(error));
};


// FONCTION POUR CREER LA CARTE D'UNE GAME DE L'HISTORIQUE
function displayElements(tag, content) {

    const testHistory = document.querySelector('#testHistory');

    const newDiv = document.createElement('div');
    newDiv.id = `${content}`;
    newDiv.className = 'historyCard';
    testHistory.append(newDiv);

    const newTag = document.createElement(`${tag}`);
    newTag.innerText = `${content}`;
    newDiv.append(newTag);
}

// FONCTION POUR ECRIRE DANS LA CARTE DE LA GAME DE L'HISTORIQUE CORRESPONDANT
function displayInElements(content, serv, gameId, text = "") {
  const getParent = document.querySelector(`#${serv}_${gameId}`);
  const newInfo = document.createElement('p');
  newInfo.innerText = `${text} : ${content}`;
  getParent.append(newInfo);
}

localStorage.clear();