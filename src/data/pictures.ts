export type PictureItem = {
  id: string;
  fileName: string;
  src: string;
  alt: string;
  group: "logo" | "property";
};

export const pictures: PictureItem[] = [
  {
    id: "logo-main",
    fileName: "sc-logo.jpg",
    src: "/sc-logo.jpg",
    alt: "Stay Cation website logo",
    group: "logo",
  },
  {
    id: "property-01",
    fileName: "pic1.jpg",
    src: "/properties/gallery/pic1.jpg",
    alt: "Aurora Cliff Villa exterior view",
    group: "property",
  },
  {
    id: "property-02",
    fileName: "pic2.jpg",
    src: "/properties/gallery/pic2.jpg",
    alt: "Harbor Light Loft waterfront perspective",
    group: "property",
  },
  {
    id: "property-03",
    fileName: "pic3.jpg",
    src: "/properties/gallery/pic3.jpg",
    alt: "Palm Haven Retreat tropical outdoor space",
    group: "property",
  },
  {
    id: "property-04",
    fileName: "pic4.jpg",
    src: "/properties/gallery/pic4.jpg",
    alt: "Cloudline Cabin mountain setting",
    group: "property",
  },
  {
    id: "property-05",
    fileName: "pic5.jpg",
    src: "/properties/gallery/pic5.jpg",
    alt: "Sapphire Bay Residence premium facade",
    group: "property",
  },
  {
    id: "property-06",
    fileName: "pic6.jpg",
    src: "/properties/gallery/pic6.jpg",
    alt: "Crescent Urban Suite city-facing interior",
    group: "property",
  },
  {
    id: "property-07",
    fileName: "pic7.jpg",
    src: "/properties/gallery/pic7.jpg",
    alt: "Sunset Grove Bungalow relaxing terrace",
    group: "property",
  },
  {
    id: "property-08",
    fileName: "pic8.jpg",
    src: "/properties/gallery/pic8.jpg",
    alt: "Marina Pearl Penthouse balcony view",
    group: "property",
  },
  {
    id: "property-09",
    fileName: "pic9.jpg",
    src: "/properties/gallery/pic9.jpg",
    alt: "Lumen Courtyard Home open courtyard",
    group: "property",
  },
  {
    id: "property-10",
    fileName: "pic10.jpg",
    src: "/properties/gallery/pic10.jpg",
    alt: "Tidepoint Executive Flat modern room",
    group: "property",
  },
];

export const propertyPictures = pictures.filter((item) => item.group === "property");
export const logoPictures = pictures.filter((item) => item.group === "logo");
