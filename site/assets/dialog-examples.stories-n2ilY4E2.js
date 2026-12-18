import{j as e,r as p}from"./iframe-BsWaDHqt.js";import{d as H,D as b,a as j,b as k,c as D,h as W,f as U,g as T,e as pe,i as z}from"./dialog-TRY_oLIh.js";import{B as c}from"./button-CV74HhFw.js";import{A as ge,a as he,b as ye,c as fe,d as ve,e as we,f as xe,g as ee}from"./alert-dialog-CwHNJVGc.js";import{L as be}from"./label-yw6EDjt6.js";import{I as je}from"./input-Eei1BfPS.js";import{T as g}from"./text-neSd8S0U.js";/* empty css               */import{L as ke}from"./list-item-D-4oTPrj.js";import{C as De}from"./check-Cj_xftQU.js";import{P as Se}from"./plus-T3vmjfWs.js";import{S as ne}from"./search-field-UEdIMP8V.js";import{S as Ce}from"./spinner-markup-CqskCAMs.js";import{E as Te}from"./empty-state-illustration-CzB2tY8D.js";import{E as Be}from"./empty-state-BZi_P7UK.js";import{F as Y}from"./file-text-DaAhnaRb.js";import{F as Ae}from"./folder-S_bQpE0M.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-BH94DT2E.js";import"./createLucideIcon-BwWV958F.js";import"./DialogRoot-D_FkMhY0.js";import"./ReactStore-BZREs-q4.js";import"./index-DokLtWjg.js";import"./index-DCLdR4tR.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DuLMboct.js";import"./useIsoLayoutEffect-D8yGS0D4.js";import"./useRenderElement-CvKsBIkS.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BHp_Fndy.js";import"./with-selector-D63AQ2dE.js";import"./DialogTrigger-DlwHB8Uj.js";import"./useOpenInteractionType-CQWpJFJw.js";import"./useTimeout-P-2zoOBN.js";import"./useOnMount-80rbhp9Y.js";import"./useAnimationFrame-Cho3v70D.js";import"./useValueAsRef-C9f1SXAP.js";import"./FloatingRootStore-vwZhWK0l.js";import"./useOpenChangeComplete-CydM2L56.js";import"./useTransitionStatus-D8NKz7cX.js";import"./useValueChanged-Coqvi3_Q.js";import"./store-CDd-jmt-.js";import"./useButton-CSbK7IT3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DBUiQmlb.js";import"./composite-DrRmP47D.js";import"./inertValue-luyojy8A.js";import"./usePopupHandleStore-DnL5LCl_.js";import"./indicator-Dt_aAk6j.js";import"./Button-BN6Edcgj.js";import"./loader-circle-D8zYGmHq.js";import"./AlertDialogTrigger-XrSYPzpC.js";/* empty css                    */import"./Input-BTDmGaIJ.js";import"./useSetFieldFocused-BxolmXdq.js";import"./tooltip-DzF2DyZd.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DrVKTXAq.js";import"./safePolygon-BfUCPz2V.js";import"./useFocus-DlhggLb5.js";import"./FloatingPortalLite-CWv7SJL4.js";import"./usePositioner-UbG21dYw.js";import"./DirectionContext-BntDsCmm.js";import"./useRender-CK7ouiCC.js";import"./chevron-right-LIvoIX-P.js";import"./index.module-BGzATaft.js";import"./search-DTbiCDKB.js";function G({items:s,selected:n,mode:t,busy:i=!1,limit:o=1/0,label:d,onChoose:m}){return e.jsx("ul",{className:"pf-dialog-results","aria-label":d,children:s.map(r=>{const a=n.includes(r.id),w=i||!!r.disabledLabel||!a&&t==="multiple"&&n.length>=o;return e.jsx("li",{"data-selected":a||void 0,children:e.jsx(ke,{wrap:!0,label:r.label,"aria-label":[r.label,r.disabledLabel].filter(Boolean).join(", "),"aria-description":r.description,description:r.description,title:r.description,icon:r.icon,"aria-pressed":a,disabled:w,onClick:()=>m(r,a),endContent:e.jsxs("span",{className:"pf-dialog-results__marker",children:[r.meta,r.disabledLabel?e.jsx(g,{render:e.jsx("span",{}),variant:"caption",children:r.disabledLabel}):a?e.jsx(De,{"aria-hidden":!0}):e.jsx(Se,{"aria-hidden":!0})]})})},r.id)})})}function J({illustration:s,searchProps:n,loading:t,error:i,retry:o,empty:d,tools:m,notice:r,...a}){return e.jsxs(H,{layout:"list",children:[e.jsxs("div",{className:"pf-dialog-results__controls",children:[e.jsx(ne,{fullWidth:!0,type:"search",...n}),m,r&&e.jsx("div",{className:"pf-dialog-results__notice",children:r})]}),t||i||!a.items.length?e.jsx("div",{className:"pf-dialog-results__state",children:t?e.jsx(Ce,{label:t}):e.jsxs(e.Fragment,{children:[!i&&s&&e.jsx(Te,{name:s,size:"compact"}),e.jsx(g,{role:i?"alert":"status",variant:"body-compact",tone:i?"danger":"muted",children:i||d}),i&&o&&e.jsx(c,{emphasis:"tertiary",onClick:o.onClick,children:o.label})]})}):e.jsx(G,{...a})]})}function ie({search:s,results:n,previewLabel:t,previewHeader:i,children:o}){return e.jsxs(H,{className:"pf-dialog-picker",children:[e.jsxs("div",{className:"pf-dialog-picker__collection",children:[s,e.jsx("div",{className:"pf-dialog-picker__results",children:n})]}),e.jsxs("section",{className:"pf-dialog-picker__preview","aria-label":t,tabIndex:i?0:void 0,children:[i&&e.jsx("div",{className:"pf-dialog-picker__header",children:i}),e.jsx("div",{className:"pf-dialog-picker__content",children:o})]})]})}function re({illustration:s,mode:n,items:t,limit:i,initialSelection:o=[],headingActions:d,loading:m,error:r,onRetry:a,onClose:w,onConfirm:C,finalFocus:y,labels:l}){const X=p.useRef(null),[se,oe]=p.useState(""),[le,ce]=p.useState(()=>[...new Set(o)].slice(0,n==="single"?1:void 0)),Z=n==="single"?1:i??1/0,de=new Set(t.filter(u=>!u.disabledLabel).map(u=>u.id)),x=le.filter(u=>de.has(u)),K=se.trim().toLocaleLowerCase(),me=K?t.filter(({label:u,description:M,searchText:Q})=>[u,M,Q].some(ue=>ue?.toLocaleLowerCase().includes(K))):t,$=!m&&!r&&x.length>0&&x.length<=Z;return e.jsx(b,{open:!0,onOpenChange:u=>{u||w()},children:e.jsxs(j,{size:"extra-large",layout:"sectioned",closeLabel:l.close,initialFocus:X,finalFocus:y,children:[e.jsxs(k,{actions:d,children:[e.jsx(D,{children:l.heading}),l.description&&e.jsx(W,{children:l.description})]}),e.jsx(J,{illustration:s&&K?"search":s,searchProps:{ref:X,placeholder:l.search,delay:0,onSearch:oe},loading:m?l.loading??l.heading:void 0,error:r,empty:t.length?l.noResults:l.empty,retry:a&&l.retry?{label:l.retry,onClick:a}:void 0,label:l.heading,items:me,selected:x,mode:n,limit:Z,onChoose:(u,M)=>ce(M?x.filter(Q=>Q!==u.id):n==="single"?[u.id]:[...x,u.id])}),e.jsx(U,{summary:e.jsx(g,{variant:"body-compact",tone:"muted","aria-live":"polite",children:l.summary(x.length)}),children:e.jsx(c,{disabled:!$,onClick:()=>{$&&C(x)},children:l.confirm})})]})})}G.__docgenInfo={description:"",methods:[],displayName:"SelectionList",props:{label:{required:!0,tsType:{name:"string"},description:""},mode:{required:!0,tsType:{name:"union",raw:'"single" | "multiple"',elements:[{name:"literal",value:'"single"'},{name:"literal",value:'"multiple"'}]},description:""},items:{required:!0,tsType:{name:"unknown"},description:""},selected:{required:!0,tsType:{name:"unknown"},description:""},busy:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},limit:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"Infinity",computed:!0}},onChoose:{required:!0,tsType:{name:"signature",type:"function",raw:"(item: SelectionOption, active: boolean) => void",signature:{arguments:[{type:{name:"SelectionOption"},name:"item"},{type:{name:"boolean"},name:"active"}],return:{name:"void"}}},description:""}}};J.__docgenInfo={description:"",methods:[],displayName:"SelectionBody",props:{label:{required:!0,tsType:{name:"string"},description:""},mode:{required:!0,tsType:{name:"union",raw:'"single" | "multiple"',elements:[{name:"literal",value:'"single"'},{name:"literal",value:'"multiple"'}]},description:""},items:{required:!0,tsType:{name:"unknown"},description:""},selected:{required:!0,tsType:{name:"unknown"},description:""},busy:{required:!1,tsType:{name:"boolean"},description:""},limit:{required:!1,tsType:{name:"number"},description:""},onChoose:{required:!0,tsType:{name:"signature",type:"function",raw:"(item: SelectionOption, active: boolean) => void",signature:{arguments:[{type:{name:"SelectionOption"},name:"item"},{type:{name:"boolean"},name:"active"}],return:{name:"void"}}},description:""},illustration:{required:!1,tsType:{name:"unknown[number]",raw:"(typeof emptyStateIllustrations)[number]"},description:""},searchProps:{required:!0,tsType:{name:"intersection",raw:`Omit<
  InputProps,
  "onChange" | "value" | "defaultValue" | "placeholder"
> & {
  /** Shown in the empty field. Also its accessible name when no label is given. */
  placeholder: string;
  /** Called with the term after \`delay\` ms. A delay of 0 calls it on every change. */
  onSearch?: (term: string) => void;
  /** Starting text. The field resets to it whenever it changes. */
  initialValue?: string;
  /** Debounce in milliseconds. */
  delay?: number;
  /** Fill the available inline space, including in panes wider than the standard search measure. */
  fullWidth?: boolean;
}`,elements:[{name:"Omit",elements:[{name:"intersection",raw:`Omit<
  ComponentProps<typeof InputPrimitive>,
  "className" | "size"
> & {
  className?: string;
  size?: InputSize;
  /** Use inline-search for a navigation header and global-search for an emphasized query with a smaller placeholder. Both keep focus and validation feedback. */
  appearance?: "default" | "inline-title" | "inline-search" | "global-search";
  /** Native character count, separate from the control height. */
  htmlSize?: number;
  /** The compact inset uses 8px side padding and keeps 14px type on narrow screens. */
  inset?: "default" | "compact";
  /** Align the typed value within a column. Defaults to left. */
  align?: "left" | "center" | "right";
  /** Non-interactive content at the end of the field, such as a unit. */
  trailingAdornment?: ReactNode;
}`,elements:[{name:"Omit",elements:[{name:"ComponentProps",elements:[{name:"InputPrimitive"}],raw:"ComponentProps<typeof InputPrimitive>"},{name:"union",raw:'"className" | "size"',elements:[{name:"literal",value:'"className"'},{name:"literal",value:'"size"'}]}],raw:`Omit<
  ComponentProps<typeof InputPrimitive>,
  "className" | "size"
>`},{name:"signature",type:"object",raw:`{
  className?: string;
  size?: InputSize;
  /** Use inline-search for a navigation header and global-search for an emphasized query with a smaller placeholder. Both keep focus and validation feedback. */
  appearance?: "default" | "inline-title" | "inline-search" | "global-search";
  /** Native character count, separate from the control height. */
  htmlSize?: number;
  /** The compact inset uses 8px side padding and keeps 14px type on narrow screens. */
  inset?: "default" | "compact";
  /** Align the typed value within a column. Defaults to left. */
  align?: "left" | "center" | "right";
  /** Non-interactive content at the end of the field, such as a unit. */
  trailingAdornment?: ReactNode;
}`,signature:{properties:[{key:"className",value:{name:"string",required:!1}},{key:"size",value:{name:"unknown[number]",raw:"(typeof inputSizes)[number]",required:!1}},{key:"appearance",value:{name:"union",raw:'"default" | "inline-title" | "inline-search" | "global-search"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"inline-title"'},{name:"literal",value:'"inline-search"'},{name:"literal",value:'"global-search"'}],required:!1},description:"Use inline-search for a navigation header and global-search for an emphasized query with a smaller placeholder. Both keep focus and validation feedback."},{key:"htmlSize",value:{name:"number",required:!1},description:"Native character count, separate from the control height."},{key:"inset",value:{name:"union",raw:'"default" | "compact"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"compact"'}],required:!1},description:"The compact inset uses 8px side padding and keeps 14px type on narrow screens."},{key:"align",value:{name:"union",raw:'"left" | "center" | "right"',elements:[{name:"literal",value:'"left"'},{name:"literal",value:'"center"'},{name:"literal",value:'"right"'}],required:!1},description:"Align the typed value within a column. Defaults to left."},{key:"trailingAdornment",value:{name:"ReactNode",required:!1},description:"Non-interactive content at the end of the field, such as a unit."}]}}]},{name:"union",raw:'"onChange" | "value" | "defaultValue" | "placeholder"',elements:[{name:"literal",value:'"onChange"'},{name:"literal",value:'"value"'},{name:"literal",value:'"defaultValue"'},{name:"literal",value:'"placeholder"'}]}],raw:`Omit<
  InputProps,
  "onChange" | "value" | "defaultValue" | "placeholder"
>`},{name:"signature",type:"object",raw:`{
  /** Shown in the empty field. Also its accessible name when no label is given. */
  placeholder: string;
  /** Called with the term after \`delay\` ms. A delay of 0 calls it on every change. */
  onSearch?: (term: string) => void;
  /** Starting text. The field resets to it whenever it changes. */
  initialValue?: string;
  /** Debounce in milliseconds. */
  delay?: number;
  /** Fill the available inline space, including in panes wider than the standard search measure. */
  fullWidth?: boolean;
}`,signature:{properties:[{key:"placeholder",value:{name:"string",required:!0},description:"Shown in the empty field. Also its accessible name when no label is given."},{key:"onSearch",value:{name:"signature",type:"function",raw:"(term: string) => void",signature:{arguments:[{type:{name:"string"},name:"term"}],return:{name:"void"}},required:!1},description:"Called with the term after `delay` ms. A delay of 0 calls it on every change."},{key:"initialValue",value:{name:"string",required:!1},description:"Starting text. The field resets to it whenever it changes."},{key:"delay",value:{name:"number",required:!1},description:"Debounce in milliseconds."},{key:"fullWidth",value:{name:"boolean",required:!1},description:"Fill the available inline space, including in panes wider than the standard search measure."}]}}]},description:""},loading:{required:!1,tsType:{name:"string"},description:""},error:{required:!1,tsType:{name:"string"},description:""},retry:{required:!1,tsType:{name:"signature",type:"object",raw:"{ label: string; onClick: () => void }",signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"onClick",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}}]}},description:""},empty:{required:!0,tsType:{name:"string"},description:""},tools:{required:!1,tsType:{name:"ReactNode"},description:""},notice:{required:!1,tsType:{name:"ReactNode"},description:""}}};ie.__docgenInfo={description:'A search and preview body for a sectioned DialogContent with size="workspace".',methods:[],displayName:"DialogPickerBody",props:{search:{required:!0,tsType:{name:"ReactNode"},description:"A full-width SearchField. The host owns filtering and selection."},results:{required:!0,tsType:{name:"ReactNode"},description:"A SelectionList, custom ListItem rows or result status."},previewLabel:{required:!0,tsType:{name:"string"},description:"Accessible name for the preview region."},previewHeader:{required:!1,tsType:{name:"ReactNode"},description:"A title and optional action. Omit for a centered empty state."},children:{required:!0,tsType:{name:"ReactNode"},description:"EmptyState or the selected record's details."}}};re.__docgenInfo={description:"Mount for one selection session. Commit the selected IDs only on confirmation.",methods:[],displayName:"SelectionDialog",props:{illustration:{required:!1,tsType:{name:"unknown[number]",raw:"(typeof emptyStateIllustrations)[number]"},description:""},mode:{required:!0,tsType:{name:"union",raw:'"single" | "multiple"',elements:[{name:"literal",value:'"single"'},{name:"literal",value:'"multiple"'}]},description:""},items:{required:!0,tsType:{name:"unknown"},description:""},limit:{required:!1,tsType:{name:"number"},description:""},initialSelection:{required:!1,tsType:{name:"unknown"},description:"",defaultValue:{value:"[]",computed:!1}},headingActions:{required:!1,tsType:{name:"ReactElement"},description:""},loading:{required:!1,tsType:{name:"boolean"},description:""},error:{required:!1,tsType:{name:"string"},description:""},onRetry:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onClose:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onConfirm:{required:!0,tsType:{name:"signature",type:"function",raw:"(ids: string[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"string"}],raw:"string[]"},name:"ids"}],return:{name:"void"}}},description:""},finalFocus:{required:!1,tsType:{name:'intersection["finalFocus"]',raw:'DialogContentProps["finalFocus"]'},description:""},labels:{required:!0,tsType:{name:"signature",type:"object",raw:`{
  heading: string;
  description?: string;
  search: string;
  empty: string;
  noResults: string;
  close: string;
  confirm: string;
  summary: (count: number) => string;
  retry?: string;
  loading?: string;
}`,signature:{properties:[{key:"heading",value:{name:"string",required:!0}},{key:"description",value:{name:"string",required:!1}},{key:"search",value:{name:"string",required:!0}},{key:"empty",value:{name:"string",required:!0}},{key:"noResults",value:{name:"string",required:!0}},{key:"close",value:{name:"string",required:!0}},{key:"confirm",value:{name:"string",required:!0}},{key:"summary",value:{name:"signature",type:"function",raw:"(count: number) => string",signature:{arguments:[{type:{name:"number"},name:"count"}],return:{name:"string"}},required:!0}},{key:"retry",value:{name:"string",required:!1}},{key:"loading",value:{name:"string",required:!1}}]}},description:""}}};const{expect:h,userEvent:f,within:v}=__STORYBOOK_MODULE_TEST__,Zt={title:"Design System Package/Patterns/Dialog workflows",parameters:{layout:"fullscreen",docs:{description:{component:"Use a simple dialog for a short message, an alert for a decision, and a sectioned dialog for a form or selection. Keep search in view while browsing results. Use the two-pane picker when a choice needs a preview before confirmation."}}}},B={render:()=>e.jsxs(b,{defaultOpen:!0,children:[e.jsx(T,{render:e.jsx(c,{}),children:"View details"}),e.jsx(j,{closeLabel:"Close details",size:"small",children:e.jsxs(k,{children:[e.jsx(D,{children:"Import complete"}),e.jsx(W,{children:"All 18 ingredients are available in your library."})]})})]})},A={render:()=>e.jsxs(ge,{defaultOpen:!0,children:[e.jsx(he,{render:e.jsx(c,{}),children:"Remove document"}),e.jsxs(ye,{children:[e.jsxs(fe,{children:[e.jsx(ve,{children:"Remove this document?"}),e.jsx(we,{children:"The original file will stay in Documents."})]}),e.jsxs(xe,{children:[e.jsx(ee,{render:e.jsx(c,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(ee,{render:e.jsx(c,{intent:"destructive"}),children:"Remove"})]})]})]})};function ae({summary:s=!1}){const[n,t]=p.useState(!0),i=Array.from({length:24},(o,d)=>n?24-d:d+1);return e.jsxs(b,{defaultOpen:!0,children:[e.jsx(T,{render:e.jsx(c,{}),children:"View history"}),e.jsxs(j,{layout:"sectioned",closeLabel:"Close history",children:[e.jsxs(k,{actions:e.jsx(c,{size:"small",emphasis:"secondary",onClick:()=>t(!n),children:n?"Newest first":"Oldest first"}),children:[e.jsx(D,{children:"Version history"}),e.jsx(W,{children:"Oat drink"})]}),e.jsx(H,{children:i.map(o=>e.jsxs(g,{variant:"body-compact",children:["Version ",o]},o))}),s&&e.jsx(U,{summary:e.jsx(g,{variant:"caption",tone:"muted",children:"24 saved versions"})})]})]})}const q={render:()=>e.jsx(ae,{})},R={render:()=>e.jsx(ae,{summary:!0})},P={render:()=>e.jsxs(b,{defaultOpen:!0,children:[e.jsx(T,{render:e.jsx(c,{}),children:"Rename project"}),e.jsxs(j,{layout:"sectioned",showCloseButton:!1,children:[e.jsx(k,{children:e.jsx(D,{children:"Rename project"})}),e.jsx(H,{children:e.jsxs(pe,{children:[e.jsx(be,{htmlFor:"project-name",children:"Project name"}),e.jsx(je,{id:"project-name",defaultValue:"Oat drink"})]})}),e.jsxs(U,{children:[e.jsx(z,{render:e.jsx(c,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(z,{render:e.jsx(c,{}),children:"Save changes"})]})]})]})};function S({mode:s,state:n,limit:t}){const i=s==="single",[o,d]=p.useState(!0),[m,r]=p.useState([]),[a,w]=p.useState(n==="error"),C=i?["Breakfast cereals","Oat drink","Plant-based yogurt"]:["Recipe brief","Sensory results","Supplier specification","Nutrition report"];return e.jsxs(e.Fragment,{children:[e.jsx(c,{onClick:()=>d(!0),children:i?"Choose project":"Choose documents"}),e.jsx(g,{role:"status",variant:"body-compact",children:m.join(", ")}),o&&e.jsx(re,{illustration:i?"projects":"documents",mode:s,limit:t,initialSelection:m,loading:n==="loading",error:a?"We couldn't load the documents.":void 0,onRetry:()=>w(!1),items:n==="empty"?[]:C.map((y,l)=>({id:y,label:y,icon:i?Ae:Y,description:i?["4 recipes","1 recipe","3 recipes"][l]:["PDF · 201 KB","CSV · 18 KB","PDF · 34 KB","PDF · 52 KB"][l],disabledLabel:l===3?"Already linked":void 0})),labels:{heading:i?"Choose a project":"Choose from Documents",description:i?"Select one project for this recipe.":"Choose files to link to this project.",search:i?"Search projects":"Search documents",close:"Close picker",empty:"No documents yet.",noResults:"No matches found.",loading:"Loading documents",retry:"Try again",summary:y=>t?y+" of "+t+" selected":y+" selected",confirm:i?"Choose project":"Add documents"},onClose:()=>d(!1),onConfirm:y=>{r(y),d(!1)}})]})}const te=[{id:"brief",label:"Project brief",copy:"Summarize the product, the intended audience and the constraints that matter most. List unanswered questions separately."},{id:"notes",label:"Tasting notes",copy:"Describe the aroma, texture and finish of each sample. Record any differences from the reference and suggest one change for the next trial."},{id:"comparison",label:"Recipe comparison",copy:"Compare each revision to the current recipe. Summarize the changes to ingredients, processing steps and packaging."}];function qe(){const[s,n]=p.useState(""),[t,i]=p.useState(),[o,d]=p.useState(),m=te.filter(a=>a.label.toLowerCase().includes(s.trim().toLowerCase())),r=te.find(a=>a.id===t);return e.jsxs(b,{defaultOpen:!0,children:[e.jsx(T,{render:e.jsx(c,{}),children:o??"Choose an instruction"}),e.jsxs(j,{layout:"sectioned",size:"workspace",closeLabel:"Close",children:[e.jsxs(k,{children:[e.jsx(D,{children:"Choose an instruction"}),e.jsx(W,{children:"Review the instruction before adding it to your project."})]}),e.jsx(ie,{search:e.jsx(ne,{fullWidth:!0,type:"search",placeholder:"Search instructions",initialValue:s,onSearch:n,delay:0}),results:m.length?e.jsx(G,{label:"Instructions",mode:"single",items:m,selected:t?[t]:[],onChoose:a=>i(a.id)}):e.jsx(g,{role:"status",tone:"muted",variant:"body-compact",children:"No matching instructions"}),previewLabel:"Instruction preview",previewHeader:r&&e.jsxs(e.Fragment,{children:[e.jsx(g,{render:e.jsx("h3",{}),variant:"section-heading",children:r.label}),e.jsx(z,{render:e.jsx(c,{size:"small"}),onClick:()=>d(r.label),children:"Use instruction"})]}),children:r?e.jsx(g,{variant:"body-compact",children:r.copy}):e.jsx(Be,{headingLevel:3,title:"Select an instruction to preview",icon:e.jsx(Y,{})})})]})]})}const N={render:()=>e.jsx(qe,{}),play:async({canvasElement:s})=>{const n=v(await v(s.ownerDocument.body).findByRole("dialog")),t=v(n.getByRole("region",{name:"Instruction preview"}));await h(t.getByText("Select an instruction to preview")).toBeVisible(),await f.type(n.getByRole("searchbox"),"tasting"),await f.click(n.getByRole("button",{name:"Tasting notes"})),await h(t.getByRole("heading",{name:"Tasting notes"})).toBeVisible(),await h(t.getByRole("button",{name:"Use instruction"})).toBeEnabled()}},L={render:()=>e.jsx(S,{mode:"single"}),play:async({canvasElement:s})=>{const n=v(await v(s.ownerDocument.body).findByRole("dialog")),t=n.getByRole("button",{name:"Breakfast cereals"}),i=n.getByRole("button",{name:"Oat drink"});await f.click(t),await f.click(i),await h(t).toHaveAttribute("aria-pressed","false"),await h(i).toHaveAttribute("aria-pressed","true")}},F={render:()=>e.jsx(S,{mode:"multiple"}),play:async({canvasElement:s})=>{const n=v(await v(s.ownerDocument.body).findByRole("dialog"));await f.click(n.getByRole("button",{name:"Recipe brief"})),await f.click(n.getByRole("button",{name:"Sensory results"})),await h(n.getByText("2 selected")).toBeVisible()}},O={render:()=>e.jsx(S,{mode:"multiple",limit:2})},_={render:()=>e.jsx(S,{mode:"multiple",state:"empty"})},E={render:()=>e.jsx(S,{mode:"multiple",state:"loading"})},I={render:()=>e.jsx(S,{mode:"multiple",state:"error"})};function Re(){const[s,n]=p.useState(""),[t,i]=p.useState(0),[o,d]=p.useState([]),r=["Oat drink","Almond drink","Oat yogurt","Vanilla yogurt"].filter(a=>a.toLowerCase().includes(s.toLowerCase()));return e.jsxs(b,{defaultOpen:!0,children:[e.jsx(T,{render:e.jsx(c,{}),children:"Choose recipes"}),e.jsxs(j,{size:"extra-large",layout:"sectioned",closeLabel:"Close",children:[e.jsx(k,{children:e.jsx(D,{children:"Choose recipes"})}),e.jsx(J,{illustration:s?"search":"recipes",mode:"multiple",label:"Recipes",selected:o,searchProps:{placeholder:"Search recipes",delay:0,onSearch:a=>{n(a),i(0)}},empty:"No matching recipes.",tools:e.jsxs(e.Fragment,{children:[e.jsx(c,{size:"small",emphasis:"secondary",disabled:!t,onClick:()=>i(t-1),children:"Previous"}),e.jsxs(g,{variant:"caption",children:["Page ",t+1]}),e.jsx(c,{size:"small",emphasis:"secondary",disabled:(t+1)*2>=r.length,onClick:()=>i(t+1),children:"Next"})]}),items:r.slice(t*2,t*2+2).map(a=>({id:a,label:a,icon:Y})),onChoose:({id:a},w)=>d(w?o.filter(C=>C!==a):[...o,a])}),e.jsx(U,{summary:e.jsxs(g,{variant:"body-compact",tone:"muted","aria-live":"polite",children:[o.length," selected"]}),children:e.jsx(z,{render:e.jsx(c,{disabled:!o.length}),children:"Add recipes"})})]})]})}const V={render:()=>e.jsx(Re,{}),play:async({canvasElement:s})=>{const n=v(await v(s.ownerDocument.body).findByRole("dialog")),t=n.getByRole("button",{name:"Oat drink"});await f.click(t),await h(t).toHaveAttribute("aria-pressed","true"),await h(t.closest("li")).toHaveAttribute("data-selected"),await h(t).not.toHaveAttribute("aria-current"),await f.click(n.getByRole("button",{name:"Next"})),await f.click(n.getByRole("button",{name:"Vanilla yogurt"})),await h(n.getByText("2 selected")).toBeVisible()}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => <Dialog defaultOpen>
      <DialogTrigger render={<Button />}>View details</DialogTrigger>
      <DialogContent closeLabel="Close details" size="small">
        <DialogHeader>
          <DialogTitle>Import complete</DialogTitle>
          <DialogDescription>
            All 18 ingredients are available in your library.
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
}`,...B.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => <AlertDialog defaultOpen>
      <AlertDialogTrigger render={<Button />}>
        Remove document
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Remove this document?</AlertDialogTitle>
          <AlertDialogDescription>
            The original file will stay in Documents.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button emphasis="secondary" />}>
            Cancel
          </AlertDialogClose>
          <AlertDialogClose render={<Button intent="destructive" />}>
            Remove
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
}`,...A.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => <History />
}`,...q.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => <History summary />
}`,...R.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => <Dialog defaultOpen>
      <DialogTrigger render={<Button />}>Rename project</DialogTrigger>
      <DialogContent layout="sectioned" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Rename project</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogField>
            <Label htmlFor="project-name">Project name</Label>
            <Input id="project-name" defaultValue="Oat drink" />
          </DialogField>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button emphasis="secondary" />}>
            Cancel
          </DialogClose>
          <DialogClose render={<Button />}>Save changes</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
}`,...P.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => <InstructionPicker />,
  play: async ({
    canvasElement
  }) => {
    const panel = within(await within(canvasElement.ownerDocument.body).findByRole("dialog"));
    const preview = within(panel.getByRole("region", {
      name: "Instruction preview"
    }));
    await expect(preview.getByText("Select an instruction to preview")).toBeVisible();
    await userEvent.type(panel.getByRole("searchbox"), "tasting");
    await userEvent.click(panel.getByRole("button", {
      name: "Tasting notes"
    }));
    await expect(preview.getByRole("heading", {
      name: "Tasting notes"
    })).toBeVisible();
    await expect(preview.getByRole("button", {
      name: "Use instruction"
    })).toBeEnabled();
  }
}`,...N.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => <Picker mode="single" />,
  play: async ({
    canvasElement
  }) => {
    const panel = within(await within(canvasElement.ownerDocument.body).findByRole("dialog"));
    const first = panel.getByRole("button", {
      name: "Breakfast cereals"
    });
    const second = panel.getByRole("button", {
      name: "Oat drink"
    });
    await userEvent.click(first);
    await userEvent.click(second);
    await expect(first).toHaveAttribute("aria-pressed", "false");
    await expect(second).toHaveAttribute("aria-pressed", "true");
  }
}`,...L.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => <Picker mode="multiple" />,
  play: async ({
    canvasElement
  }) => {
    const panel = within(await within(canvasElement.ownerDocument.body).findByRole("dialog"));
    await userEvent.click(panel.getByRole("button", {
      name: "Recipe brief"
    }));
    await userEvent.click(panel.getByRole("button", {
      name: "Sensory results"
    }));
    await expect(panel.getByText("2 selected")).toBeVisible();
  }
}`,...F.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => <Picker mode="multiple" limit={2} />
}`,...O.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <Picker mode="multiple" state="empty" />
}`,..._.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => <Picker mode="multiple" state="loading" />
}`,...E.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => <Picker mode="multiple" state="error" />
}`,...I.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => <PagedSelection />,
  play: async ({
    canvasElement
  }) => {
    const panel = within(await within(canvasElement.ownerDocument.body).findByRole("dialog"));
    const option = panel.getByRole("button", {
      name: "Oat drink"
    });
    await userEvent.click(option);
    await expect(option).toHaveAttribute("aria-pressed", "true");
    await expect(option.closest("li")).toHaveAttribute("data-selected");
    await expect(option).not.toHaveAttribute("aria-current");
    await userEvent.click(panel.getByRole("button", {
      name: "Next"
    }));
    await userEvent.click(panel.getByRole("button", {
      name: "Vanilla yogurt"
    }));
    await expect(panel.getByText("2 selected")).toBeVisible();
  }
}`,...V.parameters?.docs?.source}}};const $t=["SimpleMessage","Confirmation","HeaderActionWithoutFooter","SummaryWithoutFooterActions","FormWithFooterActions","PickerWithPreview","SingleSelection","MultipleSelection","SelectionLimit","EmptyList","Loading","Retry","AcrossPages"];export{V as AcrossPages,A as Confirmation,_ as EmptyList,P as FormWithFooterActions,q as HeaderActionWithoutFooter,E as Loading,F as MultipleSelection,N as PickerWithPreview,I as Retry,O as SelectionLimit,B as SimpleMessage,L as SingleSelection,R as SummaryWithoutFooterActions,$t as __namedExportsOrder,Zt as default};
