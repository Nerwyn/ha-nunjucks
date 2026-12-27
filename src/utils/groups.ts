import { HassEntityState, HassEntityStates } from 'home-assistant-js-websocket';

export function expand(
	...args: (string | HassEntityState | HassEntityStates)[]
) {
	const hass = window.haNunjucks.hass;
	const res: HassEntityState[] = [];
	for (let entity of args.flat(Infinity)) {
		if (typeof entity == 'string') {
			entity = hass.states[entity];
		}
		if (entity) {
			if (Array.isArray(entity.attributes?.entity_id)) {
				res.push(...expand(...entity.attributes?.entity_id));
			} else if ((entity as HassEntityState)?.attributes?.persons) {
				res.push(...expand(...(entity as HassEntityState).attributes.persons));
			} else {
				if ((entity as HassEntityState).entity_id) {
					res.push(entity as HassEntityState);
				} else {
					const entities = Object.values(entity);
					if ((entities[0] as HassEntityState)?.entity_id) {
						res.push(...entities);
					} else {
						for (const domain of entities) {
							const stateObjects = Object.values(domain as HassEntityStates);
							for (const stateObj of stateObjects) {
								if (stateObj?.attributes?.persons) {
									res.push(...expand(...stateObj.attributes.persons));
								} else {
									res.push(stateObj);
								}
							}
						}
					}
				}
			}
		}
	}
	return res
		.filter(
			(value, index, self) =>
				index == self.findIndex((obj) => obj.entity_id == value.entity_id),
		)
		.sort((a, b) => a.entity_id.localeCompare(b.entity_id));
}
