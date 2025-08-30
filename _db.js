let games = [
    {id: '1', title: 'The Legend of Zelda: Breath of the Wild', platform: ['Nintendo Switch', 'Wii U']},
    {id: '2', title: 'God of War', platform: ['PlayStation 4']},
    {id: '3', title: 'Red Dead Redemption 2', platform: ['PlayStation 4', 'Xbox One', 'PC']},
    {id: '4', title: 'The Witcher 3: Wild Hunt', platform: ['PlayStation 4', 'Xbox One', 'PC', 'Nintendo Switch']},
    {id: '5', title: 'Hades', platform: ['PC', 'Nintendo Switch', 'PlayStation 4', 'PlayStation 5', 'Xbox One', 'Xbox Series X/S']},
    {id: '6', title: 'Cyberpunk 2077', platform: ['PC', 'PlayStation 4', 'PlayStation 5', 'Xbox One', 'Xbox Series X/S']},
    {id: '7', title: 'Among Us', platform: ['PC', 'iOS', 'Android', 'Nintendo Switch', 'PlayStation 4', 'PlayStation 5', 'Xbox One', 'Xbox Series X/S']},
    {id: '8', title: 'Minecraft', platform: ['PC', 'iOS', 'Android', 'Nintendo Switch', 'PlayStation 4', 'PlayStation 5', 'Xbox One', 'Xbox Series X/S']},
    {id: '9', title: 'Fortnite', platform: ['PC', 'iOS', 'Android', 'Nintendo Switch', 'PlayStation 4', 'PlayStation 5', 'Xbox One', 'Xbox Series X/S']},
    {id: '10', title: 'Call of Duty: Warzone', platform: ['PC', 'PlayStation 4', 'PlayStation 5', 'Xbox One', 'Xbox Series X/S']},
]

let authors = [
    {id: '1', name: 'Mario', verified: true},
    {id: '2', name: 'Link', verified: true},
    {id: '3', name: 'Master Chief', verified: true},
    {id: '4', name: 'Lara Croft', verified: true},
    {id: '5', name: 'Samus Aran', verified: true},
]

let reviews = [
    {id: '1', rating: 10, content: 'An absolute masterpiece! The open world is breathtaking and the gameplay is incredibly immersive. A must-play for any gamer.', author_id: '1', game_id: '1'},
    {id: '2', rating: 9, content: 'A thrilling adventure with a compelling story and fantastic combat mechanics. The graphics are stunning, and the world feels alive.', author_id: '2', game_id: '2'},
    {id: '3', rating: 8, content: 'A solid game with a great storyline and engaging characters. The side quests add depth to the experience, though some may find them repetitive.', author_id: '3', game_id: '3'},
    {id: '4', rating: 7, content: 'An enjoyable game with a unique art style and fun gameplay. However, it can be a bit challenging at times, which may frustrate some players.', author_id: '4', game_id: '4'},
    {id: '5', rating: 6, content: 'A decent game with interesting mechanics, but it lacks depth in certain areas. The multiplayer mode is fun, but the single-player experience feels a bit shallow.', author_id: '5', game_id: '5'},
]

export const db = {games, authors, reviews};