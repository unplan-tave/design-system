/** Figma TAVE Unplan v2 foundations. */
export const figmaVariables = {
  "Grayscale/900": "#040506",
  "Grayscale/000": "#FFFFFF",
  "Sub/Sub": "#F15E5E",
  "Main/Main": "#248DFE",
  "Tag/1": "#4275DD",
  "Tag/2": "#F8A03A",
  "Tag/3": "#47B399",
  "Tag/4": "#D288DD",
  "Tag/5": "#6C5DA1",
  "Tag/6": "#E56767",
  "Grayscale/Opacity/150": "rgba(255, 255, 255, 0.5)",
  "Grayscale/Opacity/120": "rgba(255, 255, 255, 0.2)",
  "Grayscale/Opacity/950": "rgba(4, 5, 6, 0.5)",
  "Main/Dark": "#007BFF",
  "Main/20%": "rgba(36, 141, 254, 0.2)",
  "Sub/10%": "rgba(241, 94, 94, 0.1)",
  "Radius/L": 16,
  "Radius/M": 12,
  "Radius/S": 8,
  "Radius/Full": 999,
  "SS": 4,
  "Sub/20%": "rgba(241, 94, 94, 0.2)",
  "Main/50%": "rgba(36, 141, 254, 0.5)",
  "Main/Light": "#6AB2FF",
  "Grayscale/100": "#F6F8FB",
  "Grayscale/200": "#D3DCE8",
  "Grayscale/300": "#ADBBCC",
  "Grayscale/400": "#8B9AA9",
  "Grayscale/500": "#6D7A88",
  "Grayscale/600": "#555D66",
  "Grayscale/700": "#3D4146",
  "Grayscale/800": "#232426",
  "Bottomsheet": 36
} as const;

export const figmaTextStyles = {
  "caption XS": {
    "fontName": {
      "family": "Pretendard",
      "style": "Regular"
    },
    "fontSize": 12,
    "lineHeight": {
      "unit": "PERCENT",
      "value": 160.0000023841858
    },
    "letterSpacing": {
      "unit": "PERCENT",
      "value": -2
    },
    "textCase": "ORIGINAL",
    "textDecoration": "NONE"
  },
  "Body S": {
    "fontName": {
      "family": "Pretendard",
      "style": "Light"
    },
    "fontSize": 14,
    "lineHeight": {
      "unit": "PERCENT",
      "value": 160.0000023841858
    },
    "letterSpacing": {
      "unit": "PERCENT",
      "value": -2
    },
    "textCase": "ORIGINAL",
    "textDecoration": "NONE"
  },
  "Body M": {
    "fontName": {
      "family": "Pretendard",
      "style": "Regular"
    },
    "fontSize": 16,
    "lineHeight": {
      "unit": "PERCENT",
      "value": 160.0000023841858
    },
    "letterSpacing": {
      "unit": "PERCENT",
      "value": -2
    },
    "textCase": "ORIGINAL",
    "textDecoration": "NONE"
  },
  "Title S": {
    "fontName": {
      "family": "Pretendard",
      "style": "SemiBold"
    },
    "fontSize": 18,
    "lineHeight": {
      "unit": "PERCENT",
      "value": 160.0000023841858
    },
    "letterSpacing": {
      "unit": "PERCENT",
      "value": -2
    },
    "textCase": "ORIGINAL",
    "textDecoration": "NONE"
  },
  "Title M": {
    "fontName": {
      "family": "Pretendard",
      "style": "Bold"
    },
    "fontSize": 20,
    "lineHeight": {
      "unit": "PERCENT",
      "value": 160.0000023841858
    },
    "letterSpacing": {
      "unit": "PERCENT",
      "value": -2
    },
    "textCase": "ORIGINAL",
    "textDecoration": "NONE"
  },
  "Title L": {
    "fontName": {
      "family": "Pretendard",
      "style": "Bold"
    },
    "fontSize": 24,
    "lineHeight": {
      "unit": "PERCENT",
      "value": 139.9999976158142
    },
    "letterSpacing": {
      "unit": "PERCENT",
      "value": -2
    },
    "textCase": "ORIGINAL",
    "textDecoration": "NONE"
  },
  "Display": {
    "fontName": {
      "family": "Pretendard",
      "style": "ExtraBold"
    },
    "fontSize": 32,
    "lineHeight": {
      "unit": "PERCENT",
      "value": 160.0000023841858
    },
    "letterSpacing": {
      "unit": "PERCENT",
      "value": -2
    },
    "textCase": "ORIGINAL",
    "textDecoration": "NONE"
  }
} as const;

