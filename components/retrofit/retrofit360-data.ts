export type Fuel = "cng" | "lng";
export type PartKey = "tank" | "engine" | "ecu" | "regulator" | "injectors" | "harness";
export type DetailKey = PartKey | "choose" | "rc";
export type XY = readonly [number, number];
export type Frame = Partial<Record<PartKey, XY>>;
export interface JourneyStep { n: string; owner: string; title: string; text: string }
export const DEFAULT_STEPS: readonly JourneyStep[] = [
  {n:"01",owner:"Your choice",title:"Choose Your Fuel",text:"Choose CNG or LNG based on your vehicle’s eligibility and where your drivers can refuel."},
  {n:"02",owner:"Your choice",title:"Recondition or Replace",text:"Choose between reconditioning your engine with OEM parts and fitting a new OEM long-block engine."},
  {n:"03",owner:"Our role",title:"Approved Kit Installation",text:"We install the CNG or LNG kit approved for your vehicle, including the fuel lines, ECU, injectors and sensors."},
  {n:"04",owner:"Our role",title:"RC Endorsement Support",text:"We help prepare the paperwork for verification so the registering authority can update your RC."},
];
export const PARTS: readonly PartKey[] = ["tank","engine","ecu","regulator","injectors","harness"];
export const PART_NAMES: Record<PartKey,string> = {tank:"Fuel storage",engine:"Engine",ecu:"ECU",regulator:"Regulator",injectors:"Injectors",harness:"ECU wiring"};
export const DEFAULT_DETAIL: readonly DetailKey[] = ["tank","engine","ecu","rc"];
export const STAGE_FOCUS: readonly (readonly PartKey[])[] = [["tank"],["engine"],["tank","ecu","regulator","injectors","harness"],PARTS];
export function getPartDetail(key: DetailKey, fuel: Fuel|null, service: "recondition"|"replace", step: number): readonly [string,string] {
  switch(key){
    case "choose": return ["Choose CNG or LNG","Select a fuel to place its storage tank on the truck."];
    case "tank": return fuel==="lng"?["LNG cryogenic tank","Stores liquefied natural gas at low temperature; can support higher onboard fuel capacity for suitable applications."]:["CNG cylinder bank","Stores compressed natural gas on board, allowing eligible vehicles to use gas alongside diesel."];
    case "engine": return ["Diesel engine",step===1?(service==="recondition"?"Recondition the eligible engine with OEM parts to restore operating condition.":"Fit a new OEM long-block engine where replacement is appropriate."):"Retains the existing powertrain where suitable; reconditioning or replacement supports reliable operation."];
    case "ecu": return ["Electronic Control Unit (ECU)","Uses engine sensor feedback to manage gas injection and coordinate it with diesel operation."];
    case "regulator": return fuel==="lng"?["Vaporiser & regulator","Conditions LNG into gas and regulates delivery pressure for the engine."]:["Pressure regulator","Reduces stored gas pressure to the level required by the fuel delivery system."];
    case "injectors": return ["Gas injectors / rail","Meter gas into the engine for controlled fuel delivery."];
    case "harness": return ["Wiring harness & sensor connection","Connects sensors, ECU and actuators for real-time feedback and controlled operation."];
    case "rc": return ["RC endorsement support","Prepare conversion and inspection documents for the registering authority; approval remains subject to applicable requirements."];
  }
}

