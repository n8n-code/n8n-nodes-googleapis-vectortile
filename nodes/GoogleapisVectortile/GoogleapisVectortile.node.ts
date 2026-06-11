import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { terraintilesDescription } from './resources/terraintiles';

export class GoogleapisVectortile implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Googleapis Vectortile',
		name: 'N8nDevGoogleapisVectortile',
		icon: { light: 'file:./googleapis-vectortile.svg', dark: 'file:./googleapis-vectortile.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Serves vector tiles containing geospatial data.',
		defaults: { name: 'Googleapis Vectortile' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevGoogleapisVectortileApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Terraintiles",
					"value": "Terraintiles",
					"description": ""
				}
			],
			"default": ""
		},
		...terraintilesDescription
		],
	};
}
