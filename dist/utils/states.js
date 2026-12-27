export function buildStatesObject() {
    for (const entityId in window.haNunjucks.hass.states) {
        const [domain, id] = entityId.split('.');
        window.haNunjucks.states[domain] ??= {};
        window.haNunjucks.states[domain][id] =
            window.haNunjucks.hass.states[entityId];
    }
}
export function states(entity_id, rounded, with_unit) {
    const hass = window.haNunjucks.hass;
    if (typeof rounded == 'object' && !Array.isArray(rounded)) {
        with_unit = rounded.with_unit ?? with_unit;
        rounded = rounded.rounded ?? undefined;
    }
    try {
        const stateObj = hass.states[entity_id];
        let state = stateObj?.state;
        if (with_unit && rounded == undefined) {
            rounded = true;
        }
        if (rounded && !isNaN(stateObj?.state)) {
            const precision = hass.entities[entity_id]?.display_precision ?? 0;
            state = Number(state).toFixed(precision);
        }
        if (with_unit && stateObj?.attributes?.unit_of_measurement) {
            state = `${state} ${stateObj?.attributes?.unit_of_measurement}`;
        }
        return state;
    }
    catch {
        return undefined;
    }
}
export function is_state(entity_id, value) {
    const hass = window.haNunjucks.hass;
    try {
        const state = states(entity_id);
        if (Array.isArray(value)) {
            return value.includes(state);
        }
        return state == value;
    }
    catch {
        return false;
    }
}
export function state_attr(entity_id, attribute) {
    const hass = window.haNunjucks.hass;
    try {
        return hass.states[entity_id].attributes[attribute];
    }
    catch {
        return undefined;
    }
}
export function is_state_attr(entity_id, attribute, value) {
    const hass = window.haNunjucks.hass;
    try {
        return state_attr(entity_id, attribute) == value;
    }
    catch {
        return false;
    }
}
export function has_value(entity_id) {
    const hass = window.haNunjucks.hass;
    try {
        const state = states(entity_id);
        if ([false, 0, -0, ''].includes(state)) {
            return true;
        }
        else {
            return Boolean(state);
        }
    }
    catch {
        return false;
    }
}
