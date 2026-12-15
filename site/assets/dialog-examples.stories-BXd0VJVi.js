import{j as e,r as p}from"./iframe-q0WhMuJd.js";import{d as H,D as b,a as j,b as D,c as k,g as W,f as K,h as T,e as ue,i as z}from"./dialog-BUWE3kva.js";import{B as c}from"./button-BJOW6vml.js";import{A as pe,a as ge,b as he,c as ye,d as fe,e as ve,f as xe,g as $}from"./alert-dialog-CLUh_bEI.js";import{L as we}from"./label-BWOSoZ9W.js";import{I as be}from"./input-whb4UiVJ.js";import{T as g}from"./text-ycSJslq2.js";/* empty css               */import{L as je}from"./list-item-BZywWTi5.js";import{C as De}from"./check-BM14j_Kz.js";import{P as ke}from"./plus-CBJlBjDN.js";import{S as te}from"./search-field-CTXPV4pp.js";import{S as Se}from"./spinner-markup-CP0qNmfP.js";import{E as Ce}from"./empty-state-TnU_pBRR.js";import{F as Q}from"./file-text-BZ7GYY5v.js";import{F as Te}from"./folder-CkK25sA5.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-D2ISoifC.js";import"./createLucideIcon-B6Bqyevd.js";import"./DialogRoot-CKvK-FiU.js";import"./ReactStore-BndZaRuA.js";import"./index-CQNygJfV.js";import"./index-BM6qMXs5.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BApRw-7F.js";import"./useIsoLayoutEffect-ZAIUo9gj.js";import"./useRenderElement-BNez6mGm.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-aUSE7rvp.js";import"./with-selector-DekU50WY.js";import"./DialogTrigger-DddZ5zo2.js";import"./useOpenInteractionType-C67Z91u4.js";import"./useTimeout-h-atwNiu.js";import"./useOnMount-D_fyzMOM.js";import"./useAnimationFrame-BMx7XtIl.js";import"./useValueAsRef-DqQEw2Jk.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DDVu3xzn.js";import"./useOpenChangeComplete-DFI2w5Ja.js";import"./useTransitionStatus-BCZCHHV2.js";import"./useValueChanged-B-E6eZMM.js";import"./store-CIOaRZ9Q.js";import"./useButton-BE9lIOfk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-Ba44lrUY.js";import"./composite-DrRmP47D.js";import"./inertValue-DxQrpCx0.js";import"./usePopupHandleStore-CvsGHaDY.js";import"./indicator-RIK5uK-J.js";import"./Button-e-iYZW9X.js";import"./loader-circle-Dr8ajjn6.js";import"./AlertDialogTrigger-ChT-M2cf.js";/* empty css                    */import"./Input-CBqSCnrE.js";import"./useSetFieldFocused-Bx3ybpUn.js";import"./tooltip-DOy48C3O.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-zX93iRbG.js";import"./safePolygon-C89XfYZP.js";import"./useFocus-BLaI9yyM.js";import"./FloatingPortalLite-P6RY5toE.js";import"./usePositioner-BYu3euXx.js";import"./DirectionContext-kptREd4i.js";import"./useRender-ppjRKn2R.js";import"./chevron-right-OjFJW9hE.js";import"./index.module-CfzFmJKs.js";import"./search-BNtVKwbW.js";function Y({items:a,selected:t,mode:n,busy:i=!1,limit:l=1/0,label:d,onChoose:m}){return e.jsx("ul",{className:"pf-dialog-results","aria-label":d,children:a.map(r=>{const s=t.includes(r.id),v=i||!!r.disabledLabel||!s&&n==="multiple"&&t.length>=l;return e.jsx("li",{"data-selected":s||void 0,children:e.jsx(je,{wrap:!0,label:r.label,"aria-label":[r.label,r.disabledLabel].filter(Boolean).join(", "),"aria-description":r.description,description:r.description,title:r.description,icon:r.icon,"aria-pressed":s,disabled:v,onClick:()=>m(r,s),endContent:e.jsxs("span",{className:"pf-dialog-results__marker",children:[r.meta,r.disabledLabel?e.jsx(g,{render:e.jsx("span",{}),variant:"caption",children:r.disabledLabel}):s?e.jsx(De,{"aria-hidden":!0}):e.jsx(ke,{"aria-hidden":!0})]})})},r.id)})})}function G({searchProps:a,loading:t,error:n,retry:i,empty:l,tools:d,notice:m,...r}){return e.jsxs(H,{layout:"list",children:[e.jsxs("div",{className:"pf-dialog-results__controls",children:[e.jsx(te,{fullWidth:!0,type:"search",...a}),d,m&&e.jsx("div",{className:"pf-dialog-results__notice",children:m})]}),t||n||!r.items.length?e.jsx("div",{className:"pf-dialog-results__state",children:t?e.jsx(Se,{label:t}):e.jsxs(e.Fragment,{children:[e.jsx(g,{role:n?"alert":"status",variant:"body-compact",tone:n?"danger":"muted",children:n||l}),n&&i&&e.jsx(c,{emphasis:"tertiary",onClick:i.onClick,children:i.label})]})}):e.jsx(Y,{...r})]})}function ne({search:a,results:t,previewLabel:n,previewHeader:i,children:l}){return e.jsxs(H,{className:"pf-dialog-picker",children:[e.jsxs("div",{className:"pf-dialog-picker__collection",children:[a,e.jsx("div",{className:"pf-dialog-picker__results",children:t})]}),e.jsxs("section",{className:"pf-dialog-picker__preview","aria-label":n,tabIndex:i?0:void 0,children:[i&&e.jsx("div",{className:"pf-dialog-picker__header",children:i}),e.jsx("div",{className:"pf-dialog-picker__content",children:l})]})]})}function ie({mode:a,items:t,limit:n,initialSelection:i=[],headingActions:l,loading:d,error:m,onRetry:r,onClose:s,onConfirm:v,finalFocus:C,labels:o}){const w=p.useRef(null),[ae,se]=p.useState(""),[oe,le]=p.useState(()=>[...new Set(i)].slice(0,a==="single"?1:void 0)),J=a==="single"?1:n??1/0,ce=new Set(t.filter(u=>!u.disabledLabel).map(u=>u.id)),x=oe.filter(u=>ce.has(u)),X=ae.trim().toLocaleLowerCase(),de=X?t.filter(({label:u,description:M,searchText:U})=>[u,M,U].some(me=>me?.toLocaleLowerCase().includes(X))):t,Z=!d&&!m&&x.length>0&&x.length<=J;return e.jsx(b,{open:!0,onOpenChange:u=>{u||s()},children:e.jsxs(j,{size:"extra-large",layout:"sectioned",closeLabel:o.close,initialFocus:w,finalFocus:C,children:[e.jsxs(D,{actions:l,children:[e.jsx(k,{children:o.heading}),o.description&&e.jsx(W,{children:o.description})]}),e.jsx(G,{searchProps:{ref:w,placeholder:o.search,delay:0,onSearch:se},loading:d?o.loading??o.heading:void 0,error:m,empty:t.length?o.noResults:o.empty,retry:r&&o.retry?{label:o.retry,onClick:r}:void 0,label:o.heading,items:de,selected:x,mode:a,limit:J,onChoose:(u,M)=>le(M?x.filter(U=>U!==u.id):a==="single"?[u.id]:[...x,u.id])}),e.jsx(K,{summary:e.jsx(g,{variant:"body-compact",tone:"muted","aria-live":"polite",children:o.summary(x.length)}),children:e.jsx(c,{disabled:!Z,onClick:()=>{Z&&v(x)},children:o.confirm})})]})})}Y.__docgenInfo={description:"",methods:[],displayName:"SelectionList",props:{label:{required:!0,tsType:{name:"string"},description:""},mode:{required:!0,tsType:{name:"union",raw:'"single" | "multiple"',elements:[{name:"literal",value:'"single"'},{name:"literal",value:'"multiple"'}]},description:""},items:{required:!0,tsType:{name:"unknown"},description:""},selected:{required:!0,tsType:{name:"unknown"},description:""},busy:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},limit:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"Infinity",computed:!0}},onChoose:{required:!0,tsType:{name:"signature",type:"function",raw:"(item: SelectionOption, active: boolean) => void",signature:{arguments:[{type:{name:"SelectionOption"},name:"item"},{type:{name:"boolean"},name:"active"}],return:{name:"void"}}},description:""}}};G.__docgenInfo={description:"",methods:[],displayName:"SelectionBody",props:{label:{required:!0,tsType:{name:"string"},description:""},mode:{required:!0,tsType:{name:"union",raw:'"single" | "multiple"',elements:[{name:"literal",value:'"single"'},{name:"literal",value:'"multiple"'}]},description:""},items:{required:!0,tsType:{name:"unknown"},description:""},selected:{required:!0,tsType:{name:"unknown"},description:""},busy:{required:!1,tsType:{name:"boolean"},description:""},limit:{required:!1,tsType:{name:"number"},description:""},onChoose:{required:!0,tsType:{name:"signature",type:"function",raw:"(item: SelectionOption, active: boolean) => void",signature:{arguments:[{type:{name:"SelectionOption"},name:"item"},{type:{name:"boolean"},name:"active"}],return:{name:"void"}}},description:""},searchProps:{required:!0,tsType:{name:"intersection",raw:`Omit<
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
  /** Native character count, separate from the control height. */
  htmlSize?: number;
  /** The compact inset uses 8px side padding and keeps 14px type on narrow screens. */
  inset?: "default" | "compact";
  /** Align the typed value within a column. Defaults to left. */
  align?: "left" | "center" | "right";
  /** Non-interactive content at the end of the field, such as a unit. */
  trailingAdornment?: ReactNode;
}`,signature:{properties:[{key:"className",value:{name:"string",required:!1}},{key:"size",value:{name:"unknown[number]",raw:"(typeof inputSizes)[number]",required:!1}},{key:"htmlSize",value:{name:"number",required:!1},description:"Native character count, separate from the control height."},{key:"inset",value:{name:"union",raw:'"default" | "compact"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"compact"'}],required:!1},description:"The compact inset uses 8px side padding and keeps 14px type on narrow screens."},{key:"align",value:{name:"union",raw:'"left" | "center" | "right"',elements:[{name:"literal",value:'"left"'},{name:"literal",value:'"center"'},{name:"literal",value:'"right"'}],required:!1},description:"Align the typed value within a column. Defaults to left."},{key:"trailingAdornment",value:{name:"ReactNode",required:!1},description:"Non-interactive content at the end of the field, such as a unit."}]}}]},{name:"union",raw:'"onChange" | "value" | "defaultValue" | "placeholder"',elements:[{name:"literal",value:'"onChange"'},{name:"literal",value:'"value"'},{name:"literal",value:'"defaultValue"'},{name:"literal",value:'"placeholder"'}]}],raw:`Omit<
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
}`,signature:{properties:[{key:"placeholder",value:{name:"string",required:!0},description:"Shown in the empty field. Also its accessible name when no label is given."},{key:"onSearch",value:{name:"signature",type:"function",raw:"(term: string) => void",signature:{arguments:[{type:{name:"string"},name:"term"}],return:{name:"void"}},required:!1},description:"Called with the term after `delay` ms. A delay of 0 calls it on every change."},{key:"initialValue",value:{name:"string",required:!1},description:"Starting text. The field resets to it whenever it changes."},{key:"delay",value:{name:"number",required:!1},description:"Debounce in milliseconds."},{key:"fullWidth",value:{name:"boolean",required:!1},description:"Fill the available inline space, including in panes wider than the standard search measure."}]}}]},description:""},loading:{required:!1,tsType:{name:"string"},description:""},error:{required:!1,tsType:{name:"string"},description:""},retry:{required:!1,tsType:{name:"signature",type:"object",raw:"{ label: string; onClick: () => void }",signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"onClick",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}}]}},description:""},empty:{required:!0,tsType:{name:"string"},description:""},tools:{required:!1,tsType:{name:"ReactNode"},description:""},notice:{required:!1,tsType:{name:"ReactNode"},description:""}}};ne.__docgenInfo={description:'A search and preview body for a sectioned DialogContent with size="workspace".',methods:[],displayName:"DialogPickerBody",props:{search:{required:!0,tsType:{name:"ReactNode"},description:"A full-width SearchField. The host owns filtering and selection."},results:{required:!0,tsType:{name:"ReactNode"},description:"A SelectionList, custom ListItem rows or result status."},previewLabel:{required:!0,tsType:{name:"string"},description:"Accessible name for the preview region."},previewHeader:{required:!1,tsType:{name:"ReactNode"},description:"A title and optional action. Omit for a centered empty state."},children:{required:!0,tsType:{name:"ReactNode"},description:"EmptyState or the selected record's details."}}};ie.__docgenInfo={description:"Mount for one selection session. Commit the selected IDs only on confirmation.",methods:[],displayName:"SelectionDialog",props:{mode:{required:!0,tsType:{name:"union",raw:'"single" | "multiple"',elements:[{name:"literal",value:'"single"'},{name:"literal",value:'"multiple"'}]},description:""},items:{required:!0,tsType:{name:"unknown"},description:""},limit:{required:!1,tsType:{name:"number"},description:""},initialSelection:{required:!1,tsType:{name:"unknown"},description:"",defaultValue:{value:"[]",computed:!1}},headingActions:{required:!1,tsType:{name:"ReactElement"},description:""},loading:{required:!1,tsType:{name:"boolean"},description:""},error:{required:!1,tsType:{name:"string"},description:""},onRetry:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onClose:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onConfirm:{required:!0,tsType:{name:"signature",type:"function",raw:"(ids: string[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"string"}],raw:"string[]"},name:"ids"}],return:{name:"void"}}},description:""},finalFocus:{required:!1,tsType:{name:'intersection["finalFocus"]',raw:'DialogContentProps["finalFocus"]'},description:""},labels:{required:!0,tsType:{name:"signature",type:"object",raw:`{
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
}`,signature:{properties:[{key:"heading",value:{name:"string",required:!0}},{key:"description",value:{name:"string",required:!1}},{key:"search",value:{name:"string",required:!0}},{key:"empty",value:{name:"string",required:!0}},{key:"noResults",value:{name:"string",required:!0}},{key:"close",value:{name:"string",required:!0}},{key:"confirm",value:{name:"string",required:!0}},{key:"summary",value:{name:"signature",type:"function",raw:"(count: number) => string",signature:{arguments:[{type:{name:"number"},name:"count"}],return:{name:"string"}},required:!0}},{key:"retry",value:{name:"string",required:!1}},{key:"loading",value:{name:"string",required:!1}}]}},description:""}}};const{expect:h,userEvent:y,within:f}=__STORYBOOK_MODULE_TEST__,Jt={title:"Design System Package/Patterns/Dialog workflows",parameters:{layout:"fullscreen",docs:{description:{component:"Use a simple dialog for a short message, an alert for a decision, and a sectioned dialog for a form or selection. Keep search in view while browsing results. Use the two-pane picker when a choice needs a preview before confirmation."}}}},B={render:()=>e.jsxs(b,{defaultOpen:!0,children:[e.jsx(T,{render:e.jsx(c,{}),children:"View details"}),e.jsx(j,{closeLabel:"Close details",size:"small",children:e.jsxs(D,{children:[e.jsx(k,{children:"Import complete"}),e.jsx(W,{children:"All 18 ingredients are available in your library."})]})})]})},A={render:()=>e.jsxs(pe,{defaultOpen:!0,children:[e.jsx(ge,{render:e.jsx(c,{}),children:"Remove document"}),e.jsxs(he,{children:[e.jsxs(ye,{children:[e.jsx(fe,{children:"Remove this document?"}),e.jsx(ve,{children:"The original file will stay in Documents."})]}),e.jsxs(xe,{children:[e.jsx($,{render:e.jsx(c,{emphasis:"secondary"}),children:"Cancel"}),e.jsx($,{render:e.jsx(c,{intent:"destructive"}),children:"Remove"})]})]})]})};function re({summary:a=!1}){const[t,n]=p.useState(!0),i=Array.from({length:24},(l,d)=>t?24-d:d+1);return e.jsxs(b,{defaultOpen:!0,children:[e.jsx(T,{render:e.jsx(c,{}),children:"View history"}),e.jsxs(j,{layout:"sectioned",closeLabel:"Close history",children:[e.jsxs(D,{actions:e.jsx(c,{size:"small",emphasis:"secondary",onClick:()=>n(!t),children:t?"Newest first":"Oldest first"}),children:[e.jsx(k,{children:"Version history"}),e.jsx(W,{children:"Oat drink"})]}),e.jsx(H,{children:i.map(l=>e.jsxs(g,{variant:"body-compact",children:["Version ",l]},l))}),a&&e.jsx(K,{summary:e.jsx(g,{variant:"caption",tone:"muted",children:"24 saved versions"})})]})]})}const R={render:()=>e.jsx(re,{})},q={render:()=>e.jsx(re,{summary:!0})},P={render:()=>e.jsxs(b,{defaultOpen:!0,children:[e.jsx(T,{render:e.jsx(c,{}),children:"Rename project"}),e.jsxs(j,{layout:"sectioned",showCloseButton:!1,children:[e.jsx(D,{children:e.jsx(k,{children:"Rename project"})}),e.jsx(H,{children:e.jsxs(ue,{children:[e.jsx(we,{htmlFor:"project-name",children:"Project name"}),e.jsx(be,{id:"project-name",defaultValue:"Oat drink"})]})}),e.jsxs(K,{children:[e.jsx(z,{render:e.jsx(c,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(z,{render:e.jsx(c,{}),children:"Save changes"})]})]})]})};function S({mode:a,state:t,limit:n}){const i=a==="single",[l,d]=p.useState(!0),[m,r]=p.useState([]),[s,v]=p.useState(t==="error"),C=i?["Breakfast cereals","Oat drink","Plant-based yogurt"]:["Recipe brief","Sensory results","Supplier specification","Nutrition report"];return e.jsxs(e.Fragment,{children:[e.jsx(c,{onClick:()=>d(!0),children:i?"Choose project":"Choose documents"}),e.jsx(g,{role:"status",variant:"body-compact",children:m.join(", ")}),l&&e.jsx(ie,{mode:a,limit:n,initialSelection:m,loading:t==="loading",error:s?"We couldn't load the documents.":void 0,onRetry:()=>v(!1),items:t==="empty"?[]:C.map((o,w)=>({id:o,label:o,icon:i?Te:Q,description:i?["4 recipes","1 recipe","3 recipes"][w]:["PDF · 201 KB","CSV · 18 KB","PDF · 34 KB","PDF · 52 KB"][w],disabledLabel:w===3?"Already linked":void 0})),labels:{heading:i?"Choose a project":"Choose from Documents",description:i?"Select one project for this recipe.":"Choose files to link to this project.",search:i?"Search projects":"Search documents",close:"Close picker",empty:"No documents yet.",noResults:"No matches found.",loading:"Loading documents",retry:"Try again",summary:o=>n?o+" of "+n+" selected":o+" selected",confirm:i?"Choose project":"Add documents"},onClose:()=>d(!1),onConfirm:o=>{r(o),d(!1)}})]})}const ee=[{id:"brief",label:"Project brief",copy:"Summarize the product, the intended audience and the constraints that matter most. List unanswered questions separately."},{id:"notes",label:"Tasting notes",copy:"Describe the aroma, texture and finish of each sample. Record any differences from the reference and suggest one change for the next trial."},{id:"comparison",label:"Recipe comparison",copy:"Compare each revision to the current recipe. Summarize the changes to ingredients, processing steps and packaging."}];function Be(){const[a,t]=p.useState(""),[n,i]=p.useState(),[l,d]=p.useState(),m=ee.filter(s=>s.label.toLowerCase().includes(a.trim().toLowerCase())),r=ee.find(s=>s.id===n);return e.jsxs(b,{defaultOpen:!0,children:[e.jsx(T,{render:e.jsx(c,{}),children:l??"Choose an instruction"}),e.jsxs(j,{layout:"sectioned",size:"workspace",closeLabel:"Close",children:[e.jsxs(D,{children:[e.jsx(k,{children:"Choose an instruction"}),e.jsx(W,{children:"Review the instruction before adding it to your project."})]}),e.jsx(ne,{search:e.jsx(te,{fullWidth:!0,type:"search",placeholder:"Search instructions",initialValue:a,onSearch:t,delay:0}),results:m.length?e.jsx(Y,{label:"Instructions",mode:"single",items:m,selected:n?[n]:[],onChoose:s=>i(s.id)}):e.jsx(g,{role:"status",tone:"muted",variant:"body-compact",children:"No matching instructions"}),previewLabel:"Instruction preview",previewHeader:r&&e.jsxs(e.Fragment,{children:[e.jsx(g,{render:e.jsx("h3",{}),variant:"section-heading",children:r.label}),e.jsx(z,{render:e.jsx(c,{size:"small"}),onClick:()=>d(r.label),children:"Use instruction"})]}),children:r?e.jsx(g,{variant:"body-compact",children:r.copy}):e.jsx(Ce,{headingLevel:3,title:"Select an instruction to preview",icon:e.jsx(Q,{})})})]})]})}const N={render:()=>e.jsx(Be,{}),play:async({canvasElement:a})=>{const t=f(await f(a.ownerDocument.body).findByRole("dialog")),n=f(t.getByRole("region",{name:"Instruction preview"}));await h(n.getByText("Select an instruction to preview")).toBeVisible(),await y.type(t.getByRole("searchbox"),"tasting"),await y.click(t.getByRole("button",{name:"Tasting notes"})),await h(n.getByRole("heading",{name:"Tasting notes"})).toBeVisible(),await h(n.getByRole("button",{name:"Use instruction"})).toBeEnabled()}},L={render:()=>e.jsx(S,{mode:"single"}),play:async({canvasElement:a})=>{const t=f(await f(a.ownerDocument.body).findByRole("dialog")),n=t.getByRole("button",{name:"Breakfast cereals"}),i=t.getByRole("button",{name:"Oat drink"});await y.click(n),await y.click(i),await h(n).toHaveAttribute("aria-pressed","false"),await h(i).toHaveAttribute("aria-pressed","true")}},F={render:()=>e.jsx(S,{mode:"multiple"}),play:async({canvasElement:a})=>{const t=f(await f(a.ownerDocument.body).findByRole("dialog"));await y.click(t.getByRole("button",{name:"Recipe brief"})),await y.click(t.getByRole("button",{name:"Sensory results"})),await h(t.getByText("2 selected")).toBeVisible()}},O={render:()=>e.jsx(S,{mode:"multiple",limit:2})},_={render:()=>e.jsx(S,{mode:"multiple",state:"empty"})},E={render:()=>e.jsx(S,{mode:"multiple",state:"loading"})},I={render:()=>e.jsx(S,{mode:"multiple",state:"error"})};function Ae(){const[a,t]=p.useState(""),[n,i]=p.useState(0),[l,d]=p.useState([]),r=["Oat drink","Almond drink","Oat yogurt","Vanilla yogurt"].filter(s=>s.toLowerCase().includes(a.toLowerCase()));return e.jsxs(b,{defaultOpen:!0,children:[e.jsx(T,{render:e.jsx(c,{}),children:"Choose recipes"}),e.jsxs(j,{size:"extra-large",layout:"sectioned",closeLabel:"Close",children:[e.jsx(D,{children:e.jsx(k,{children:"Choose recipes"})}),e.jsx(G,{mode:"multiple",label:"Recipes",selected:l,searchProps:{placeholder:"Search recipes",delay:0,onSearch:s=>{t(s),i(0)}},empty:"No matching recipes.",tools:e.jsxs(e.Fragment,{children:[e.jsx(c,{size:"small",emphasis:"secondary",disabled:!n,onClick:()=>i(n-1),children:"Previous"}),e.jsxs(g,{variant:"caption",children:["Page ",n+1]}),e.jsx(c,{size:"small",emphasis:"secondary",disabled:(n+1)*2>=r.length,onClick:()=>i(n+1),children:"Next"})]}),items:r.slice(n*2,n*2+2).map(s=>({id:s,label:s,icon:Q})),onChoose:({id:s},v)=>d(v?l.filter(C=>C!==s):[...l,s])}),e.jsx(K,{summary:e.jsxs(g,{variant:"body-compact",tone:"muted","aria-live":"polite",children:[l.length," selected"]}),children:e.jsx(z,{render:e.jsx(c,{disabled:!l.length}),children:"Add recipes"})})]})]})}const V={render:()=>e.jsx(Ae,{}),play:async({canvasElement:a})=>{const t=f(await f(a.ownerDocument.body).findByRole("dialog")),n=t.getByRole("button",{name:"Oat drink"});await y.click(n),await h(n).toHaveAttribute("aria-pressed","true"),await h(n.closest("li")).toHaveAttribute("data-selected"),await h(n).not.toHaveAttribute("aria-current"),await y.click(t.getByRole("button",{name:"Next"})),await y.click(t.getByRole("button",{name:"Vanilla yogurt"})),await h(t.getByText("2 selected")).toBeVisible()}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => <History />
}`,...R.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => <History summary />
}`,...q.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...V.parameters?.docs?.source}}};const Xt=["SimpleMessage","Confirmation","HeaderActionWithoutFooter","SummaryWithoutFooterActions","FormWithFooterActions","PickerWithPreview","SingleSelection","MultipleSelection","SelectionLimit","EmptyList","Loading","Retry","AcrossPages"];export{V as AcrossPages,A as Confirmation,_ as EmptyList,P as FormWithFooterActions,R as HeaderActionWithoutFooter,E as Loading,F as MultipleSelection,N as PickerWithPreview,I as Retry,O as SelectionLimit,B as SimpleMessage,L as SingleSelection,q as SummaryWithoutFooterActions,Xt as __namedExportsOrder,Jt as default};
