import { Location } from "@/types/location";
import { isSameLocation, locationId, locationLabel, locationRegion } from "@/utils/location";

const berlin: Location = { name: "Berlin", lat: 52.52003, lon: 13.40495, country: "DE", state: "Berlin" };

describe("locationId", () => {
  it("rounds coordinates to ~100m so tiny differences match", () => {
    expect(locationId(berlin)).toBe("52.520,13.405");
    expect(locationId({ ...berlin, lat: 52.5201, lon: 13.4049 })).toBe(locationId(berlin));
  });
});

describe("isSameLocation", () => {
  it("treats nearby coordinates as the same place", () => {
    expect(isSameLocation(berlin, { ...berlin, name: "Berlin Mitte", lat: 52.5202 })).toBe(true);
  });

  it("distinguishes different places", () => {
    expect(isSameLocation(berlin, { name: "Paris", lat: 48.8566, lon: 2.3522 })).toBe(false);
  });
});

describe("locationLabel / locationRegion", () => {
  it("joins the available region parts", () => {
    expect(locationRegion(berlin)).toBe("Berlin, DE");
    expect(locationRegion({ name: "Nowhere", lat: 0, lon: 0 })).toBe("");
  });

  it("appends the region to the name when present", () => {
    expect(locationLabel(berlin)).toBe("Berlin, Berlin, DE");
    expect(locationLabel({ name: "Nowhere", lat: 0, lon: 0 })).toBe("Nowhere");
  });
});