export const KIT_COORDS: Record<Fuel, Frame[]> = {
  "cng": [
    {
      "tank": [
        24,
        58
      ],
      "engine": [
        9,
        60
      ],
      "ecu": [
        15.5,
        61.5
      ],
      "regulator": [
        19,
        61
      ],
      "injectors": [
        12,
        63.5
      ],
      "harness": [
        16,
        65
      ]
    },
    {
      "tank": [
        42,
        57
      ],
      "engine": [
        20,
        61
      ],
      "ecu": [
        34,
        61
      ],
      "regulator": [
        37,
        65
      ],
      "injectors": [
        26,
        64
      ],
      "harness": [
        31,
        63
      ]
    },
    {
      "engine": [
        43,
        59
      ],
      "ecu": [
        62,
        58
      ],
      "regulator": [
        62,
        66
      ],
      "injectors": [
        51,
        68
      ],
      "harness": [
        65,
        62
      ]
    },
    {
      "tank": [
        50,
        57
      ],
      "engine": [
        78,
        60
      ],
      "ecu": [
        60,
        61
      ],
      "regulator": [
        57,
        65
      ],
      "injectors": [
        84,
        66
      ],
      "harness": [
        63,
        65
      ]
    },
    {
      "tank": [
        76,
        58
      ],
      "engine": [
        91,
        59
      ],
      "ecu": [
        86,
        62
      ],
      "regulator": [
        81,
        63
      ],
      "injectors": [
        93,
        64
      ],
      "harness": [
        84,
        65
      ]
    },
    {
      "tank": [
        73,
        53
      ],
      "engine": [
        89,
        54
      ],
      "ecu": [
        83,
        55
      ],
      "regulator": [
        80,
        60
      ],
      "injectors": [
        89,
        58
      ],
      "harness": [
        81,
        57
      ]
    },
    {
      "tank": [
        50,
        54
      ],
      "regulator": [
        60,
        56
      ]
    },
    {
      "tank": [
        27,
        55
      ],
      "engine": [
        11,
        56
      ],
      "ecu": [
        17,
        57
      ],
      "regulator": [
        20,
        61
      ],
      "injectors": [
        11,
        61
      ],
      "harness": [
        19,
        60
      ]
    }
  ],
  "lng": [
    {
      "tank": [
        29,
        57
      ],
      "engine": [
        10,
        60
      ],
      "ecu": [
        17,
        60
      ],
      "regulator": [
        19,
        64
      ],
      "injectors": [
        13,
        63
      ],
      "harness": [
        20,
        61
      ]
    },
    {
      "tank": [
        44,
        58
      ],
      "engine": [
        21,
        60
      ],
      "ecu": [
        33,
        58
      ],
      "regulator": [
        34.5,
        65
      ],
      "injectors": [
        27,
        64
      ],
      "harness": [
        37,
        62
      ]
    },
    {
      "engine": [
        43,
        59
      ],
      "ecu": [
        58,
        57
      ],
      "regulator": [
        60,
        65
      ],
      "injectors": [
        50,
        65
      ],
      "harness": [
        62,
        61
      ]
    },
    {
      "tank": [
        54,
        58
      ],
      "engine": [
        77,
        60
      ],
      "ecu": [
        63,
        56
      ],
      "regulator": [
        62,
        64
      ],
      "injectors": [
        70,
        64
      ],
      "harness": [
        59,
        62
      ]
    },
    {
      "tank": [
        70,
        56
      ],
      "engine": [
        89,
        59
      ],
      "ecu": [
        83,
        55
      ],
      "regulator": [
        81,
        61
      ],
      "injectors": [
        90,
        62
      ],
      "harness": [
        80,
        57
      ]
    },
    {
      "tank": [
        77,
        57
      ],
      "engine": [
        92,
        58
      ],
      "ecu": [
        88,
        57
      ],
      "regulator": [
        87,
        63
      ],
      "injectors": [
        93,
        62
      ],
      "harness": [
        86,
        59
      ]
    },
    {
      "tank": [
        50,
        54
      ]
    },
    {
      "tank": [
        22,
        56
      ],
      "engine": [
        8,
        57
      ],
      "ecu": [
        12,
        56
      ],
      "regulator": [
        13,
        63
      ],
      "injectors": [
        7,
        62
      ],
      "harness": [
        14,
        59
      ]
    }
  ]
};

export const CALLOUTS: Frame[] = [
  {
    "tank": [
      32,
      40
    ],
    "engine": [
      6,
      44
    ],
    "ecu": [
      17,
      25
    ],
    "regulator": [
      25,
      77
    ],
    "injectors": [
      9,
      87
    ],
    "harness": [
      40,
      67
    ]
  },
  {
    "tank": [
      48,
      38
    ],
    "engine": [
      10,
      48
    ],
    "ecu": [
      31,
      31
    ],
    "regulator": [
      40,
      81
    ],
    "injectors": [
      18,
      85
    ],
    "harness": [
      31,
      66
    ]
  },
  {
    "engine": [
      26,
      53
    ],
    "ecu": [
      67,
      40
    ],
    "regulator": [
      76,
      72
    ],
    "injectors": [
      44,
      82
    ],
    "harness": [
      61,
      86
    ]
  },
  {
    "tank": [
      52,
      38
    ],
    "engine": [
      90,
      48
    ],
    "ecu": [
      69,
      31
    ],
    "regulator": [
      60,
      81
    ],
    "injectors": [
      82,
      85
    ],
    "harness": [
      69,
      66
    ]
  },
  {
    "tank": [
      68,
      40
    ],
    "engine": [
      94,
      44
    ],
    "ecu": [
      83,
      25
    ],
    "regulator": [
      75,
      77
    ],
    "injectors": [
      91,
      87
    ],
    "harness": [
      60,
      67
    ]
  },
  {
    "tank": [
      68,
      37
    ],
    "engine": [
      94,
      43
    ],
    "ecu": [
      83,
      25
    ],
    "regulator": [
      75,
      77
    ],
    "injectors": [
      91,
      87
    ],
    "harness": [
      60,
      67
    ]
  },
  {
    "tank": [
      45,
      38
    ],
    "regulator": [
      67,
      57
    ]
  },
  {
    "tank": [
      32,
      37
    ],
    "engine": [
      6,
      43
    ],
    "ecu": [
      17,
      25
    ],
    "regulator": [
      25,
      77
    ],
    "injectors": [
      9,
      87
    ],
    "harness": [
      40,
      67
    ]
  }
];

