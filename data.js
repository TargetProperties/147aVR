var APP_DATA = {
  "scenes": [
    {
      "id": "0-entrance",
      "name": "Entrance",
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
      "faceSize": 1728,
      "initialViewParameters": {
        "yaw": 1.5558446825208048,
        "pitch": 0.23494049194947308,
        "fov": 1.317321793305661
      },
      "linkHotspots": [
        {
          "yaw": 1.6012481284595612,
          "pitch": 0.28144323012250716,
          "rotation": 0,
          "target": "1-landing"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -3.1350571439019053,
          "pitch": 0.24907048089959005,
          "title": "Parking",
          "text": "Parking space available"
        }
      ]
    },
    {
      "id": "1-landing",
      "name": "Landing",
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
      "faceSize": 1728,
      "initialViewParameters": {
        "yaw": 1.0726107803387066,
        "pitch": 0.26696698439372213,
        "fov": 1.317321793305661
      },
      "linkHotspots": [
        {
          "yaw": 0.09795675752138955,
          "pitch": 0.3119382703965279,
          "rotation": 5.497787143782138,
          "target": "0-entrance"
        },
        {
          "yaw": 1.7784608276400737,
          "pitch": 0.33603153040888145,
          "rotation": 0,
          "target": "2-living-room--kitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-living-room--kitchen",
      "name": "Living Room / Kitchen",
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
      "faceSize": 1728,
      "initialViewParameters": {
        "yaw": -1.5678174486098015,
        "pitch": 0.30017984217290206,
        "fov": 1.317321793305661
      },
      "linkHotspots": [
        {
          "yaw": 0.324343781264707,
          "pitch": 0.21191854394569276,
          "rotation": 0,
          "target": "1-landing"
        },
        {
          "yaw": 3.1205275806897372,
          "pitch": 0.4399631933080457,
          "rotation": 0.7853981633974483,
          "target": "4-study"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-bedroom",
      "name": "Bedroom",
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
      "faceSize": 1728,
      "initialViewParameters": {
        "yaw": 2.8180302694054804,
        "pitch": 0.3331910935932463,
        "fov": 1.4076648145445332
      },
      "linkHotspots": [
        {
          "yaw": -0.9011293379822582,
          "pitch": 0.19235016776636193,
          "rotation": 0,
          "target": "4-study"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-study",
      "name": "Study",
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
      "faceSize": 1728,
      "initialViewParameters": {
        "yaw": 1.3589919551319323,
        "pitch": 0.4058416545613035,
        "fov": 1.4076648145445332
      },
      "linkHotspots": [
        {
          "yaw": 0.6258179221656786,
          "pitch": 0.3624736407914675,
          "rotation": 5.497787143782138,
          "target": "2-living-room--kitchen"
        },
        {
          "yaw": 1.358388922153548,
          "pitch": 0.2990642951139826,
          "rotation": 0,
          "target": "5-bathroom"
        },
        {
          "yaw": 2.1720679247341206,
          "pitch": 0.3377142095018648,
          "rotation": 0.7853981633974483,
          "target": "3-bedroom"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -2.111773228055579,
          "pitch": 0.293054316066252,
          "title": "Note",
          "text": "A small store room."
        }
      ]
    },
    {
      "id": "5-bathroom",
      "name": "Bathroom",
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
      "faceSize": 1728,
      "initialViewParameters": {
        "yaw": 0.020670580250776283,
        "pitch": 1.5043758445003963,
        "fov": 1.4076648145445332
      },
      "linkHotspots": [
        {
          "yaw": 0.20232016362399996,
          "pitch": 0.5836581139919357,
          "rotation": 0,
          "target": "4-study"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "147A VR",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