export const figmaPaintStyles = {
  "Button": [
    {
      "type": "GRADIENT_RADIAL",
      "visible": true,
      "opacity": 1,
      "blendMode": "NORMAL",
      "gradientStops": [
        {
          "color": {
            "r": 0.1411764705882353,
            "g": 0.5529411764705883,
            "b": 0.996078431372549,
            "a": 0.2
          },
          "position": 0,
          "boundVariables": {
            "color": {
              "type": "VARIABLE_ALIAS",
              "name": "Main/20%"
            }
          }
        },
        {
          "color": {
            "r": 0.1411764705882353,
            "g": 0.5529411764705883,
            "b": 0.996078431372549,
            "a": 1
          },
          "position": 1,
          "boundVariables": {
            "color": {
              "type": "VARIABLE_ALIAS",
              "name": "Main/Main"
            }
          }
        }
      ],
      "gradientTransform": [
        [
          6.123234262925839e-17,
          1,
          0
        ],
        [
          -1,
          6.123234262925839e-17,
          1
        ]
      ]
    }
  ],
  "Background": [
    {
      "type": "GRADIENT_RADIAL",
      "visible": true,
      "opacity": 0.5,
      "blendMode": "NORMAL",
      "gradientStops": [
        {
          "color": {
            "r": 0.1411764770746231,
            "g": 0.5529412031173706,
            "b": 0.9960784316062927,
            "a": 0.800000011920929
          },
          "position": 0,
          "boundVariables": {}
        },
        {
          "color": {
            "r": 1,
            "g": 1,
            "b": 1,
            "a": 1
          },
          "position": 1,
          "boundVariables": {}
        }
      ],
      "gradientTransform": [
        [
          6.123234262925839e-17,
          1,
          0
        ],
        [
          -1,
          6.123234262925839e-17,
          1
        ]
      ]
    }
  ],
  "ConditionBlob100": [
    {
      "type": "GRADIENT_RADIAL",
      "visible": true,
      "opacity": 1,
      "blendMode": "NORMAL",
      "gradientStops": [
        {
          "color": {
            "r": 0.46666666865348816,
            "g": 0.49803921580314636,
            "b": 0.5333333611488342,
            "a": 0
          },
          "position": 0,
          "boundVariables": {}
        },
        {
          "color": {
            "r": 0.46666666865348816,
            "g": 0.49803921580314636,
            "b": 0.5333333611488342,
            "a": 0.30000001192092896
          },
          "position": 0.5,
          "boundVariables": {}
        },
        {
          "color": {
            "r": 0.42745098039215684,
            "g": 0.47843137254901963,
            "b": 0.5333333333333333,
            "a": 1
          },
          "position": 1,
          "boundVariables": {
            "color": {
              "type": "VARIABLE_ALIAS",
              "name": "Grayscale/500"
            }
          }
        }
      ],
      "gradientTransform": [
        [
          0.2939007580280304,
          0.9220439791679382,
          -0.015051941387355328
        ],
        [
          -0.5985323786735535,
          0.09843657165765762,
          0.6498239636421204
        ]
      ]
    },
    {
      "type": "SOLID",
      "visible": true,
      "opacity": 1,
      "blendMode": "OVERLAY",
      "color": {
        "r": 0.25882354378700256,
        "g": 0.4588235318660736,
        "b": 0.8666666746139526
      },
      "boundVariables": {}
    },
    {
      "type": "GRADIENT_LINEAR",
      "visible": true,
      "opacity": 0.20000000298023224,
      "blendMode": "NORMAL",
      "gradientStops": [
        {
          "color": {
            "r": 1,
            "g": 1,
            "b": 1,
            "a": 1
          },
          "position": 0,
          "boundVariables": {}
        },
        {
          "color": {
            "r": 0.6784313725490196,
            "g": 0.7333333333333333,
            "b": 0.8,
            "a": 1
          },
          "position": 1,
          "boundVariables": {
            "color": {
              "type": "VARIABLE_ALIAS",
              "name": "Grayscale/300"
            }
          }
        }
      ],
      "gradientTransform": [
        [
          0.8534411787986755,
          1.1092967987060547,
          -0.5360174179077148
        ],
        [
          -1.1092967987060547,
          0.4403453469276428,
          0.6143030524253845
        ]
      ]
    }
  ]
} as const;

