// Albums for studio.html. Pick one from the "Album" menu on the page.
// Put each Suno download at the path shown (tracks/<album>/<NN Title>.mp3).
// Each song plays its MP3 when the file is there and streams from Suno when it isn't, so albums can fill in one download at a time.
// You can also drag MP3s onto the page; they are added to the current album.
// Order = the order the songs were made (track 1 first). Side A = take 1, Side B = take 2.
window.ALBUMS = {
  "Bastok Nightshift (Side A)": [
    "01 Furnace Light at Closing Time.mp3",
    "02 Rivets and Rain.mp3",
    "03 Mine Cart Lullaby.mp3",
    "04 Steam Valve Sunset.mp3",
    "05 Metalworks After Hours.mp3",
    "06 Musketeer on the Rooftop.mp3",
    "07 Ore Dust and Starlight.mp3",
    "08 Brass Gears Turning.mp3",
    "09 Last Shift Bell.mp3",
    "10 Embers Over the Markets.mp3",
  ],
  "Bastok Nightshift (Side B)": [
    "01 Furnace Light at Closing Time.mp3",
    "02 Rivets and Rain.mp3",
    "03 Mine Cart Lullaby.mp3",
    "04 Steam Valve Sunset.mp3",
    "05 Metalworks After Hours.mp3",
    "06 Musketeer on the Rooftop.mp3",
    "07 Ore Dust and Starlight.mp3",
    "08 Brass Gears Turning.mp3",
    "09 Last Shift Bell.mp3",
    "10 Embers Over the Markets.mp3",
  ],
  "Bastok Iron Metal (Side A)": [
    "01 Musketeers of the Iron Gate.mp3",
    "02 Zeruhn Mine Shift.mp3",
    "03 Galka Work Song.mp3",
    "04 Ashes of the Old Furnace.mp3",
    "05 Banner of the Cobalt Cog.mp3",
    "06 Quadav Raid on the Ridge.mp3",
    "07 Forge-Smoke Requiem.mp3",
    "08 Steam Engine Overdrive.mp3",
    "09 Mythril Hearts.mp3",
    "10 Last Watch on the Ramparts.mp3",
  ],
  "Bastok Iron Metal (Side B)": [
    "01 Musketeers of the Iron Gate.mp3",
    "02 Zeruhn Mine Shift.mp3",
    "03 Galka Work Song.mp3",
    "04 Ashes of the Old Furnace.mp3",
    "05 Banner of the Cobalt Cog.mp3",
    "06 Quadav Raid on the Ridge.mp3",
    "07 Forge-Smoke Requiem.mp3",
    "08 Steam Engine Overdrive.mp3",
    "09 Mythril Hearts.mp3",
    "10 Last Watch on the Ramparts.mp3",
  ],
};

// Optional extra loose files (old format, still supported).
window.TRACKS = [];

