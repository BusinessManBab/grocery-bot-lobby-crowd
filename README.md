# Grocery Bot lobby preview

The grocerybot.no ranked lobby with example players and made-up ratings. Your bot stands in front on a road and everyone
else who checked in marches behind it up a long hill; each newcomer is dropped in by a portal at the back, your bot
too when you check in. When the round starts the others beam off to their games, the camera swings round behind your
bot and it walks up the road to the HQ, whose wall has a screen per game (map, Watch game, game id). Scroll the screens
side to side; your bot keeps looking at your game.

Live: https://businessmanbab.github.io/grocery-bot-lobby-crowd/

The JS here is copied from `prototypes/town-rush` (astar-as/grocery-bot, branch `first-draft-lobby-drone-stadium` work in
progress); the only edits are the hero-meta import (JSON -> JS module), versioned module URLs and a relative asset path
in `lobby-stage.js`. Players, ratings and games are made up.
