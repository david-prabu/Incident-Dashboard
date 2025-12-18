import { IncidentDto } from "./incidents";

export const Normalize = (data: IncidentDto[]) => {
  return data
    .map((item: any) => ({
      ...item,
      timestamp: new Date(item.timestamp),
    }))
    .sort(
      (
        a: { timestamp: string | number | any },
        b: { timestamp: string | number | any }
      ) => b.timestamp - a.timestamp
    )
    // .map(({ description, ...rest }) => rest);
};