// Suno song ids, same order as ALBUMS (track 01 first). When an album has no local MP3s,
// studio.html plays these through Suno's embedded player (you must be signed in to Suno
// in this browser, since the songs are private). sec = song length, used to auto-advance,
// because the embed doesn't report when a song ends. A song's local MP3, when present, wins for that song.
window.SUNO = {
  "Bastok Nightshift (Side A)": [
    { title: "Furnace Light at Closing Time", id: "20ef4da7-ff27-4334-871d-b4019660e39a", sec: 192 },
    { title: "Rivets and Rain", id: "58458555-3b42-43bc-8cc0-232e0e16fd83", sec: 184 },
    { title: "Mine Cart Lullaby", id: "e9029fba-f6b1-40ad-a34b-614ba3b2f44b", sec: 168 },
    { title: "Steam Valve Sunset", id: "dc120d11-9d70-4f2f-9d43-07cbe26ebf36", sec: 194 },
    { title: "Metalworks After Hours", id: "6ada3ffc-c57c-4cbb-8d70-68d2f5245b71", sec: 194 },
    { title: "Musketeer on the Rooftop", id: "fe66e784-970b-4066-ba0a-8006edf37da3", sec: 192 },
    { title: "Ore Dust and Starlight", id: "71289f4e-7cfd-4bf6-86a4-d5b23f8c3e55", sec: 183 },
    { title: "Brass Gears Turning", id: "52e7dd61-ae12-4c49-a3bf-7a6f52b9e7fe", sec: 122 },
    { title: "Last Shift Bell", id: "298eb3d2-370a-4556-a03c-7e78f6c94643", sec: 188 },
    { title: "Embers Over the Markets", id: "2f564a8c-5d5d-4805-881f-b6495652be4f", sec: 182 },
  ],
  "Bastok Nightshift (Side B)": [
    { title: "Furnace Light at Closing Time", id: "b91b5422-b475-4082-9e46-421caec17c66", sec: 183 },
    { title: "Rivets and Rain", id: "f66df96c-512d-4a2f-9088-28efdda920fc", sec: 177 },
    { title: "Mine Cart Lullaby", id: "1994b21d-7dac-4e0e-aeee-21ec97745753", sec: 177 },
    { title: "Steam Valve Sunset", id: "d35593b9-57fc-4ac6-9e5b-d1ed0fec3ad6", sec: 208 },
    { title: "Metalworks After Hours", id: "94f0ce56-38a7-4aac-80c8-0291cb9717bd", sec: 187 },
    { title: "Musketeer on the Rooftop", id: "be39ff3d-da4d-4749-8020-4b505f3d45d7", sec: 187 },
    { title: "Ore Dust and Starlight", id: "a2d368fc-2f9d-42f0-8c19-38913b58c41c", sec: 189 },
    { title: "Brass Gears Turning", id: "d56dd83e-5048-42a0-b7cd-0b719498cfb1", sec: 121 },
    { title: "Last Shift Bell", id: "c4d93f18-9340-46a7-9a4e-34850d2a808c", sec: 183 },
    { title: "Embers Over the Markets", id: "22ff87d3-2bdf-4ec3-865d-35a12686cea6", sec: 193 },
  ],
  "Bastok Iron Metal (Side A)": [
    { title: "Musketeers of the Iron Gate", id: "117fa84d-77c8-470e-88a8-bf200ef5a7cd", sec: 169 },
    { title: "Zeruhn Mine Shift", id: "27b8d1b9-543a-47ed-99e4-2ea0eae9deb1", sec: 158 },
    { title: "Galka Work Song", id: "007605e8-7539-4c80-b8a1-924d231fc618", sec: 189 },
    { title: "Ashes of the Old Furnace", id: "b5e44ba7-94ea-4a8d-9da3-d35047b9897e", sec: 190 },
    { title: "Banner of the Cobalt Cog", id: "2767f131-1374-40e1-8426-5a735bf9b705", sec: 217 },
    { title: "Quadav Raid on the Ridge", id: "84729d6f-6246-4390-9a82-20b7a5913a3e", sec: 174 },
    { title: "Forge-Smoke Requiem", id: "9bb4d789-57d9-40b2-bbb3-f45b1fb90bc6", sec: 214 },
    { title: "Steam Engine Overdrive", id: "e5d5db69-0894-4b50-bc40-bb753a252193", sec: 160 },
    { title: "Mythril Hearts", id: "e1150ebb-1298-4448-9fd4-9d5f1d87dc03", sec: 227 },
    { title: "Last Watch on the Ramparts", id: "0d7de455-43fe-439e-939c-4f308f46a194", sec: 238 },
  ],
  "Bastok Iron Metal (Side B)": [
    { title: "Musketeers of the Iron Gate", id: "bbdf851b-fd88-4b85-9a10-988558e3bdbd", sec: 188 },
    { title: "Zeruhn Mine Shift", id: "56e213d9-d152-4d7c-95da-828d959a2112", sec: 200 },
    { title: "Galka Work Song", id: "436deac8-ff2f-4414-a1cd-fc52ff054e6d", sec: 134 },
    { title: "Ashes of the Old Furnace", id: "7eb6107b-148b-499b-8216-05fd6b1af621", sec: 73 },
    { title: "Banner of the Cobalt Cog", id: "fc094c61-412e-4a4d-8a29-fbb90cfaacf2", sec: 224 },
    { title: "Quadav Raid on the Ridge", id: "0b941046-8502-4898-9e59-fb154bd72550", sec: 172 },
    { title: "Forge-Smoke Requiem", id: "94506bca-db15-4f07-a57c-67f86dace553", sec: 226 },
    { title: "Steam Engine Overdrive", id: "a94ca770-bd4f-4864-ae51-d06ac45df29c", sec: 184 },
    { title: "Mythril Hearts", id: "0379fa51-a9f5-48d0-b23d-55466e1772e6", sec: 249 },
    { title: "Last Watch on the Ramparts", id: "d035a3fc-9d33-4bac-9fb6-b0026fda5eb9", sec: 206 },
  ],
};

// Suno playlist ids, one per album (the "Album on Suno" link in the Music panel).
// Note: Suno lists playlist songs newest first, so the order there is reversed.
window.SUNO_PLAYLISTS = {
  "Bastok Nightshift (Side A)": "8611807a-13a3-4964-bdbb-3f2b86a5026c",
  "Bastok Nightshift (Side B)": "e31d6060-8d14-4561-8d4c-6d970a380a38",
  "Bastok Iron Metal (Side A)": "1d4d255b-32b9-4464-9c90-444775c876d6",
  "Bastok Iron Metal (Side B)": "1ef73443-020a-4f56-9920-cec2ba47dbd0",
};
