import type { INodeProperties } from 'n8n-workflow';

export const terraintilesDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Terraintiles"
					]
				}
			},
			"options": [
				{
					"name": "Vectortile Terraintiles Get",
					"value": "Vectortile Terraintiles Get",
					"action": "Vectortile Terraintiles Get",
					"description": "Gets a terrain tile by its tile resource name.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"name\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Terraintiles"
					],
					"operation": [
						"Vectortile Terraintiles Get"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. Resource name of the tile. The tile resource name is prefixed by its collection ID `terraintiles/` followed by the resource ID, which encodes the tile's global x and y coordinates and zoom level as `@,,z`. For example, `terraintiles/@1,2,3z`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Terraintiles"
					],
					"operation": [
						"Vectortile Terraintiles Get"
					]
				}
			}
		},
		{
			"displayName": "Altitude Precision Centimeters",
			"name": "altitudePrecisionCentimeters",
			"description": "The precision of terrain altitudes in centimeters. Possible values: between 1 (cm level precision) and 1,000,000 (10-kilometer level precision).",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "altitudePrecisionCentimeters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Terraintiles"
					],
					"operation": [
						"Vectortile Terraintiles Get"
					]
				}
			}
		},
		{
			"displayName": "Client Info API Client",
			"name": "clientInfo-apiClient",
			"description": "API client name and version. For example, the SDK calling the API. The exact format is up to the client.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "clientInfo.apiClient",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Terraintiles"
					],
					"operation": [
						"Vectortile Terraintiles Get"
					]
				}
			}
		},
		{
			"displayName": "Client Info Application ID",
			"name": "clientInfo-applicationId",
			"description": "Application ID, such as the package name on Android and the bundle identifier on iOS platforms.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "clientInfo.applicationId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Terraintiles"
					],
					"operation": [
						"Vectortile Terraintiles Get"
					]
				}
			}
		},
		{
			"displayName": "Client Info Application Version",
			"name": "clientInfo-applicationVersion",
			"description": "Application version number, such as \"1.2.3\". The exact format is application-dependent.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "clientInfo.applicationVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Terraintiles"
					],
					"operation": [
						"Vectortile Terraintiles Get"
					]
				}
			}
		},
		{
			"displayName": "Client Info Device Model",
			"name": "clientInfo-deviceModel",
			"description": "Device model as reported by the device. The exact format is platform-dependent.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "clientInfo.deviceModel",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Terraintiles"
					],
					"operation": [
						"Vectortile Terraintiles Get"
					]
				}
			}
		},
		{
			"displayName": "Client Info Operating System",
			"name": "clientInfo-operatingSystem",
			"description": "Operating system name and version as reported by the OS. For example, \"Mac OS X 10.10.4\". The exact format is platform-dependent.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "clientInfo.operatingSystem",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Terraintiles"
					],
					"operation": [
						"Vectortile Terraintiles Get"
					]
				}
			}
		},
		{
			"displayName": "Client Info Platform",
			"name": "clientInfo-platform",
			"description": "Platform where the application is running.",
			"default": "PLATFORM_UNSPECIFIED",
			"type": "options",
			"options": [
				{
					"name": "PLATFORM UNSPECIFIED",
					"value": "PLATFORM_UNSPECIFIED"
				},
				{
					"name": "EDITOR",
					"value": "EDITOR"
				},
				{
					"name": "MAC OS",
					"value": "MAC_OS"
				},
				{
					"name": "WINDOWS",
					"value": "WINDOWS"
				},
				{
					"name": "LINUX",
					"value": "LINUX"
				},
				{
					"name": "ANDROID",
					"value": "ANDROID"
				},
				{
					"name": "IOS",
					"value": "IOS"
				},
				{
					"name": "WEB GL",
					"value": "WEB_GL"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "clientInfo.platform",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Terraintiles"
					],
					"operation": [
						"Vectortile Terraintiles Get"
					]
				}
			}
		},
		{
			"displayName": "Client Info User ID",
			"name": "clientInfo-userId",
			"description": "Required. A client-generated user ID. The ID should be generated and persisted during the first user session or whenever a pre-existing ID is not found. The exact format is up to the client. This must be non-empty in a GetFeatureTileRequest (whether via the header or GetFeatureTileRequest.client_info).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "clientInfo.userId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Terraintiles"
					],
					"operation": [
						"Vectortile Terraintiles Get"
					]
				}
			}
		},
		{
			"displayName": "Max Elevation Resolution Cells",
			"name": "maxElevationResolutionCells",
			"description": "The maximum allowed resolution for the returned elevation heightmap. Possible values: between 1 and 1024 (and not less than min_elevation_resolution_cells). Over-sized heightmaps will be non-uniformly down-sampled such that each edge is no longer than this value. Non-uniformity is chosen to maximise the amount of preserved data. For example: Original resolution: 100px (width) * 30px (height) max_elevation_resolution: 30 New resolution: 30px (width) * 30px (height)",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxElevationResolutionCells",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Terraintiles"
					],
					"operation": [
						"Vectortile Terraintiles Get"
					]
				}
			}
		},
		{
			"displayName": "Min Elevation Resolution Cells",
			"name": "minElevationResolutionCells",
			"description": " api-linter: core::0131::request-unknown-fields=disabled aip.dev/not-precedent: Maintaining existing request parameter pattern. The minimum allowed resolution for the returned elevation heightmap. Possible values: between 0 and 1024 (and not more than max_elevation_resolution_cells). Zero is supported for backward compatibility. Under-sized heightmaps will be non-uniformly up-sampled such that each edge is no shorter than this value. Non-uniformity is chosen to maximise the amount of preserved data. For example: Original resolution: 30px (width) * 10px (height) min_elevation_resolution: 30 New resolution: 30px (width) * 30px (height)",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minElevationResolutionCells",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Terraintiles"
					],
					"operation": [
						"Vectortile Terraintiles Get"
					]
				}
			}
		},
		{
			"displayName": "Terrain Formats",
			"name": "terrainFormats",
			"description": "Terrain formats that the client understands.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "terrainFormats",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Terraintiles"
					],
					"operation": [
						"Vectortile Terraintiles Get"
					]
				}
			}
		},
		{
			"displayName": "Enable Modeled Volumes",
			"name": "enableModeledVolumes",
			"description": "Flag indicating whether 3D building models should be enabled. If this is set structures will be returned as 3D modeled volumes rather than 2.5D extruded areas where possible.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "enableModeledVolumes",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Terraintiles"
					],
					"operation": [
						"Vectortile Terraintiles Get"
					]
				}
			}
		},
		{
			"displayName": "Enable Political Features",
			"name": "enablePoliticalFeatures",
			"description": "Flag indicating whether political features should be returned.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "enablePoliticalFeatures",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Terraintiles"
					],
					"operation": [
						"Vectortile Terraintiles Get"
					]
				}
			}
		},
		{
			"displayName": "Enable Private Roads",
			"name": "enablePrivateRoads",
			"description": "Flag indicating whether the returned tile will contain road features that are marked private. Private roads are indicated by the Feature.segment_info.road_info.is_private field.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "enablePrivateRoads",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Terraintiles"
					],
					"operation": [
						"Vectortile Terraintiles Get"
					]
				}
			}
		},
		{
			"displayName": "Enable Unclipped Buildings",
			"name": "enableUnclippedBuildings",
			"description": "Flag indicating whether unclipped buildings should be returned. If this is set, building render ops will extend beyond the tile boundary. Buildings will only be returned on the tile that contains their centroid.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "enableUnclippedBuildings",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Terraintiles"
					],
					"operation": [
						"Vectortile Terraintiles Get"
					]
				}
			}
		},
		{
			"displayName": "Language Code",
			"name": "languageCode",
			"description": "Required. The BCP-47 language code corresponding to the language in which the name was requested, such as \"en-US\" or \"sr-Latn\". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "languageCode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Terraintiles"
					],
					"operation": [
						"Vectortile Terraintiles Get"
					]
				}
			}
		},
		{
			"displayName": "Region Code",
			"name": "regionCode",
			"description": "Required. The Unicode country/region code (CLDR) of the location from which the request is coming from, such as \"US\" and \"419\". For more information, see http://www.unicode.org/reports/tr35/#unicode_region_subtag.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "regionCode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Terraintiles"
					],
					"operation": [
						"Vectortile Terraintiles Get"
					]
				}
			}
		},
];
