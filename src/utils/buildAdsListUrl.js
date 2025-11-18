export const buildAdsListUrl = ({ slugs = [], query = "" }) => {
  const cleanSlugs = slugs.map(s => s.replace(/^\/|\/$/g, ""));

  let url = `/ads-list/${cleanSlugs.join("/")}`;

  if (query) {
    url += `?${query}`;
  }

  return url;
};


export const slugArrToObj = (slug = []) => {
  const result = {};

  slug.forEach((segment, i) => {
    if(segment?.includes("-sl-")) {
      const [key, id] = slSpliter(segment, "-sl-");
      result.state_key = key;
      result.state_id = id;

    } else if(segment?.includes("-c-")) {
      const [key, id] = slSpliter(segment, "-c-");
      result.category_key = key;
      result.category_id = id;

    } else if(segment?.includes("-sc-")) {
      const [key, id] = slSpliter(segment, "-sc-");
      result.sub_category_key = key;
      result.sub_category_id = id;
      
    } else if(segment?.includes("-sc3-")) {
      const [key, id] = slSpliter(segment, "-sc3-");
      result.sub_sub_category_key = key;
      result.sub_sub_category_id = id;
      
    } else if(segment?.includes("-sc4-")) {
      const [key, id] = slSpliter(segment, "-sc4-");
      result.sub_sub_sub_category_key = key;
      result.sub_sub_sub_category_id = id;
      
    }
  })
  return result;
}


const slSpliter = (segment, splitkey) => {
  if(!segment) return;
  return segment?.split(splitkey);
}