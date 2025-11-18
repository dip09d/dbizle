export function extractCategoryDataUrl(url) {
  const path = url.split("/ads-list/")[1]?.split("?")[0];
  if (!path) return {};

  const segments = path.split("/"); 


  const data = {};

  segments.forEach((segment) => {
    if(segment.includes("-sl-")) {
      const [key, id] = segment.split("-sl-");
      data.state_key = key;
      data.state_id = id;
    } else if (segment.includes("-c-")) {
      const [key, id] = segment.split("-c-");
      data.category_key = key;
      data.category_id = id;
    } else if (segment.includes("-sc-")) {
      const [key, id] = segment.split("-sc-");
      data.sub_category_key = key;
      data.sub_category_id = id;
    } else if (segment.includes("-sc3-")) {
      const [key, id] = segment.split("-sc3-");
      data.sub_sub_category_key = key;
      data.sub_sub_category_id = id;
    } else if (segment.includes("-sc4-")) {
      const [key, id] = segment.split("-sc4-");
      data.sub_sub_sub_category_key = key;
      data.sub_sub_sub_category_id = id;
    }
  });

  return data;
}
