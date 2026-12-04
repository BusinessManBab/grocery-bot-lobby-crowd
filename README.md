# Grocery Bot lobby crowd preview

The grocerybot.no ranked lobby with 10, 11, 20, 50, 100 or 1000 example players checked in, with made-up ratings.
Up to 10 bots stand in the usual lineup on the lobby photo. When the 11th checks in, a drone takes off from the lobby
camera and the lineup hops up into a stadium round the podium; newcomers drop into the best free seats. The three
best-rated players stand on a lit 1-2-3 podium in the middle with medal name tags; about one in twenty of the rest
(up to seven) get gold star seats. Back to 10, the drone lands and everyone hops back into the lineup.

Live: https://businessmanbab.github.io/grocery-bot-lobby-crowd/

The JS here is copied from `prototypes/town-rush` on branch `first-draft-lobby-drone-stadium` (astar-as/grocery-bot);
the only edits are the hero-meta import (JSON -> JS module), versioned module URLs and a relative asset path in
`lobby-stage.js`. Players and ratings are made up; the real lobby gets each player's rating from the server.
