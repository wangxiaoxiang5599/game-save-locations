# Game save file locations

Where single-player games keep their save files, which files to back up, and which tools can edit them: an open dataset (JSON + CSV, CC BY 4.0) with Windows, macOS, Steam Deck / Linux, emulator and console paths.

It is the data behind **[Save Editors](https://saveeditors.org/)**, a free online save editor that runs in your browser: no account, no install, and your save file is never uploaded. Each game links to a page with the save location, what you can change, and which tool still works. This repository syncs from the site once a day.

## Data

| File | One row per | Columns |
|---|---|---|
| [`data/save-locations.json`](data/save-locations.json) | game | name, developer, release year, engine, save format, paths per platform, save files, cloud-save note, tools |
| [`data/save-locations.csv`](data/save-locations.csv) | game and platform | game, platform, path, files, engine, developer, released, save format, editable in browser, working tools, url |
| [`data/save-tools.csv`](data/save-tools.csv) | save editor or tool | game, tool, url (the author's own page), status (Works / Outdated / Not verified), type, author, last updated |

Live JSON: `https://saveeditors.org/_d/save-locations/all`. Paths keep placeholders such as `<SteamID>` or `<profile name>` where they differ per player.

## Browser editors

| Editor | Opens |
|---|---|
| [RPG Maker MV / MZ Save Editor](https://saveeditors.org/editor/rpgmaker/) | `.rpgsave` (MV, LZString) and `.rmmzsave` (MZ, zlib): gold, levels, items, switches, variables |
| [JSON / XML / Base64 Save Editor](https://saveeditors.org/editor/json/) | JSON, XML and Base64 saves, including gzip, zlib, raw deflate, LZString and URL-encoded layers; writes the file back in the same format |
| [Hollow Knight Save Editor](https://saveeditors.org/games/hollow-knight/) | `user1.dat` … `user4.dat` (PC, AES) and Switch saves: geo, masks, charms, abilities |
| [Need for Speed Underground 2 Save Editor](https://saveeditors.org/games/need-for-speed-underground-2/) | PC career saves: cash, profile name, garage slots, performance parts and unlocks; repairs the checksum |

Not sure what kind of save you have? Drop it (or a ZIP with it) on the [home page](https://saveeditors.org/) and it is identified in your browser. All editors also open saves from a ZIP.

## Save locations

<!-- list:start -->
**69 games**, 171 save paths across 15 platforms, 23 editable in the browser. Last synced from saveeditors.org on 2026-11-30.

Windows paths are shown here; macOS, Steam Deck / Linux, emulator and console paths are in the data files and on each game's page.

| Game | Save folder | Files | Edit |
|---|---|---|---|
| [Balatro](https://saveeditors.org/games/balatro/) | `%APPDATA%\Balatro\1\` | `1\save.jkr`, `1\profile.jkr`, `settings.jkr` | **Edit in browser** |
| [Baldur's Gate 3](https://saveeditors.org/games/baldurs-gate-3/) | `%LOCALAPPDATA%\Larian Studios\Baldur's Gate 3\PlayerProfiles\Public\Savegames\Story\` | `Savegames\Story\<name>\<name>.lsv` | 1 working tool |
| [Baldur's Gate II: Enhanced Edition](https://saveeditors.org/games/baldurs-gate-2-enhanced-edition/) | `%USERPROFILE%\Documents\Baldur's Gate II - Enhanced Edition\save\` | `save\<number>-<name>\BALDUR.gam`, `save\<number>-<name>\BALDUR.sav`, `save\<number>-<name>\BALDUR.bmp` | 2 tools (unverified) |
| [Baldur's Gate: Enhanced Edition](https://saveeditors.org/games/baldurs-gate-enhanced-edition/) | `%USERPROFILE%\Documents\Baldur's Gate - Enhanced Edition\save\` | `save\<number>-<name>\BALDUR.gam`, `save\<number>-<name>\BALDUR.sav`, `save\<number>-<name>\BALDUR.bmp` | 1 tool (unverified) |
| [Bloodborne](https://saveeditors.org/games/bloodborne/) | `<shadPS4 folder>\user\savedata\1\<CUSA00900 \| CUSA03173 \| CUSA00207 \| CUSA01363>\SPRJ0005\` (Emulator) | `userdata0000 ... userdata0009`, `userdata0010` | 1 working tool |
| [Borderlands 4](https://saveeditors.org/games/borderlands-4/) | `%USERPROFILE%\Documents\My Games\Borderlands 4\Saved\SaveGames\<SteamID or EpicID>\Profiles\client\` | `1.sav, 2.sav ... (characters)`, `profile.sav` | 2 tools (unverified) |
| [Brotato](https://saveeditors.org/games/brotato/) | `%APPDATA%\Brotato\<user-id>\` | `<user-id>\save_*.json`, `<user-id>\settings.json` | **Edit in browser** |
| [Celeste](https://saveeditors.org/games/celeste/) | `<Steam>\steamapps\common\Celeste\Saves\` | `Saves\0.celeste`, `Saves\1.celeste`, `Saves\2.celeste`, `Saves\settings.celeste` | **Edit in browser** |
| [Cult of the Lamb](https://saveeditors.org/games/cult-of-the-lamb/) | `%USERPROFILE%\AppData\LocalLow\Massive Monster\Cult Of The Lamb\saves\` | `saves\ (one file per slot)`, `saves\persistence.json`, `saves\settings.json` | **Edit in browser** |
| [Cuphead](https://saveeditors.org/games/cuphead/) | `%APPDATA%\Cuphead\` | `cuphead_player_data_v1_slot_0.sav`, `cuphead_player_data_v1_slot_1.sav`, `cuphead_player_data_v1_slot_2.sav` | **Edit in browser** |
| [Cyberpunk 2077](https://saveeditors.org/games/cyberpunk-2077/) | `%USERPROFILE%\Saved Games\CD Projekt Red\Cyberpunk 2077\` | `<SaveName>\sav.dat`, `metadata.9.json`, `screenshot.png` | 1 working tool |
| [Darkest Dungeon](https://saveeditors.org/games/darkest-dungeon/) | `C:\Program Files (x86)\Steam\userdata\<SteamID>\262060\remote\profile_0\` | `profile_0\persist.estate.json`, `profile_0\persist.roster.json`, `profile_0\persist.game.json` | 1 working tool |
| [Dave the Diver](https://saveeditors.org/games/dave-the-diver/) | `%USERPROFILE%\AppData\LocalLow\nexon\DAVE THE DIVER\SteamSData\<user-id>\` | `GameSave_00_GD.sav` | 1 tool (unverified) |
| [Dead Space (2008)](https://saveeditors.org/games/dead-space/) | `%USERPROFILE%\Documents\Electronic Arts\Dead Space\` | `one file per save slot (20 slots)` | 1 tool (unverified) |
| [Dead Space 2](https://saveeditors.org/games/dead-space-2/) | `%USERPROFILE%\Documents\EA Games\Dead Space 2\` | `one file per save slot; the number in the name is the slot` | 1 working tool |
| [Deltarune](https://saveeditors.org/games/deltarune/) | `%LOCALAPPDATA%\DELTARUNE\` | `filech1_0`, `filech2_0`, `filech4_2`, `dr.ini` | **Edit in browser** |
| [Disco Elysium](https://saveeditors.org/games/disco-elysium/) | `%USERPROFILE%\AppData\LocalLow\ZAUM Studio\Disco Elysium\SaveGames\` | `SaveGames\<name>.ntwtf.zip` | 1 tool (unverified) |
| [Divinity: Original Sin 2](https://saveeditors.org/games/divinity-original-sin-2/) | `%USERPROFILE%\Documents\Larian Studios\Divinity Original Sin 2\PlayerProfiles\<profile>\Savegames\Story\` | `PlayerProfiles\<profile>\Savegames\Story\<name>\<name>.lsv` | 1 working tool |
| [Dragon Quest Builders 2](https://saveeditors.org/games/dragon-quest-builders-2/) | `%USERPROFILE%\Documents\My Games\DRAGON QUEST BUILDERS II\Steam\<SteamID>\` | `CMNDAT.BIN`, `STGDATxx.BIN`, `AUTOxx.BIN`, `SCSHDAT.BIN` | 1 working tool |
| [Enshrouded](https://saveeditors.org/games/enshrouded/) | `C:\Program Files (x86)\Steam\userdata\<SteamID>\1203620\remote\` | `<8 hex characters> (character or world)`, `<8 hex characters>-index`, `enshrouded_user.json` | 1 tool (unverified) |
| [Fallout Shelter](https://saveeditors.org/games/fallout-shelter/) | `%LOCALAPPDATA%\FalloutShelter\` | `Vault1.sav`, `Vault1.sav.bkp` | 1 working tool |
| [Final Fantasy VII](https://saveeditors.org/games/final-fantasy-vii/) | `%USERPROFILE%\Documents\Square Enix\FINAL FANTASY VII Steam\user_<id>\` | `save00.ff7 ... save09.ff7`, `metadata.xml` | 1 working tool |
| [FTL: Faster Than Light](https://saveeditors.org/games/ftl-faster-than-light/) | `%USERPROFILE%\Documents\My Games\FasterThanLight\` | `ae_prof.sav`, `continue.sav`, `prof.sav` | 1 working tool |
| [Graveyard Keeper](https://saveeditors.org/games/graveyard-keeper/) | `%USERPROFILE%\AppData\LocalLow\Lazy Bear Games\Graveyard Keeper\` | `<slot>.dat`, `<slot>.info` | 1 working tool |
| [Graveyard Keeper 2](https://saveeditors.org/games/graveyard-keeper-2/) | `%USERPROFILE%\AppData\LocalLow\Lazy Bear Games\Graveyard Keeper 2\` | `*.dat`, `*.info` | 1 working tool |
| [Grim Dawn](https://saveeditors.org/games/grim-dawn/) | `%USERPROFILE%\Documents\My Games\Grim Dawn\save\` | `save\main\_<character>\player.gdc`, `save\transfer.gst` | 1 working tool |
| [Hades](https://saveeditors.org/games/hades/) | `%USERPROFILE%\Documents\Saved Games\Hades\` | `Profile1.sav`, `Profile1_Temp.sav` | 1 tool (unverified) |
| [Hollow Knight](https://saveeditors.org/games/hollow-knight/) | `%USERPROFILE%\AppData\LocalLow\Team Cherry\Hollow Knight\` | `user1.dat ... user4.dat`, `user1.dat.bak1` | **Edit in browser** |
| [Hollow Knight: Silksong](https://saveeditors.org/games/hollow-knight-silksong/) | `%USERPROFILE%\AppData\LocalLow\Team Cherry\Hollow Knight Silksong\` | `user1.dat`, `user2.dat`, `user3.dat`, `user4.dat` | 1 tool (unverified) |
| [HoloCure - Save the Fans!](https://saveeditors.org/games/holocure/) | `%LOCALAPPDATA%\HoloCure\save_n.dat` | `save_n.dat` | **Edit in browser** |
| [Inscryption](https://saveeditors.org/games/inscryption/) | `<Steam>\steamapps\common\Inscryption\SaveFile.gwsave` | `SaveFile.gwsave`, `SaveFile-Backup.gwsave`, `ModdedSaveFile.gwsave` | **Edit in browser** |
| [Into the Breach](https://saveeditors.org/games/into-the-breach/) | `%USERPROFILE%\Documents\My Games\Into The Breach\` | `profile_<name>\saveData.lua`, `settings.lua` | **Edit in browser** |
| [Kingdom Two Crowns](https://saveeditors.org/games/kingdom-two-crowns/) | `%USERPROFILE%\AppData\LocalLow\noio\KingdomTwoCrowns\Release\global-v35` | `Release\global-v35` | **Edit in browser** |
| [Mass Effect Legendary Edition](https://saveeditors.org/games/mass-effect-legendary-edition/) | `%USERPROFILE%\Documents\BioWare\Mass Effect Legendary Edition\Save\` | `ME1\*.pcsav`, `ME2\*.pcsav`, `ME3\*.pcsav` | 1 working tool |
| [Mewgenics](https://saveeditors.org/games/mewgenics/) | `%APPDATA%\Glaiel Games\Mewgenics\<user-id>\saves\` | `saves\steamcampaign01.sav` | 2 tools (unverified) |
| [Monster Hunter Stories 2: Wings of Ruin](https://saveeditors.org/games/monster-hunter-stories-2/) | `C:\Program Files (x86)\Steam\userdata\<SteamID>\1277400\remote\` | `slot save files`, `mhr_sys.sav` | 1 working tool |
| [Need for Speed Underground 2](https://saveeditors.org/games/need-for-speed-underground-2/) | `%LOCALAPPDATA%\NFS Underground 2\<profile name>\` | `<Profile>\<Profile>`, `GARAGE.DAT` | **Edit in browser** |
| [Neverwinter Nights 2: Enhanced Edition](https://saveeditors.org/games/neverwinter-nights-2-enhanced-edition/) | `%USERPROFILE%\Documents\Neverwinter Nights 2\saves\` | `saves\<number> - <name>\` | 1 working tool |
| [NieR:Automata](https://saveeditors.org/games/nier-automata/) | `%USERPROFILE%\Documents\My Games\NieR_Automata\` | `SlotData_0.dat`, `SlotData_1.dat`, `SlotData_2.dat`, `GameData.dat` | 2 tools (unverified) |
| [No Man's Sky](https://saveeditors.org/games/no-mans-sky/) | `%APPDATA%\HelloGames\NMS\st_<SteamID>\` | `save.hg, save2.hg ... (slots)`, `mf_save.hg (manifests)`, `accountdata.hg` | 1 working tool |
| [Noita](https://saveeditors.org/games/noita/) | `%USERPROFILE%\AppData\LocalLow\Nolla_Games_Noita\save00\` | `save00\player.xml`, `save00\world_state.xml`, `save00\world\*.bin` | **Edit in browser** |
| [Okami HD](https://saveeditors.org/games/okami-hd/) | `C:\Program Files (x86)\Steam\userdata\<SteamID>\587620\remote\` | `Steam\userdata\<id>\587620\remote\` | 1 tool (unverified) |
| [Oxygen Not Included](https://saveeditors.org/games/oxygen-not-included/) | `%USERPROFILE%\Documents\Klei\OxygenNotIncluded\save_files\` | `save_files\<colony>\<colony>.sav` | 1 tool (unverified) |
| [Phantom Blade Zero](https://saveeditors.org/games/phantom-blade-zero/) | `<Steam library>\steamapps\common\PBZ\ProjectPBZ\Saved\SaveGames\Steam\<SteamID64>\` (Windows (Steam)) |  | 3 tools (unverified) |
| [Pillars of Eternity](https://saveeditors.org/games/pillars-of-eternity/) | `%USERPROFILE%\Saved Games\Pillars of Eternity\` | `<name>.savegame` | 1 tool (unverified) |
| [Pizza Tower](https://saveeditors.org/games/pizza-tower/) | `%APPDATA%\PizzaTower_GM2\saves\` | `saves\saveData1.ini`, `saves\saveData2.ini`, `saves\saveData3.ini` | **Edit in browser** |
| [Ren'Py Games](https://saveeditors.org/games/renpy-games/) | `%APPDATA%\RenPy\<game-id>\` | `1-1-LT1.save`, `persistent` | 1 tool (unverified) |
| [RimWorld](https://saveeditors.org/games/rimworld/) | `%USERPROFILE%\AppData\LocalLow\Ludeon Studios\RimWorld by Ludeon Studios\Saves\` | `Saves\<colony>.rws` | **Edit in browser** |
| [Risk of Rain 2](https://saveeditors.org/games/risk-of-rain-2/) | `C:\Program Files (x86)\Steam\userdata\<SteamID>\632360\remote\UserProfiles\` | `UserProfiles\<GUID>.xml` | **Edit in browser** |
| [RPG Maker Games](https://saveeditors.org/games/rpg-maker-games/) | `<game folder>\www\save\file1.rpgsave` | `file1.rpgsave`, `file1.rmmzsave`, `global.rpgsave`, `config.rpgsave` | **Edit in browser** |
| [Sekiro: Shadows Die Twice](https://saveeditors.org/games/sekiro-shadows-die-twice/) | `%APPDATA%\Sekiro\<SteamID64>\S0000.sl2` | `S0000.sl2` | 1 tool (unverified) |
| [Slay the Spire](https://saveeditors.org/games/slay-the-spire/) | `<Steam>\steamapps\common\SlayTheSpire\saves\` | `saves\IRONCLAD.autosave`, `saves\THE_SILENT.autosave`, `preferences\STSPlayer` | **Edit in browser** |
| [Star Wars: Knights of the Old Republic](https://saveeditors.org/games/star-wars-kotor/) | `<Steam>\steamapps\common\swkotor\saves\` | `saves\<number> - <name>\SAVEGAME.sav`, `saves\<number> - <name>\PARTYTABLE.res`, `saves\<number> - <name>\GLOBALVARS.res` | 2 working tools |
| [Star Wars: Knights of the Old Republic II - The Sith Lords](https://saveeditors.org/games/kotor-2-the-sith-lords/) | `<Steam>\steamapps\common\Knights of the Old Republic II\saves\` | `saves\<number> - <name>\SAVEGAME.sav`, `saves\<number> - <name>\PARTYTABLE.res`, `saves\<number> - <name>\GLOBALVARS.res` | 2 working tools |
| [Stardew Valley](https://saveeditors.org/games/stardew-valley/) | `%APPDATA%\StardewValley\Saves\<FarmName>_<id>\` | `<FarmName>_<id>`, `SaveGameInfo` | **Edit in browser** |
| [Stellaris](https://saveeditors.org/games/stellaris/) | `%USERPROFILE%\Documents\Paradox Interactive\Stellaris\save games\` | `save games\<empire>\<date>.sav`, `save games\<empire>\autosave_<date>.sav` | 1 tool (unverified) |
| [Terraria](https://saveeditors.org/games/terraria/) | `%USERPROFILE%\Documents\My Games\Terraria\Players\ and \Worlds\` | `Players\<name>.plr`, `Worlds\<world>.wld` | 1 working tool |
| [The Binding of Isaac: Rebirth](https://saveeditors.org/games/the-binding-of-isaac-rebirth/) | `C:\Program Files (x86)\Steam\userdata\<SteamID>\250900\remote\` | `rep_persistentgamedata1.dat`, `rep_persistentgamedata2.dat`, `rep_persistentgamedata3.dat` | 1 tool (unverified) |
| [The Blood of Dawnwalker](https://saveeditors.org/games/the-blood-of-dawnwalker/) | `%LOCALAPPDATA%\Dawnwalker\Saved\SaveGames\` (Windows (Steam, Microsoft Store)) | `ManualSave0.sav`, `ManualSave0.meta`, `ManualSave0.png`, `Autosave0`, `Autosave1`, `RebelSettings.sav` | 3 tools (unverified) |
| [The Elder Scrolls IV: Oblivion](https://saveeditors.org/games/the-elder-scrolls-iv-oblivion/) | `%USERPROFILE%\Documents\My Games\Oblivion\Saves\` | `Saves\Save <number> - <name>.ess` | 1 tool (unverified) |
| [The Planet Crafter](https://saveeditors.org/games/the-planet-crafter/) | `%USERPROFILE%\AppData\LocalLow\MijuGames\Planet Crafter\` | `Survival-0.json`, `Casual-1.json`, `...` | **Edit in browser** |
| [Titan Quest Anniversary Edition](https://saveeditors.org/games/titan-quest-anniversary-edition/) | `%USERPROFILE%\Documents\My Games\Titan Quest - Immortal Throne\SaveData\` | `SaveData\Main\_<character>\Player.chr` | 1 working tool |
| [Undertale](https://saveeditors.org/games/undertale/) | `%LOCALAPPDATA%\UNDERTALE\` | `file0`, `file9`, `undertale.ini` | **Edit in browser** |
| [Unity Games](https://saveeditors.org/games/unity-games/) | `%USERPROFILE%\AppData\LocalLow\<Company>\<Game>\` | `*.json`, `*.sav`, `*.dat`, `*.es3`, `PlayerPrefs (registry)` | **Edit in browser** |
| [Unreal Engine Games](https://saveeditors.org/games/unreal-engine-games/) | `%LOCALAPPDATA%\<GameProjectName>\Saved\SaveGames\` | `*.sav` | 1 working tool |
| [Valheim](https://saveeditors.org/games/valheim/) | `%USERPROFILE%\AppData\LocalLow\IronGate\Valheim\characters_local\ and worlds_local\` | `characters_local\<name>.fch`, `worlds_local\<world>.db`, `worlds_local\<world>.fwl` | 1 tool (unverified) |
| [Vampire Survivors](https://saveeditors.org/games/vampire-survivors/) | `C:\Program Files (x86)\Steam\userdata\<SteamID>\1794680\remote\SaveData` | `SaveData` | **Edit in browser** |
| [Xenoblade Chronicles 3](https://saveeditors.org/games/xenoblade-chronicles-3/) | `Xenoblade Chronicles 3 save data (bf3system00.sav and the game slots)` (Switch) | `bf3system00.sav`, `game save slots` | 1 working tool |
| [Yakuza 0](https://saveeditors.org/games/yakuza-0/) | `C:\Program Files (x86)\Steam\userdata\<SteamID>\638970\remote\` | `SaveData0000.sav`, `SaveData0001.sav`, `...` | 1 working tool |
<!-- list:end -->

**Edit** column: *Edit in browser* means the save opens in one of the editors above. *Working tool* means a third-party tool was checked and works; the game page links to the author's own download page. *Unverified* means a tool exists but has not been tested.

## Before you edit

1. Close the game and copy the whole save folder somewhere safe. See [how to back up game saves](https://saveeditors.org/guides/backup-saves/).
2. Turn off Steam Cloud for the game while you edit, or the old save may be synced back.
3. After editing, give the file its original name and put it back with the game closed.

More: [Is an online save editor safe?](https://saveeditors.org/guides/is-online-save-editor-safe/) · [Edit saves on iPhone and Android](https://saveeditors.org/guides/edit-saves-on-phone/) · [Online save editors compared](https://saveeditors.org/alternatives/)

## Scope

Single-player games only. No cheats for online games, no anti-cheat bypasses, no piracy.

## Corrections

Found a wrong path or a tool that stopped working? Open an issue here or use the [contact page](https://saveeditors.org/contact/).

## License

Data: [CC BY 4.0](LICENSE). Credit "Save Editors (saveeditors.org)" with a link. Tool names and links belong to their authors.
