// 生成: tools/analyze.py, tools/mitm.c, tools/stm.py
window.PATTERN_DATA = [
 {
  "key": "checkerboard",
  "ja": "市松",
  "en": "Checkerboard",
  "alg": "R2 L2 U2 D2 F2 B2",
  "htm": 6,
  "qtm": 12,
  "state": "UDUDUDUDURLRLRLRLRFBFBFBFBFDUDUDUDUDLRLRLRLRLBFBFBFBFB",
  "order": 2,
  "corner_cycles": [
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ]
  ],
  "edge_cycles": [
   [
    2,
    0
   ],
   [
    2,
    0
   ],
   [
    2,
    0
   ],
   [
    2,
    0
   ],
   [
    2,
    0
   ],
   [
    2,
    0
   ]
  ],
  "two_phase": "B2 F2 L2 R2 D2 U2",
  "two_phase_htm": 6,
  "opt_htm": 6,
  "opt_seq": "U2 D2 R2 L2 F2 B2",
  "best_seq": "R2 L2 U2 D2 F2 B2",
  "best_htm": 6,
  "stm_opt": 3,
  "stm_seq": "M2 E2 S2",
  "moves": {
   "corners": [],
   "edges": [
    [
     "DF",
     "UB",
     0
    ],
    [
     "DR",
     "UL",
     0
    ],
    [
     "DL",
     "UR",
     0
    ],
    [
     "DB",
     "UF",
     0
    ],
    [
     "BL",
     "FR",
     0
    ],
    [
     "FL",
     "BR",
     0
    ],
    [
     "UL",
     "DR",
     0
    ],
    [
     "BR",
     "FL",
     0
    ],
    [
     "UB",
     "DF",
     0
    ],
    [
     "UR",
     "DL",
     0
    ],
    [
     "UF",
     "DB",
     0
    ],
    [
     "FR",
     "BL",
     0
    ]
   ]
  }
 },
 {
  "key": "six-spots",
  "ja": "六点",
  "en": "Six Spots",
  "alg": "U D' R L' F B' U D'",
  "htm": 8,
  "qtm": 8,
  "state": "FFFFUFFFFUUUURUUUURRRRFRRRRBBBBDBBBBDDDDLDDDDLLLLBLLLL",
  "order": 3,
  "corner_cycles": [
   [
    3,
    0
   ],
   [
    3,
    0
   ],
   [
    1,
    1
   ],
   [
    1,
    2
   ]
  ],
  "edge_cycles": [
   [
    3,
    0
   ],
   [
    3,
    0
   ],
   [
    3,
    0
   ],
   [
    3,
    0
   ]
  ],
  "two_phase": "D' U L' R B' F D' U",
  "two_phase_htm": 8,
  "opt_htm": 8,
  "opt_seq": "B' U D' R L' B' F U",
  "best_seq": "U D' R L' F B' U D'",
  "best_htm": 8,
  "stm_opt": 4,
  "stm_seq": "M E' M' E",
  "moves": {
   "corners": [
    [
     "DFL",
     "UBL",
     1
    ],
    [
     "UFL",
     "UBR",
     2
    ],
    [
     "DFR",
     "UFL",
     2
    ],
    [
     "UFR",
     "UFR",
     1
    ],
    [
     "UBR",
     "DFR",
     2
    ],
    [
     "UBL",
     "DBR",
     1
    ],
    [
     "DBR",
     "DFL",
     1
    ],
    [
     "DBL",
     "DBL",
     2
    ]
   ],
   "edges": [
    [
     "FL",
     "UB",
     0
    ],
    [
     "DF",
     "UL",
     1
    ],
    [
     "UF",
     "UR",
     1
    ],
    [
     "FR",
     "UF",
     0
    ],
    [
     "UR",
     "FR",
     1
    ],
    [
     "UL",
     "BR",
     1
    ],
    [
     "UB",
     "DR",
     1
    ],
    [
     "DR",
     "FL",
     1
    ],
    [
     "BR",
     "DF",
     0
    ],
    [
     "DB",
     "DL",
     1
    ],
    [
     "BL",
     "DB",
     0
    ],
    [
     "DL",
     "BL",
     1
    ]
   ]
  }
 },
 {
  "key": "four-spots",
  "ja": "四点",
  "en": "Four Spots",
  "alg": "F2 B2 U D' R2 L2 U D'",
  "htm": 8,
  "qtm": 12,
  "state": "UUUUUUUUULLLLRLLLLBBBBFBBBBDDDDDDDDDRRRRLRRRRFFFFBFFFF",
  "order": 2,
  "corner_cycles": [
   [
    2,
    0
   ],
   [
    2,
    0
   ],
   [
    2,
    0
   ],
   [
    2,
    0
   ]
  ],
  "edge_cycles": [
   [
    2,
    0
   ],
   [
    2,
    0
   ],
   [
    2,
    0
   ],
   [
    2,
    0
   ],
   [
    2,
    0
   ],
   [
    2,
    0
   ]
  ],
  "two_phase": "D B2 F2 D U' L2 R2 U'",
  "two_phase_htm": 8,
  "opt_htm": 8,
  "opt_seq": "D F2 B2 U' D L2 R2 U'",
  "best_seq": "F2 B2 U D' R2 L2 U D'",
  "best_htm": 8,
  "stm_opt": 4,
  "stm_seq": "M2 E M2 E'",
  "moves": {
   "corners": [
    [
     "UFR",
     "UBL",
     0
    ],
    [
     "UFL",
     "UBR",
     0
    ],
    [
     "UBR",
     "UFL",
     0
    ],
    [
     "UBL",
     "UFR",
     0
    ],
    [
     "DBL",
     "DFR",
     0
    ],
    [
     "DFL",
     "DBR",
     0
    ],
    [
     "DBR",
     "DFL",
     0
    ],
    [
     "DFR",
     "DBL",
     0
    ]
   ],
   "edges": [
    [
     "UF",
     "UB",
     0
    ],
    [
     "UR",
     "UL",
     0
    ],
    [
     "UL",
     "UR",
     0
    ],
    [
     "UB",
     "UF",
     0
    ],
    [
     "BL",
     "FR",
     0
    ],
    [
     "FL",
     "BR",
     0
    ],
    [
     "DL",
     "DR",
     0
    ],
    [
     "BR",
     "FL",
     0
    ],
    [
     "DB",
     "DF",
     0
    ],
    [
     "DR",
     "DL",
     0
    ],
    [
     "DF",
     "DB",
     0
    ],
    [
     "FR",
     "BL",
     0
    ]
   ]
  }
 },
 {
  "key": "superflip",
  "ja": "超反転",
  "en": "Superflip",
  "alg": "U R2 F B R B2 R U2 L B2 R U' D' R2 F R' L B2 U2 F2",
  "htm": 20,
  "qtm": 28,
  "state": "UBULURUFURURFRBRDRFUFLFRFDFDFDLDRDBDLULBLFLDLBUBRBLBDB",
  "order": 2,
  "corner_cycles": [
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ]
  ],
  "edge_cycles": [
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    1
   ]
  ],
  "two_phase": "U' R2 U' F2 D' R2 U' B F U2 L' B2 R2 F2 D' U F' U2 L' R'",
  "two_phase_htm": 20,
  "lb_htm": 13,
  "best_seq": "U R2 F B R B2 R U2 L B2 R U' D' R2 F R' L B2 U2 F2",
  "best_htm": 20,
  "stm_lb": 9,
  "moves": {
   "corners": [],
   "edges": [
    [
     "UB",
     "UB",
     1
    ],
    [
     "UL",
     "UL",
     1
    ],
    [
     "UR",
     "UR",
     1
    ],
    [
     "UF",
     "UF",
     1
    ],
    [
     "FR",
     "FR",
     1
    ],
    [
     "BR",
     "BR",
     1
    ],
    [
     "DR",
     "DR",
     1
    ],
    [
     "FL",
     "FL",
     1
    ],
    [
     "DF",
     "DF",
     1
    ],
    [
     "DL",
     "DL",
     1
    ],
    [
     "DB",
     "DB",
     1
    ],
    [
     "BL",
     "BL",
     1
    ]
   ]
  }
 },
 {
  "key": "cube-in-cube",
  "ja": "入子立方",
  "en": "Cube in a Cube",
  "alg": "F L F U' R U F2 L2 U' L' B D' B' L2 U",
  "htm": 15,
  "qtm": 18,
  "state": "FFFFUUFUURRURRUUUURFFRFFRRRBBBDDBDDBDDDLLDLLDLLLLBBLBB",
  "order": 3,
  "corner_cycles": [
   [
    3,
    0
   ],
   [
    3,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ]
  ],
  "edge_cycles": [
   [
    3,
    0
   ],
   [
    3,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ]
  ],
  "two_phase": "U2 R2 F2 U B2 D' L' F L' F L' F D B2 U",
  "two_phase_htm": 15,
  "lb_htm": 13,
  "best_seq": "F L F U' R U F2 L2 U' L' B D' B' L2 U",
  "best_htm": 15,
  "stm_lb": 9,
  "moves": {
   "corners": [
    [
     "DFL",
     "UBL",
     1
    ],
    [
     "UFL",
     "UBR",
     2
    ],
    [
     "DFR",
     "UFL",
     2
    ],
    [
     "UBR",
     "DFR",
     2
    ],
    [
     "UBL",
     "DBR",
     1
    ],
    [
     "DBR",
     "DFL",
     1
    ]
   ],
   "edges": [
    [
     "FL",
     "UB",
     0
    ],
    [
     "DF",
     "UL",
     1
    ],
    [
     "UL",
     "BR",
     1
    ],
    [
     "UB",
     "DR",
     1
    ],
    [
     "DR",
     "FL",
     1
    ],
    [
     "BR",
     "DF",
     0
    ]
   ]
  }
 },
 {
  "key": "cube3",
  "ja": "三重入子立方",
  "en": "Cube in a Cube in a Cube",
  "alg": "U' L' U' F' R2 B' R F U B2 U B' L U' F U R F'",
  "htm": 18,
  "qtm": 20,
  "state": "RRRRUURUFURFRRFFFFUFRUFFUUULLLDDLBDLBBBLLBDLBDDDDBBDBL",
  "order": 3,
  "corner_cycles": [
   [
    3,
    0
   ],
   [
    3,
    0
   ],
   [
    1,
    1
   ],
   [
    1,
    2
   ]
  ],
  "edge_cycles": [
   [
    3,
    0
   ],
   [
    3,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ]
  ],
  "two_phase": "U' L2 F2 D' L' D U2 R U' R' U2 R2 U F' L' U R'",
  "two_phase_htm": 17,
  "lb_htm": 13,
  "best_seq": "U' L2 F2 D' L' D U2 R U' R' U2 R2 U F' L' U R'",
  "best_htm": 17,
  "stm_lb": 9,
  "moves": {
   "corners": [
    [
     "DBR",
     "UBL",
     2
    ],
    [
     "DFR",
     "UBR",
     1
    ],
    [
     "UBR",
     "UFL",
     1
    ],
    [
     "UFR",
     "UFR",
     1
    ],
    [
     "UFL",
     "DFR",
     1
    ],
    [
     "DFL",
     "DBR",
     2
    ],
    [
     "UBL",
     "DFL",
     2
    ],
    [
     "DBL",
     "DBL",
     2
    ]
   ],
   "edges": [
    [
     "DR",
     "UB",
     1
    ],
    [
     "BR",
     "UL",
     1
    ],
    [
     "DF",
     "BR",
     0
    ],
    [
     "FL",
     "DR",
     1
    ],
    [
     "UB",
     "FL",
     0
    ],
    [
     "UL",
     "DF",
     1
    ]
   ]
  }
 },
 {
  "key": "plummer",
  "ja": "プラマー十字",
  "en": "Plummer's Cross",
  "alg": "R2 L' D F2 R' D' R' L U' D R D B2 R' U D2",
  "htm": 16,
  "qtm": 20,
  "state": "RURUUURURFRFRRRFRFUFUFFFUFULDLDDDLDLBLBLLLBLBDBDBBBDBD",
  "order": 3,
  "corner_cycles": [
   [
    3,
    0
   ],
   [
    3,
    0
   ],
   [
    1,
    2
   ],
   [
    1,
    1
   ]
  ],
  "edge_cycles": [
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ]
  ],
  "two_phase": "F2 U R2 D' U B2 L2 R2 U R B2 F2 D2 U2 L' F2 R2",
  "two_phase_htm": 17,
  "lb_htm": 13,
  "best_seq": "R2 L' D F2 R' D' R' L U' D R D B2 R' U D2",
  "best_htm": 16,
  "stm_lb": 9,
  "moves": {
   "corners": [
    [
     "DBR",
     "UBL",
     2
    ],
    [
     "DFR",
     "UBR",
     1
    ],
    [
     "UBR",
     "UFL",
     1
    ],
    [
     "UFR",
     "UFR",
     2
    ],
    [
     "UFL",
     "DFR",
     1
    ],
    [
     "DFL",
     "DBR",
     2
    ],
    [
     "UBL",
     "DFL",
     2
    ],
    [
     "DBL",
     "DBL",
     1
    ]
   ],
   "edges": []
  }
 },
 {
  "key": "christman",
  "ja": "クリスマン十字",
  "en": "Christman's Cross",
  "alg": "U F B' L2 U2 L2 F' B U2 L2 U",
  "htm": 11,
  "qtm": 16,
  "state": "DUDUUUDUDFRFRRRFRFRFRFFFRFRUDUDDDUDUBLBLLLBLBLBLBBBLBL",
  "order": 2,
  "corner_cycles": [
   [
    2,
    0
   ],
   [
    2,
    0
   ],
   [
    2,
    0
   ],
   [
    2,
    0
   ]
  ],
  "edge_cycles": [
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ]
  ],
  "two_phase": "D2 U' B2 L2 R2 D2 U2 F2 L2 R2 U'",
  "two_phase_htm": 11,
  "opt_htm": 11,
  "opt_seq": "U' D2 B2 R2 L2 D2 U2 F2 L2 R2 U'",
  "best_seq": "U F B' L2 U2 L2 F' B U2 L2 U",
  "best_htm": 11,
  "stm_opt": 8,
  "stm_seq": "U B2 M2 E2 F2 E2 M2 U'",
  "moves": {
   "corners": [
    [
     "DBL",
     "UBL",
     0
    ],
    [
     "DFL",
     "UBR",
     0
    ],
    [
     "DBR",
     "UFL",
     0
    ],
    [
     "DFR",
     "UFR",
     0
    ],
    [
     "UFR",
     "DFR",
     0
    ],
    [
     "UFL",
     "DBR",
     0
    ],
    [
     "UBR",
     "DFL",
     0
    ],
    [
     "UBL",
     "DBL",
     0
    ]
   ],
   "edges": []
  }
 },
 {
  "key": "wire",
  "ja": "鋼線",
  "en": "Wire",
  "alg": "R L F B R L F B R L F B R2 B2 L2 R2 B2 L2",
  "htm": 18,
  "qtm": 24,
  "state": "UUUUUUUUURLLRRRLLRBBFFFFFBBDDDDDDDDDLRRLLLRRLFFBBBBBFF",
  "order": 2,
  "corner_cycles": [
   [
    1,
    0
   ],
   [
    2,
    0
   ],
   [
    1,
    0
   ],
   [
    2,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ]
  ],
  "edge_cycles": [
   [
    2,
    0
   ],
   [
    2,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    2,
    0
   ],
   [
    1,
    0
   ],
   [
    2,
    0
   ],
   [
    1,
    0
   ]
  ],
  "two_phase": "U L2 B' L2 D2 U2 R2 F' R2 U'",
  "two_phase_htm": 10,
  "opt_htm": 10,
  "opt_seq": "U L2 B' L2 U2 D2 R2 F' R2 U'",
  "best_seq": "U L2 B' L2 D2 U2 R2 F' R2 U'",
  "best_htm": 10,
  "stm_lb": 9,
  "moves": {
   "corners": [
    [
     "UFL",
     "UBR",
     0
    ],
    [
     "UBR",
     "UFL",
     0
    ],
    [
     "DBL",
     "DFR",
     0
    ],
    [
     "DFR",
     "DBL",
     0
    ]
   ],
   "edges": [
    [
     "UF",
     "UB",
     0
    ],
    [
     "UR",
     "UL",
     0
    ],
    [
     "UL",
     "UR",
     0
    ],
    [
     "UB",
     "UF",
     0
    ],
    [
     "DL",
     "DR",
     0
    ],
    [
     "DB",
     "DF",
     0
    ],
    [
     "DR",
     "DL",
     0
    ],
    [
     "DF",
     "DB",
     0
    ]
   ]
  }
 },
 {
  "key": "tetris",
  "ja": "積木",
  "en": "Tetris",
  "alg": "L R F B U' D' L' R'",
  "htm": 8,
  "qtm": 8,
  "state": "FFBFUBFBBUDDURDUUDRLLRFLRRLBBFBDFBFFUDDULDUUDLRRLBRLLR",
  "order": 6,
  "corner_cycles": [
   [
    2,
    2
   ],
   [
    2,
    1
   ],
   [
    2,
    1
   ],
   [
    2,
    2
   ]
  ],
  "edge_cycles": [
   [
    6,
    0
   ],
   [
    6,
    0
   ]
  ],
  "two_phase": "L R B F D' U' L' R'",
  "two_phase_htm": 8,
  "opt_htm": 8,
  "opt_seq": "R L F B U' D' L' R'",
  "best_seq": "L R F B U' D' L' R'",
  "best_htm": 8,
  "stm_opt": 8,
  "stm_seq": "M' R2 E' U2 R2 M U2 E",
  "moves": {
   "corners": [
    [
     "UFR",
     "UBL",
     1
    ],
    [
     "DBL",
     "UBR",
     2
    ],
    [
     "DFR",
     "UFL",
     2
    ],
    [
     "UBL",
     "UFR",
     1
    ],
    [
     "UFL",
     "DFR",
     2
    ],
    [
     "DFL",
     "DBR",
     1
    ],
    [
     "DBR",
     "DFL",
     1
    ],
    [
     "UBR",
     "DBL",
     2
    ]
   ],
   "edges": [
    [
     "FR",
     "UB",
     0
    ],
    [
     "DF",
     "UL",
     1
    ],
    [
     "DB",
     "UR",
     1
    ],
    [
     "BL",
     "UF",
     0
    ],
    [
     "UL",
     "FR",
     1
    ],
    [
     "DL",
     "BR",
     1
    ],
    [
     "UF",
     "DR",
     1
    ],
    [
     "DR",
     "FL",
     1
    ],
    [
     "BR",
     "DF",
     0
    ],
    [
     "UB",
     "DL",
     1
    ],
    [
     "FL",
     "DB",
     0
    ],
    [
     "UR",
     "BL",
     1
    ]
   ]
  }
 },
 {
  "key": "anaconda",
  "ja": "大蛇",
  "en": "Anaconda",
  "alg": "L U B' U' R L' B R' F B' D R D' F'",
  "htm": 14,
  "qtm": 14,
  "state": "FUFUUFFFFUUUURRURURRRFFRRFRBDBBDDBBBDLDDLLDDDLBLBBLLLL",
  "order": 3,
  "corner_cycles": [
   [
    3,
    0
   ],
   [
    3,
    0
   ],
   [
    1,
    1
   ],
   [
    1,
    2
   ]
  ],
  "edge_cycles": [
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    3,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    3,
    0
   ]
  ],
  "two_phase": "U B2 L D B' F L' D U' L' R F' D2 R'",
  "two_phase_htm": 14,
  "lb_htm": 13,
  "best_seq": "L U B' U' R L' B R' F B' D R D' F'",
  "best_htm": 14,
  "stm_lb": 9,
  "moves": {
   "corners": [
    [
     "DFL",
     "UBL",
     1
    ],
    [
     "UFL",
     "UBR",
     2
    ],
    [
     "DFR",
     "UFL",
     2
    ],
    [
     "UFR",
     "UFR",
     1
    ],
    [
     "UBR",
     "DFR",
     2
    ],
    [
     "UBL",
     "DBR",
     1
    ],
    [
     "DBR",
     "DFL",
     1
    ],
    [
     "DBL",
     "DBL",
     2
    ]
   ],
   "edges": [
    [
     "UF",
     "UR",
     1
    ],
    [
     "FR",
     "UF",
     0
    ],
    [
     "UR",
     "FR",
     1
    ],
    [
     "DB",
     "DL",
     1
    ],
    [
     "BL",
     "DB",
     0
    ],
    [
     "DL",
     "BL",
     1
    ]
   ]
  }
 },
 {
  "key": "python",
  "ja": "錦蛇",
  "en": "Python",
  "alg": "F2 R' B' U R' L F' L F' B D' R B L2",
  "htm": 14,
  "qtm": 16,
  "state": "DUDDUDDUDFFFFRRFRFRFRFFRRRRUUUDDDUUUBBBBLLBLBLBLBBLLLL",
  "order": 2,
  "corner_cycles": [
   [
    2,
    0
   ],
   [
    2,
    0
   ],
   [
    2,
    0
   ],
   [
    2,
    0
   ]
  ],
  "edge_cycles": [
   [
    1,
    0
   ],
   [
    2,
    0
   ],
   [
    2,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    1
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    1
   ]
  ],
  "two_phase": "R2 D B2 R B' D B' L2 D' L2 B' D' B R",
  "two_phase_htm": 14,
  "lb_htm": 13,
  "best_seq": "F2 R' B' U R' L F' L F' B D' R B L2",
  "best_htm": 14,
  "stm_lb": 9,
  "moves": {
   "corners": [
    [
     "DBL",
     "UBL",
     0
    ],
    [
     "DFL",
     "UBR",
     0
    ],
    [
     "DBR",
     "UFL",
     0
    ],
    [
     "DFR",
     "UFR",
     0
    ],
    [
     "UFR",
     "DFR",
     0
    ],
    [
     "UFL",
     "DBR",
     0
    ],
    [
     "UBR",
     "DFL",
     0
    ],
    [
     "UBL",
     "DBL",
     0
    ]
   ],
   "edges": [
    [
     "DB",
     "UL",
     0
    ],
    [
     "DF",
     "UR",
     0
    ],
    [
     "FR",
     "FR",
     1
    ],
    [
     "UR",
     "DF",
     0
    ],
    [
     "UL",
     "DB",
     0
    ],
    [
     "BL",
     "BL",
     1
    ]
   ]
  }
 },
 {
  "key": "peaks",
  "ja": "交換峰",
  "en": "Exchanged Peaks",
  "alg": "F2 R2 D R2 U D F2 D' R' D' F L2 F' D R U'",
  "htm": 16,
  "qtm": 21,
  "state": "UUUUUDUDDBBRBRRRRRFLLFFLFFFDDDUDDUUDLLLFLLFFLBBBBBRBRR",
  "order": 2,
  "corner_cycles": [
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    2,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ]
  ],
  "edge_cycles": [
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    2,
    0
   ],
   [
    2,
    0
   ],
   [
    2,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ]
  ],
  "two_phase": "F2 R2 D R2 D U F2 D' R' D' F L2 F' D R U'",
  "two_phase_htm": 16,
  "lb_htm": 13,
  "best_seq": "F2 R2 D R2 U D F2 D' R' D' F L2 F' D R U'",
  "best_htm": 16,
  "stm_lb": 9,
  "moves": {
   "corners": [
    [
     "DBL",
     "UFR",
     0
    ],
    [
     "UFR",
     "DBL",
     0
    ]
   ],
   "edges": [
    [
     "DB",
     "UR",
     0
    ],
    [
     "DL",
     "UF",
     0
    ],
    [
     "BL",
     "FR",
     1
    ],
    [
     "UF",
     "DL",
     0
    ],
    [
     "UR",
     "DB",
     0
    ],
    [
     "FR",
     "BL",
     1
    ]
   ]
  }
 },
 {
  "key": "twister",
  "ja": "捻転",
  "en": "Twister",
  "alg": "F R' U L F' L' F U' R U L' U' L F'",
  "htm": 14,
  "qtm": 14,
  "state": "RURRUURUURRFRRFFRFUFFFFFUUULLLDDDDDLBBBLLLLLBDBDDBBDBB",
  "order": 3,
  "corner_cycles": [
   [
    3,
    0
   ],
   [
    3,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ]
  ],
  "edge_cycles": [
   [
    1,
    0
   ],
   [
    3,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ]
  ],
  "two_phase": "U' F2 U F' R2 F R U2 R2 U2 R' U' F2 U",
  "two_phase_htm": 14,
  "lb_htm": 13,
  "best_seq": "F R' U L F' L' F U' R U L' U' L F'",
  "best_htm": 14,
  "stm_lb": 9,
  "moves": {
   "corners": [
    [
     "DBR",
     "UBL",
     2
    ],
    [
     "DFR",
     "UBR",
     1
    ],
    [
     "UBR",
     "UFL",
     1
    ],
    [
     "UFL",
     "DFR",
     1
    ],
    [
     "DFL",
     "DBR",
     2
    ],
    [
     "UBL",
     "DFL",
     2
    ]
   ],
   "edges": [
    [
     "BR",
     "UL",
     1
    ],
    [
     "DF",
     "BR",
     0
    ],
    [
     "UL",
     "DF",
     1
    ]
   ]
  }
 },
 {
  "key": "six-t",
  "ja": "六丁",
  "en": "Six T's",
  "alg": "F2 R2 U2 F' B D2 L2 F B",
  "htm": 9,
  "qtm": 14,
  "state": "DDUUUUDDURLLRRRRLLFFFBFBBFBDUUDDDDUULRRLLLLRRFBFFBFBBB",
  "order": 6,
  "corner_cycles": [
   [
    3,
    0
   ],
   [
    3,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ]
  ],
  "edge_cycles": [
   [
    2,
    0
   ],
   [
    2,
    0
   ],
   [
    2,
    0
   ],
   [
    2,
    0
   ],
   [
    2,
    0
   ],
   [
    2,
    0
   ]
  ],
  "two_phase": "D2 B2 L2 D U' R2 F2 D' U'",
  "two_phase_htm": 9,
  "opt_htm": 9,
  "opt_seq": "D2 B2 L2 U' D R2 F2 D' U'",
  "best_seq": "F2 R2 U2 F' B D2 L2 F B",
  "best_htm": 9,
  "stm_opt": 8,
  "stm_seq": "R2 U2 M F2 D2 M F2 R2",
  "moves": {
   "corners": [
    [
     "DFL",
     "UBL",
     0
    ],
    [
     "UFL",
     "UBR",
     0
    ],
    [
     "DFR",
     "UFL",
     0
    ],
    [
     "UBR",
     "DFR",
     0
    ],
    [
     "UBL",
     "DBR",
     0
    ],
    [
     "DBR",
     "DFL",
     0
    ]
   ],
   "edges": [
    [
     "DB",
     "UB",
     0
    ],
    [
     "UR",
     "UL",
     0
    ],
    [
     "UL",
     "UR",
     0
    ],
    [
     "DF",
     "UF",
     0
    ],
    [
     "BR",
     "FR",
     0
    ],
    [
     "FR",
     "BR",
     0
    ],
    [
     "DL",
     "DR",
     0
    ],
    [
     "BL",
     "FL",
     0
    ],
    [
     "UF",
     "DF",
     0
    ],
    [
     "DR",
     "DL",
     0
    ],
    [
     "UB",
     "DB",
     0
    ],
    [
     "FL",
     "BL",
     0
    ]
   ]
  }
 },
 {
  "key": "chicken",
  "ja": "捻鶏足",
  "en": "Twisted Chicken Feet",
  "alg": "F L' D F' U' B U F U' F R' F2 L U' R' D2",
  "htm": 16,
  "qtm": 18,
  "state": "RRRRURRRURFFFRFFFFUUFUFUUUULLLLDLDLLBBBBLBLBBDDDDBDDDB",
  "order": 3,
  "corner_cycles": [
   [
    3,
    0
   ],
   [
    3,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ]
  ],
  "edge_cycles": [
   [
    3,
    0
   ],
   [
    3,
    0
   ],
   [
    3,
    0
   ],
   [
    3,
    0
   ]
  ],
  "two_phase": "D F2 U' B F' L R' D L2 U' B R2 B' U L2 U'",
  "two_phase_htm": 16,
  "lb_htm": 13,
  "best_seq": "F L' D F' U' B U F U' F R' F2 L U' R' D2",
  "best_htm": 16,
  "stm_lb": 9,
  "moves": {
   "corners": [
    [
     "DBR",
     "UBL",
     2
    ],
    [
     "DFR",
     "UBR",
     1
    ],
    [
     "UBR",
     "UFL",
     1
    ],
    [
     "UFL",
     "DFR",
     1
    ],
    [
     "DFL",
     "DBR",
     2
    ],
    [
     "UBL",
     "DFL",
     2
    ]
   ],
   "edges": [
    [
     "DR",
     "UB",
     1
    ],
    [
     "BR",
     "UL",
     1
    ],
    [
     "FR",
     "UR",
     1
    ],
    [
     "UR",
     "UF",
     1
    ],
    [
     "UF",
     "FR",
     0
    ],
    [
     "DF",
     "BR",
     0
    ],
    [
     "FL",
     "DR",
     1
    ],
    [
     "UB",
     "FL",
     0
    ],
    [
     "UL",
     "DF",
     1
    ],
    [
     "BL",
     "DL",
     1
    ],
    [
     "DL",
     "DB",
     1
    ],
    [
     "DB",
     "BL",
     0
    ]
   ]
  }
 },
 {
  "key": "stripes",
  "ja": "縦縞",
  "en": "Vertical Stripes",
  "alg": "F U F R L2 B D' R D2 L D' B R2 L F U F",
  "htm": 17,
  "qtm": 20,
  "state": "UUUUUUUUUBRFBRFBRFLFRLFRLFRDDDDDDDDDFLBFLBFLBRBLRBLRBL",
  "order": 2,
  "corner_cycles": [
   [
    2,
    0
   ],
   [
    2,
    0
   ],
   [
    2,
    0
   ],
   [
    2,
    0
   ]
  ],
  "edge_cycles": [
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    2,
    0
   ],
   [
    1,
    0
   ],
   [
    2,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ],
   [
    1,
    0
   ]
  ],
  "two_phase": "D2 L2 B2 L2 D' L R B L' R B' F L' D' U' F' L R'",
  "two_phase_htm": 18,
  "lb_htm": 13,
  "best_seq": "F U F R L2 B D' R D2 L D' B R2 L F U F",
  "best_htm": 17,
  "stm_lb": 9,
  "moves": {
   "corners": [
    [
     "UFL",
     "UBL",
     0
    ],
    [
     "UFR",
     "UBR",
     0
    ],
    [
     "UBL",
     "UFL",
     0
    ],
    [
     "UBR",
     "UFR",
     0
    ],
    [
     "DBR",
     "DFR",
     0
    ],
    [
     "DFR",
     "DBR",
     0
    ],
    [
     "DBL",
     "DFL",
     0
    ],
    [
     "DFL",
     "DBL",
     0
    ]
   ],
   "edges": [
    [
     "BR",
     "FR",
     1
    ],
    [
     "FR",
     "BR",
     1
    ],
    [
     "BL",
     "FL",
     1
    ],
    [
     "FL",
     "BL",
     1
    ]
   ]
  }
 }
];