export const KIT_FLIPS: Record<Fuel,number[]> = {"cng": [7], "lng": [3, 7]};

export const STAGE_COORDS: Record<Fuel,Frame[][]> = {
  "cng": [
    [
      {
        "tank": [
          24,
          58
        ]
      },
      {
        "tank": [
          42,
          57
        ]
      },
      {},
      {
        "tank": [
          50,
          57
        ]
      },
      {
        "tank": [
          76,
          58
        ]
      },
      {
        "tank": [
          73,
          53
        ]
      },
      {
        "tank": [
          50,
          54
        ]
      },
      {
        "tank": [
          27,
          55
        ]
      }
    ],
    [
      {
        "tank": [
          24,
          58
        ],
        "engine": [
          9,
          60
        ]
      },
      {
        "tank": [
          42,
          57
        ],
        "engine": [
          20,
          61
        ]
      },
      {
        "engine": [
          43,
          59
        ]
      },
      {
        "tank": [
          50,
          57
        ],
        "engine": [
          78,
          60
        ]
      },
      {
        "tank": [
          76,
          58
        ],
        "engine": [
          91,
          59
        ]
      },
      {
        "tank": [
          73,
          53
        ],
        "engine": [
          89,
          54
        ]
      },
      {
        "tank": [
          50,
          54
        ]
      },
      {
        "tank": [
          27,
          55
        ],
        "engine": [
          11,
          56
        ]
      }
    ]
  ],
  "lng": [
    [
      {
        "tank": [
          29,
          57
        ]
      },
      {
        "tank": [
          44,
          58
        ]
      },
      {},
      {
        "tank": [
          54,
          58
        ]
      },
      {
        "tank": [
          70,
          56
        ]
      },
      {
        "tank": [
          77,
          57
        ]
      },
      {
        "tank": [
          50,
          54
        ]
      },
      {
        "tank": [
          22,
          56
        ]
      }
    ],
    [
      {
        "tank": [
          29,
          57
        ],
        "engine": [
          10,
          60
        ]
      },
      {
        "tank": [
          44,
          58
        ],
        "engine": [
          21,
          60
        ]
      },
      {
        "engine": [
          43,
          59
        ]
      },
      {
        "tank": [
          54,
          58
        ],
        "engine": [
          77,
          60
        ]
      },
      {
        "tank": [
          70,
          56
        ],
        "engine": [
          89,
          59
        ]
      },
      {
        "tank": [
          77,
          57
        ],
        "engine": [
          92,
          58
        ]
      },
      {
        "tank": [
          50,
          54
        ]
      },
      {
        "tank": [
          22,
          56
        ],
        "engine": [
          8,
          57
        ]
      }
    ]
  ]
};

export const STAGE_FLIPS: {bare:number[];cng:number[][];lng:number[][]} = {"bare": [7], "cng": [[7], [7]], "lng": [[3, 7], [3, 7]]};

export function stageFrames(fuel: Fuel|null, step: number): Frame[] {
  return !fuel ? Array.from({length:8},()=>({})) : step<2 ? STAGE_COORDS[fuel][step] : KIT_COORDS[fuel];
}
export function stageImage(fuel: Fuel|null, step: number): string {
  return !fuel ? "truck-bare.webp" : `truck-${fuel}-${step===0?"tank":step===1?"engine":"kit"}.webp`;
}
export function stageFlip(fuel: Fuel|null, step: number, angle: number): boolean {
  return (!fuel?STAGE_FLIPS.bare:step<2?STAGE_FLIPS[fuel][step]:KIT_FLIPS[fuel]).includes(angle);
}
export const ALL_IMAGES = ["truck-bare.webp","truck-cng-tank.webp","truck-lng-tank.webp","truck-cng-engine.webp","truck-lng-engine.webp","truck-cng-kit.webp","truck-lng-kit.webp"] as const;
