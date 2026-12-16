import{j as s}from"./iframe-CBFBASTT.js";import{c as o}from"./cn-M6QGW1UD.js";function m({children:a,size:n="medium",tone:i,label:e,className:r,...t}){const l=e?{role:"img","aria-label":e}:{"aria-hidden":!0};return s.jsx("span",{className:o("pf-icon",r),"data-size":n,"data-tone":i,...l,...t,children:a})}m.__docgenInfo={description:"Sizes and colours an icon passed in as its child.",methods:[],displayName:"Icon",props:{children:{required:!0,tsType:{name:"ReactNode"},description:"The glyph, e.g. a lucide-react icon (`<UserPen />`) or an inline `<svg>`."},size:{required:!1,tsType:{name:"union",raw:'"extra-small" | "small" | "medium" | "large"',elements:[{name:"literal",value:'"extra-small"'},{name:"literal",value:'"small"'},{name:"literal",value:'"medium"'},{name:"literal",value:'"large"'}]},description:"",defaultValue:{value:'"medium"',computed:!1}},tone:{required:!1,tsType:{name:"union",raw:`| "default"
| "muted"
| "danger"
| "success"
| "information"
| "warning"
| "ai"
| "admin"
| "editor"
| "viewer"`,elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"muted"'},{name:"literal",value:'"danger"'},{name:"literal",value:'"success"'},{name:"literal",value:'"information"'},{name:"literal",value:'"warning"'},{name:"literal",value:'"ai"'},{name:"literal",value:'"admin"'},{name:"literal",value:'"editor"'},{name:"literal",value:'"viewer"'}]},description:"Use `information` for context such as evaporation, independent of category colours.\nUse `ai` for an AI glyph on a neutral surface. Member roles use `admin`, `editor` or `viewer`.\nLeave it out to use the surrounding text colour."},label:{required:!1,tsType:{name:"string"},description:`What the icon means, for screen readers ("Editor").
Leave it out when the icon is decorative or sits next to text that says the same.`}}};export{m as I};
