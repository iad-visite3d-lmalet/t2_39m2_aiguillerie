var APP_DATA = {
  "scenes": [
    {
      "id": "0-entree-rue",
      "name": "entree rue",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.6149699306335847,
        "pitch": 0.08798338359728142,
        "fov": 1.4628963779807613
      },
      "linkHotspots": [
        {
          "yaw": -1.4598876664818299,
          "pitch": 0.249817669239917,
          "rotation": 0,
          "target": "1-entree_hall"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-entree_hall",
      "name": "entree_hall",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.570257251588778,
        "pitch": 0.04632142814607043,
        "fov": 1.4628963779807613
      },
      "linkHotspots": [
        {
          "yaw": 1.514704170099641,
          "pitch": 0.10335752263101838,
          "rotation": 0,
          "target": "0-entree-rue"
        },
        {
          "yaw": -1.611629551799691,
          "pitch": 0.24323320092981326,
          "rotation": 0,
          "target": "2-entree_escalier"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-entree_escalier",
      "name": "entree_escalier",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.7391223570856518,
        "pitch": 0.19085836910734777,
        "fov": 1.4628963779807613
      },
      "linkHotspots": [
        {
          "yaw": 0.39936796914023276,
          "pitch": 0.3650313835044088,
          "rotation": 0,
          "target": "1-entree_hall"
        },
        {
          "yaw": -1.2363558028846242,
          "pitch": 0.029204861719705377,
          "rotation": 0,
          "target": "3-palier_1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-palier_1",
      "name": "palier_1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.9891503697712736,
        "pitch": 0.022426721487553536,
        "fov": 1.4628963779807613
      },
      "linkHotspots": [
        {
          "yaw": -0.3252619801420771,
          "pitch": 0.5419121414891244,
          "rotation": 0,
          "target": "2-entree_escalier"
        },
        {
          "yaw": -1.8482210278126097,
          "pitch": 0.2064733527992857,
          "rotation": 0,
          "target": "4-passerelle_1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-passerelle_1",
      "name": "passerelle_1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.713454625270371,
        "pitch": -0.30122937921172266,
        "fov": 1.4628963779807613
      },
      "linkHotspots": [
        {
          "yaw": 1.587244960543579,
          "pitch": 0.029646878950764233,
          "rotation": 0,
          "target": "3-palier_1"
        },
        {
          "yaw": -1.5555684972403423,
          "pitch": 0.12421049518918537,
          "rotation": 0,
          "target": "5-salon"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-salon",
      "name": "salon",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.4534780410797055,
        "pitch": 0.10213488213017641,
        "fov": 1.4628963779807613
      },
      "linkHotspots": [
        {
          "yaw": 1.1325749933022724,
          "pitch": 0.40359085653652116,
          "rotation": 0,
          "target": "4-passerelle_1"
        },
        {
          "yaw": -0.17559589353949256,
          "pitch": 0.25530589426707806,
          "rotation": 0,
          "target": "6-salon_cuisne"
        },
        {
          "yaw": 2.9123298237670223,
          "pitch": 0.29964555856268227,
          "rotation": 0,
          "target": "7-chambre"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-salon_cuisne",
      "name": "salon_cuisne",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 1.2690215351881182,
        "pitch": -0.17149932376069366,
        "fov": 1.4628963779807613
      },
      "linkHotspots": [
        {
          "yaw": -1.6095062887289693,
          "pitch": 0.5938228767137641,
          "rotation": 0,
          "target": "5-salon"
        },
        {
          "yaw": -1.6952851733444145,
          "pitch": 0.21714098266894766,
          "rotation": 0,
          "target": "7-chambre"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-chambre",
      "name": "chambre",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 0.16632514318614433,
        "pitch": 0.0781747833612716,
        "fov": 1.4628963779807613
      },
      "linkHotspots": [
        {
          "yaw": 0.710691469126763,
          "pitch": 0.2828168110681517,
          "rotation": 0,
          "target": "5-salon"
        },
        {
          "yaw": 1.566707495116363,
          "pitch": 0.25076309020098364,
          "rotation": 0,
          "target": "8-sdb"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-sdb",
      "name": "sdb",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.650545800434557,
        "pitch": 0.20575708239901402,
        "fov": 1.4628963779807613
      },
      "linkHotspots": [
        {
          "yaw": 0.68487368128838,
          "pitch": 0.715711872057911,
          "rotation": 0,
          "target": "7-chambre"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "T2_39m2_aiguillerie",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
