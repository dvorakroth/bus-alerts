import { AlertsDbApi } from "./alertsDbApi.js";
import { GtfsDbApi } from "./gtfsDbApi.js";
import { GroupedRoutes } from "./routeGrouping.js";

export type DbLocals = {
    alertsDbApi: AlertsDbApi
    gtfsDbApi: GtfsDbApi
};

export type LinesLocals = {
    groupedRoutes: GroupedRoutes
};

const COORD_REGEX = /^(?<lat>\d+(\.\d+)?)_(?<lon>\d+(\.\d+)?)$/g;
export function tryParsingQueryCoordinate(coordinate: string|undefined): null|[number, number] {
    if (!coordinate) return null;

    const match = coordinate.matchAll(COORD_REGEX).next().value;
    if (!match) return null;

    return [
        Math.round(parseFloat(match.groups!["lat"]!) * 1_000_000) / 1_000_000,
        Math.round(parseFloat(match.groups!["lon"]!) * 1_000_000) / 1_000_000
    ];
}