export const figmaEffectStyles = {
  "card": [
    {
      "type": "DROP_SHADOW",
      "visible": true,
      "radius": 48,
      "boundVariables": {},
      "color": {
        "r": 0.1411764770746231,
        "g": 0.5529412031173706,
        "b": 0.9960784316062927,
        "a": 0.20000000298023224
      },
      "offset": {
        "x": 0,
        "y": 0
      },
      "spread": 7,
      "blendMode": "LINEAR_BURN",
      "showShadowBehindNode": false
    },
    {
      "type": "GLASS",
      "visible": true,
      "radius": 36,
      "boundVariables": {},
      "refraction": 1,
      "depth": 25,
      "lightAngle": -45,
      "lightIntensity": 0.800000011920929,
      "dispersion": 0.6899999976158142,
      "splay": 1
    }
  ],
  "Overlay": [
    {
      "type": "DROP_SHADOW",
      "visible": false,
      "radius": 250,
      "boundVariables": {
        "color": {
          "type": "VARIABLE_ALIAS",
          "name": "Grayscale/700"
        }
      },
      "color": {
        "r": 0.23921568627450981,
        "g": 0.2549019607843137,
        "b": 0.27450980392156865,
        "a": 1
      },
      "offset": {
        "x": 0,
        "y": 0
      },
      "spread": 417,
      "blendMode": "DARKEN",
      "showShadowBehindNode": false
    },
    {
      "type": "BACKGROUND_BLUR",
      "visible": true,
      "radius": 9,
      "boundVariables": {},
      "blurType": "NORMAL"
    }
  ],
  "logo": [
    {
      "type": "INNER_SHADOW",
      "visible": true,
      "radius": 4.483194828033447,
      "boundVariables": {},
      "color": {
        "r": 0.1921568661928177,
        "g": 0.5568627715110779,
        "b": 0.9176470637321472,
        "a": 1
      },
      "offset": {
        "x": -2.2415974140167236,
        "y": -2.2415974140167236
      },
      "spread": 0,
      "blendMode": "NORMAL"
    }
  ]
} as const;

export const figmaGridStyles = {
  "레이아웃그리드": [
    {
      "pattern": "COLUMNS",
      "visible": true,
      "color": {
        "r": 1,
        "g": 0,
        "b": 0,
        "a": 0.05000000074505806
      },
      "gutterSize": 12,
      "alignment": "STRETCH",
      "count": 5,
      "offset": 24,
      "boundVariables": {}
    }
  ],
  "margin_12": [
    {
      "pattern": "COLUMNS",
      "visible": true,
      "color": {
        "r": 1,
        "g": 0,
        "b": 0,
        "a": 0.10000000149011612
      },
      "gutterSize": 20,
      "alignment": "STRETCH",
      "count": 4,
      "offset": 12,
      "boundVariables": {}
    },
    {
      "pattern": "ROWS",
      "visible": true,
      "color": {
        "r": 1,
        "g": 0,
        "b": 0,
        "a": 0.10000000149011612
      },
      "gutterSize": 20,
      "alignment": "STRETCH",
      "count": 1,
      "offset": 64,
      "boundVariables": {}
    },
    {
      "pattern": "ROWS",
      "visible": true,
      "color": {
        "r": 1,
        "g": 0,
        "b": 0,
        "a": 0.10000000149011612
      },
      "gutterSize": 20,
      "alignment": "STRETCH",
      "count": 5,
      "offset": 40,
      "boundVariables": {}
    }
  ],
  "margin_20": [
    {
      "pattern": "COLUMNS",
      "visible": true,
      "color": {
        "r": 1,
        "g": 0,
        "b": 0,
        "a": 0.10000000149011612
      },
      "gutterSize": 8,
      "alignment": "STRETCH",
      "count": 4,
      "offset": 20,
      "boundVariables": {}
    },
    {
      "pattern": "ROWS",
      "visible": true,
      "color": {
        "r": 1,
        "g": 0,
        "b": 0,
        "a": 0.10000000149011612
      },
      "gutterSize": 20,
      "alignment": "STRETCH",
      "count": 1,
      "offset": 64,
      "boundVariables": {}
    },
    {
      "pattern": "ROWS",
      "visible": true,
      "color": {
        "r": 1,
        "g": 0,
        "b": 0,
        "a": 0.10000000149011612
      },
      "gutterSize": 20,
      "alignment": "STRETCH",
      "count": 5,
      "offset": 40,
      "boundVariables": {}
    }
  ],
  "margin_12,28": [
    {
      "pattern": "COLUMNS",
      "visible": true,
      "color": {
        "r": 1,
        "g": 0,
        "b": 0,
        "a": 0.10000000149011612
      },
      "gutterSize": 20,
      "alignment": "STRETCH",
      "count": 4,
      "offset": 28,
      "boundVariables": {}
    },
    {
      "pattern": "COLUMNS",
      "visible": true,
      "color": {
        "r": 1,
        "g": 0,
        "b": 0,
        "a": 0.10000000149011612
      },
      "gutterSize": 20,
      "alignment": "STRETCH",
      "count": 1,
      "offset": 8,
      "boundVariables": {}
    }
  ],
  "Presentation": [
    {
      "pattern": "COLUMNS",
      "visible": true,
      "color": {
        "r": 1,
        "g": 0,
        "b": 0,
        "a": 0.10000000149011612
      },
      "gutterSize": 20,
      "alignment": "STRETCH",
      "count": 5,
      "offset": 60,
      "boundVariables": {}
    }
  ]
} as const;

