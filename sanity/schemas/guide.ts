// Sanity schema: Guide (travel articles at /guides)
//
// A guide appears on the website only after "Publish" is pressed in Studio.
// Drafts are never shown on the live site — see lib/guides.ts.

type RequiredRule = { required: () => unknown };
type LengthRule = { required: () => { max: (n: number) => { warning: (m: string) => unknown } } };

// Photos taken by other people must carry their name and licence.
const creditField = {
  name: "credit",
  title: "Photo credit",
  type: "object",
  description: "Needed for any photo that is not the resort's own. Leave empty for your own photos.",
  options: { collapsible: true, collapsed: true },
  fields: [
    { name: "name", title: "Photographer", type: "string" },
    { name: "sourceUrl", title: "Link to the original photo", type: "url" },
    { name: "license", title: "Licence", type: "string", description: "For example CC BY 4.0" },
    { name: "licenseUrl", title: "Link to the licence", type: "url" },
  ],
};

const photoFields = [
  {
    name: "alt",
    title: "Describe the photo",
    type: "string",
    description: "Read aloud to blind visitors and used by Google.",
    validation: (rule: RequiredRule) => rule.required(),
  },
  { name: "title", title: "Name", type: "string", description: "Optional. Shown in bold under the photo." },
  { name: "caption", title: "Caption", type: "string" },
  creditField,
];

export const guideSchema = {
  name: "guide",
  title: "Travel Guide",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
      description: "The headline shown on the page.",
      validation: (rule: RequiredRule) => rule.required(),
    },
    {
      name: "slug",
      title: "Web address",
      type: "slug",
      description:
        "The last part of the link: thedandelion.in/guides/… Do not change it after publishing, or existing links will break.",
      options: { source: "title", maxLength: 80 },
      validation: (rule: RequiredRule) => rule.required(),
    },
    {
      name: "seoTitle",
      title: "Short title for Google",
      type: "string",
      description:
        "Optional. The resort name is added automatically, so keep this short. Uses the main title if empty.",
    },
    {
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
      description: "One or two sentences. Shown under the title, on the guides list and in Google.",
      validation: (rule: LengthRule) =>
        rule.required().max(170).warning("Google usually cuts this off after about 160 characters."),
    },
    {
      name: "heroImage",
      title: "Main photo",
      type: "image",
      options: { hotspot: true },
      fields: [
        {
          name: "alt",
          title: "Describe the photo",
          type: "string",
          description: "Read aloud to blind visitors and used by Google.",
          validation: (rule: RequiredRule) => rule.required(),
        },
        creditField,
      ],
      validation: (rule: RequiredRule) => rule.required(),
    },
    {
      name: "firstPublished",
      title: "First published",
      type: "date",
      validation: (rule: RequiredRule) => rule.required(),
    },
    {
      name: "lastChecked",
      title: "Facts last checked",
      type: "date",
      description: "Shown to readers. Change it only when you have re-checked the facts.",
    },
    {
      name: "body",
      title: "Article",
      type: "array",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading", value: "h2" },
            { title: "Small heading", value: "h3" },
          ],
          lists: [
            { title: "Bullets", value: "bullet" },
            { title: "Numbers", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [
                  {
                    name: "href",
                    title: "Link",
                    type: "string",
                    description: "A page on this site (/kitchen) or a full address (https://…).",
                    validation: (rule: RequiredRule) => rule.required(),
                  },
                ],
              },
            ],
          },
        },
        {
          type: "object",
          name: "routeTable",
          title: "Route table",
          fields: [
            { name: "caption", title: "Note under the table", type: "string" },
            {
              name: "stops",
              title: "Stops",
              type: "array",
              of: [
                {
                  type: "object",
                  name: "routeStop",
                  fields: [
                    {
                      name: "place",
                      title: "Place",
                      type: "string",
                      validation: (rule: RequiredRule) => rule.required(),
                    },
                    { name: "distance", title: "Distance", type: "string" },
                    { name: "driveTime", title: "Driving time", type: "string" },
                    { name: "goodFor", title: "Good for", type: "string" },
                    {
                      name: "mapLink",
                      title: "Google Maps link",
                      type: "url",
                      description:
                        "Optional. Link to the place's own Google Maps listing, so a reader can get directions or call it. Use the listing, not a dropped pin.",
                    },
                  ],
                  preview: { select: { title: "place", subtitle: "distance" } },
                },
              ],
            },
          ],
          preview: { select: { title: "caption" }, prepare: () => ({ title: "Route table" }) },
        },
        {
          type: "image",
          name: "photo",
          title: "Photo",
          options: { hotspot: true },
          fields: photoFields,
        },
        {
          type: "object",
          name: "photoGrid",
          title: "Photo grid",
          fields: [
            {
              name: "photos",
              title: "Photos",
              type: "array",
              of: [{ type: "image", name: "photo", options: { hotspot: true }, fields: photoFields }],
            },
          ],
          preview: { select: { media: "photos.0" }, prepare: () => ({ title: "Photo grid" }) },
        },
      ],
      validation: (rule: RequiredRule) => rule.required(),
    },
  ],
  orderings: [
    {
      title: "Newest first",
      name: "newest",
      by: [{ field: "firstPublished", direction: "desc" }],
    },
  ],
  preview: { select: { title: "title", subtitle: "slug.current", media: "heroImage" } },
};
