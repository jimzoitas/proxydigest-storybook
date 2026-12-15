import{j as e,r as p}from"./iframe-BsAl6Sa_.js";import{F as W}from"./filter-field-D9iHzDP0.js";import{S as ne,a as te,b as ie,c as ae,d as re}from"./select-D9StRVsH.js";import{C as J,a as Q,c as se}from"./card-q0a82Hux.js";import{T as b}from"./text-JBIr8NdP.js";import{b as Z,d as B,c as oe}from"./detail-workspace-CI7jsK2W.js";import{I as le}from"./input-DwOQru7j.js";import{B as x}from"./button-Boz-g-t0.js";import{B as G}from"./badge-Deo0ITTL.js";import{P as ce}from"./plus-BfjQh1lV.js";import{a as ue,b as de}from"./filter-chip-CEVXnh69.js";import{T as me,b as pe,c as K,d as C,e as ge,f as P}from"./table-D5HxUsNV.js";import{P as ve}from"./pencil-No4JPcU5.js";import{X as he}from"./x-BX3e9e0i.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                    */import"./chevron-down-BMkjelGs.js";import"./createLucideIcon-EFLhlGgX.js";import"./floating-BNEmHnI0.js";import"./check-04HTCRAw.js";import"./icon-BG3IyeT9.js";import"./SelectSeparator-dZdVtttz.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useRenderElement-gHkvd7fG.js";import"./ListboxSeparator-oWZY-59H.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./reason-parts-DqKsdC5t.js";import"./useIsoLayoutEffect-M-4Wpauv.js";import"./FloatingRootStore-CKZRaLpI.js";import"./useOpenChangeComplete-DtN4XdSP.js";import"./index-CzcO0qz7.js";import"./index-B9TONg8Z.js";import"./useAnimationFrame-gSJXAqu9.js";import"./useOnMount-DYUkjYsl.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DQDyePqS.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BgeSxt39.js";import"./with-selector-DlUVWgFH.js";import"./useTimeout-C1qVtmOK.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-gHQJ3Dxh.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-rr0lp921.js";import"./useValueAsRef-DSRaxZ7I.js";import"./useSetFieldFocused-Dp_0VIDL.js";import"./useBaseUiId-0TWKCUhR.js";import"./formatErrorMessage-ChoxhDD1.js";import"./getPseudoElementBounds-uO4QQEfo.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-2gSlFyzD.js";import"./useOpenInteractionType-DYFXQBf0.js";import"./useTypeahead-6Z4259V1.js";import"./useButton-x1zgUIn0.js";import"./inertValue-BuS5X-bJ.js";import"./CompositeList-D8hnLZk9.js";import"./useCompositeListItem-BZXHJN1L.js";import"./usePositioner-C5c3j8Uw.js";import"./DirectionContext-DV8-hmN6.js";import"./useAnchoredPopupScrollLock-DGsanrxM.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-meGvh2jV.js";import"./composite-DrRmP47D.js";import"./CSPContext-DFCd93FU.js";import"./useRender-LQO7Jkv8.js";import"./tooltip-DHaC8Fir.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-DRcbEASK.js";import"./store-SMXkMIgy.js";import"./safePolygon-Dr-WknvY.js";import"./useFocus-CZJe61-q.js";import"./usePopupHandleStore-BVmake-6.js";import"./FloatingPortalLite-D4-AKKtC.js";import"./page-header-surface-C5jOVmrC.js";import"./separator-DSGemeoT.js";import"./Separator-CZ2A6J5W.js";import"./Input-CN2GkIu1.js";import"./indicator-cTGK9osh.js";import"./Button-BzUGCNZ4.js";import"./loader-circle-0Cnn71lR.js";/* empty css                     */import"./toggle-BM7COzAE.js";import"./Toggle-D3x9D7Wk.js";import"./CompositeItem-dWTGbagm.js";import"./useCompositeItem-DZw9fRZB.js";import"./RadioGroup-Dm1iP38M.js";import"./CompositeRoot-Bo9Uj5Z1.js";import"./FieldItemContext-DN1xGt3P.js";import"./useAriaLabelledBy-BrznEApA.js";function N({label:l,id:a,value:c,options:s,onChange:h,triggerRef:g,disabled:u}){return e.jsxs(ne,{items:s,value:c||null,disabled:u,onValueChange:i=>{i!==null&&h(i)},children:[e.jsx(te,{ref:g,id:a,size:"small","aria-label":l,children:e.jsx(ie,{})}),e.jsx(ae,{children:s.map(i=>e.jsx(re,{value:i.value,children:i.label},i.value))})]})}function $({title:l,labels:a,value:c,scaleOptions:s,onChange:h,onSubmit:g,onCancel:u,disabled:i,submitDisabled:v,error:y,help:r}){const d=p.useId(),m=p.useRef(null);return p.useEffect(()=>{m.current?.focus()},[]),e.jsx(J,{surface:"muted",render:e.jsx("form",{"aria-labelledby":d,onSubmit:o=>{o.preventDefault(),!i&&!v&&g()}}),children:e.jsxs(Q,{children:[e.jsx(b,{id:d,variant:"section-heading",render:e.jsx("h3",{}),weight:"semibold",children:l}),e.jsxs(Z,{columns:2,density:"compact",children:[e.jsx(W,{caption:a.scale,htmlFor:d+"-scale",children:e.jsx(N,{id:d+"-scale",label:a.scale,triggerRef:m,disabled:i,value:c.scale,options:s,onChange:o=>h({...c,scale:o})})}),["batch","site","name"].map(o=>e.jsx(W,{caption:a[o],htmlFor:d+o,children:e.jsx(le,{id:d+o,size:"small",value:c[o],disabled:i,onChange:f=>h({...c,[o]:f.target.value})})},o))]}),r&&e.jsx(b,{variant:"footnote",tone:"muted",children:r}),y&&e.jsx(b,{variant:"footnote",tone:"danger",role:"alert",children:y}),e.jsxs(B,{children:[e.jsx(x,{type:"submit",size:"small",disabled:i||v,children:a.submit}),e.jsx(x,{type:"button",size:"small",emphasis:"tertiary",disabled:i,onClick:u,children:a.cancel})]})]})})}N.__docgenInfo={description:"",methods:[],displayName:"ConfigurationSelect",props:{label:{required:!0,tsType:{name:"string"},description:""},id:{required:!1,tsType:{name:"string"},description:""},value:{required:!0,tsType:{name:"string"},description:""},options:{required:!0,tsType:{name:"unknown"},description:""},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},triggerRef:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLButtonElement"}],raw:"Ref<HTMLButtonElement>"},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:""}}};$.__docgenInfo={description:"",methods:[],displayName:"ConfigurationEditor",props:{title:{required:!0,tsType:{name:"string"},description:""},labels:{required:!0,tsType:{name:"Record",elements:[{name:"union",raw:'keyof ConfigurationDraft | "submit" | "cancel"',elements:[{name:"signature",type:"object",raw:`{
  scale: string;
  batch: string;
  site: string;
  name: string;
}`,signature:{properties:[{key:"scale",value:{name:"string",required:!0}},{key:"batch",value:{name:"string",required:!0}},{key:"site",value:{name:"string",required:!0}},{key:"name",value:{name:"string",required:!0}}]}},{name:"literal",value:'"submit"'},{name:"literal",value:'"cancel"'}]},{name:"string"}],raw:'Record<keyof ConfigurationDraft | "submit" | "cancel", string>'},description:""},value:{required:!0,tsType:{name:"signature",type:"object",raw:`{
  scale: string;
  batch: string;
  site: string;
  name: string;
}`,signature:{properties:[{key:"scale",value:{name:"string",required:!0}},{key:"batch",value:{name:"string",required:!0}},{key:"site",value:{name:"string",required:!0}},{key:"name",value:{name:"string",required:!0}}]}},description:""},scaleOptions:{required:!0,tsType:{name:"unknown"},description:""},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(draft: ConfigurationDraft) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{
  scale: string;
  batch: string;
  site: string;
  name: string;
}`,signature:{properties:[{key:"scale",value:{name:"string",required:!0}},{key:"batch",value:{name:"string",required:!0}},{key:"site",value:{name:"string",required:!0}},{key:"name",value:{name:"string",required:!0}}]}},name:"draft"}],return:{name:"void"}}},description:""},onSubmit:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onCancel:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:""},submitDisabled:{required:!1,tsType:{name:"boolean"},description:""},error:{required:!1,tsType:{name:"string"},description:""},help:{required:!1,tsType:{name:"string"},description:""}}};function V({title:l,count:a,rows:c,labels:s,help:h,filter:g,actions:u,add:i,editor:v,evidenceOptions:y,disabled:r}){const d=p.useId(),m=p.useRef(null),o=p.useRef(null),f=!!v;p.useEffect(()=>{!f&&m.current&&((m.current.isConnected?m.current:o.current)?.focus({preventScroll:!0}),m.current=null)},[f]);const w=c.some(n=>n.edit||n.remove);return e.jsxs(J,{render:e.jsx("section",{"aria-labelledby":d,"aria-busy":r||void 0}),children:[e.jsx(Q,{children:e.jsx(oe,{actions:!v&&(u||i)&&e.jsxs(B,{children:[u,i&&e.jsxs(x,{ref:o,size:"small",emphasis:"secondary",disabled:r||i.disabled,onClick:n=>{m.current=n.currentTarget,i.onClick()},children:[e.jsx(ce,{"aria-hidden":!0}),i.label]})]}),children:e.jsxs(B,{children:[e.jsx(b,{id:d,render:e.jsx("h2",{}),variant:"section-heading",weight:"semibold",children:l}),e.jsx(G,{variant:"count",size:"small",children:a})]})})}),e.jsx(se,{children:e.jsxs(Z,{columns:1,density:"compact",children:[g&&g.options.length>1&&e.jsx(ue,{disabled:r,"aria-label":g.label,value:g.value,onValueChange:n=>g.onChange(n),children:g.options.map(({value:n,label:q,count:j})=>e.jsxs(de,{value:n,size:"small",children:[q,j!==void 0&&" "+j]},n))}),c.length>0?e.jsxs(me,{"aria-label":l,children:[e.jsx(pe,{children:e.jsxs(K,{children:[e.jsx(C,{scope:"col",children:s.configuration}),e.jsx(C,{scope:"col",children:s.scaleBatch}),e.jsx(C,{scope:"col",children:s.site}),e.jsx(C,{scope:"col",children:s.evidence}),w&&e.jsx(C,{scope:"col",children:s.actions})]})}),e.jsx(ge,{children:c.map(n=>e.jsxs(K,{children:[e.jsx(C,{scope:"row",children:e.jsxs(B,{children:[e.jsx(b,{variant:"footnote",tone:"muted",render:e.jsx("span",{}),children:n.code})," ",n.open?e.jsx(x,{size:"small",emphasis:"link","aria-label":n.open.label,disabled:r||n.open.disabled,onClick:n.open.onClick,children:n.name||n.open.label}):n.name]})}),e.jsxs(P,{children:[n.scaleVariant?e.jsx(G,{size:"small",variant:n.scaleVariant,children:n.scale}):n.scale," / ",n.batch||s.missing]}),e.jsx(P,{children:n.site||s.missing}),e.jsx(P,{children:n.onEvidenceChange&&y?.length?e.jsx(N,{disabled:r,value:n.evidence.value,options:y,onChange:n.onEvidenceChange,label:n.evidenceLabel??s.evidence+" "+n.code}):n.evidence.label}),w&&e.jsx(P,{children:e.jsxs(B,{children:[n.edit&&e.jsx(x,{iconOnly:!0,size:"small",emphasis:"ghost","aria-label":n.edit.label,title:n.edit.label,disabled:r||n.edit.disabled,onClick:q=>{m.current=q.currentTarget,n.edit?.onClick()},children:e.jsx(ve,{"aria-hidden":!0})}),n.remove&&e.jsx(x,{iconOnly:!0,size:"small",emphasis:"ghost",intent:"destructive","aria-label":n.remove.label,title:n.remove.label,disabled:r||n.remove.disabled,onClick:n.remove.onClick,children:e.jsx(he,{"aria-hidden":!0})})]})})]},n.id))})]}):!v&&e.jsx(b,{variant:"body-compact",tone:"muted",children:s.empty}),v&&e.jsx($,{...v,disabled:r||v.disabled}),h&&e.jsx(b,{variant:"footnote",tone:"muted",children:h})]})})]})}V.__docgenInfo={description:"Compact records with host-controlled filters, evidence, actions and optional inline editing.",methods:[],displayName:"ConfigurationList",props:{title:{required:!0,tsType:{name:"string"},description:""},count:{required:!0,tsType:{name:"number"},description:""},rows:{required:!0,tsType:{name:"unknown"},description:""},labels:{required:!0,tsType:{name:"Record",elements:[{name:"union",raw:`| "configuration"
| "scaleBatch"
| "site"
| "evidence"
| "actions"
| "missing"
| "empty"`,elements:[{name:"literal",value:'"configuration"'},{name:"literal",value:'"scaleBatch"'},{name:"literal",value:'"site"'},{name:"literal",value:'"evidence"'},{name:"literal",value:'"actions"'},{name:"literal",value:'"missing"'},{name:"literal",value:'"empty"'}]},{name:"string"}],raw:`Record<
  | "configuration"
  | "scaleBatch"
  | "site"
  | "evidence"
  | "actions"
  | "missing"
  | "empty",
  string
>`},description:""},help:{required:!1,tsType:{name:"string"},description:""},filter:{required:!1,tsType:{name:"signature",type:"object",raw:`{
  label: string;
  value: string;
  options: readonly (ConfigurationOption & { count?: number })[];
  onChange: (value: string) => void;
}`,signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"value",value:{name:"string",required:!0}},{key:"options",value:{name:"unknown",required:!0}},{key:"onChange",value:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}},required:!0}}]}},description:""},actions:{required:!1,tsType:{name:"ReactNode"},description:"Secondary header actions. The host manages disabled state."},add:{required:!1,tsType:{name:"signature",type:"object",raw:"{ label: string; onClick: () => void; disabled?: boolean }",signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"onClick",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}},{key:"disabled",value:{name:"boolean",required:!1}}]}},description:""},editor:{required:!1,tsType:{name:"union",raw:"ConfigurationEditorProps | null",elements:[{name:"signature",type:"object",raw:`{
  title: string;
  labels: Record<keyof ConfigurationDraft | "submit" | "cancel", string>;
  value: ConfigurationDraft;
  scaleOptions: readonly ConfigurationOption[];
  onChange: (draft: ConfigurationDraft) => void;
  onSubmit: () => void;
  onCancel: () => void;
  disabled?: boolean;
  submitDisabled?: boolean;
  error?: string;
  help?: string;
}`,signature:{properties:[{key:"title",value:{name:"string",required:!0}},{key:"labels",value:{name:"Record",elements:[{name:"union",raw:'keyof ConfigurationDraft | "submit" | "cancel"',elements:[{name:"signature",type:"object",raw:`{
  scale: string;
  batch: string;
  site: string;
  name: string;
}`,signature:{properties:[{key:"scale",value:{name:"string",required:!0}},{key:"batch",value:{name:"string",required:!0}},{key:"site",value:{name:"string",required:!0}},{key:"name",value:{name:"string",required:!0}}]},required:!0},{name:"literal",value:'"submit"'},{name:"literal",value:'"cancel"'}]},{name:"string"}],raw:'Record<keyof ConfigurationDraft | "submit" | "cancel", string>',required:!0}},{key:"value",value:{name:"signature",type:"object",raw:`{
  scale: string;
  batch: string;
  site: string;
  name: string;
}`,signature:{properties:[{key:"scale",value:{name:"string",required:!0}},{key:"batch",value:{name:"string",required:!0}},{key:"site",value:{name:"string",required:!0}},{key:"name",value:{name:"string",required:!0}}]},required:!0}},{key:"scaleOptions",value:{name:"unknown",required:!0}},{key:"onChange",value:{name:"signature",type:"function",raw:"(draft: ConfigurationDraft) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{
  scale: string;
  batch: string;
  site: string;
  name: string;
}`,signature:{properties:[{key:"scale",value:{name:"string",required:!0}},{key:"batch",value:{name:"string",required:!0}},{key:"site",value:{name:"string",required:!0}},{key:"name",value:{name:"string",required:!0}}]},required:!0},name:"draft"}],return:{name:"void"}},required:!0}},{key:"onSubmit",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}},{key:"onCancel",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}},{key:"disabled",value:{name:"boolean",required:!1}},{key:"submitDisabled",value:{name:"boolean",required:!1}},{key:"error",value:{name:"string",required:!1}},{key:"help",value:{name:"string",required:!1}}]}},{name:"null"}]},description:""},evidenceOptions:{required:!1,tsType:{name:"unknown"},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:""}}};const{expect:L,userEvent:D,within:U}=__STORYBOOK_MODULE_TEST__,ye={configuration:"Configuration",scaleBatch:"Scale / batch",site:"Facility / line",evidence:"Evidence",actions:"Actions",missing:"Not recorded",empty:"No configurations yet. Add one for each batch size, facility or line."},fe={scale:"Scale",batch:"Batch size",site:"Facility / line",name:"Name (optional)",submit:"Save",cancel:"Cancel"},X=["Benchtop","Pilot","Industrial"].map(l=>({value:l,label:l})),k=[{value:"draft",label:"Draft"},{value:"development",label:"In development"},{value:"simulated",label:"Simulated (predicted)"},{value:"validated",label:"Validated (measured)"}],Y={scale:"Benchtop",batch:"",site:"",name:""},be=[{id:"1",code:"PC01",scale:"Benchtop",name:"Baseline",batch:"1 kg",site:"Development kitchen",evidence:k[0]},{id:"2",code:"PC02",scale:"Pilot",name:"Pilot line 1",batch:"50 kg",site:"",evidence:k[2]},{id:"3",code:"PC03",scale:"Pilot",name:"Pilot line 2",batch:"",site:"Pilot plant",evidence:k[1]}];function S({readOnly:l=!1,initialEditor:a=!1,empty:c=!1,pending:s=!1}){const[h,g]=p.useState(!0),[u,i]=p.useState(c?[]:be),[v,y]=p.useState("all"),[r,d]=p.useState(a?"new":null),[m,o]=p.useState(Y),[f,w]=p.useState(4),n=t=>{o(t?{scale:t.scale,batch:t.batch,site:t.site,name:t.name}:Y),d(t?.id??"new")},q=()=>{r==="new"?(i([...u,{...m,id:String(f),code:"PC"+String(f).padStart(2,"0"),evidence:k[0]}]),w(f+1)):i(u.map(t=>t.id===r?{...t,...m,evidence:k[0]}:t)),y("all"),d(null)},j=X.map(t=>({...t,count:u.filter(E=>E.scale===t.value).length})).filter(({count:t})=>t>0),H=j.some(t=>t.value===v)?v:"all",ee=u.filter(t=>H==="all"||t.scale===H).map(t=>({...t,scaleVariant:t.scale==="Benchtop"?"warning":t.scale==="Pilot"?"information":"secondary",...l?{}:{edit:{label:"Edit "+t.code,onClick:()=>n(t)},remove:{label:"Remove "+t.code,onClick:()=>i(u.filter(E=>E.id!==t.id))},evidenceLabel:"Evidence for "+t.code,onEvidenceChange:E=>{const M=k.find(T=>T.value===E);M&&i(u.map(T=>T.id===t.id?{...T,evidence:M}:T))}}}));return e.jsx(V,{title:"Process configurations",labels:ye,count:u.length,rows:ee,disabled:s,actions:l&&e.jsx(x,{size:"small",emphasis:"secondary",onClick:()=>g(t=>!t),children:h?"Hide guidance":"Show guidance"}),help:h?"Each configuration has its own evidence.":void 0,filter:j.length>1?{label:"Filter by scale",value:H,options:[{label:"All",value:"all"},...j],onChange:y}:void 0,add:l?void 0:{label:"Add configuration",onClick:()=>n()},evidenceOptions:k,editor:r?{title:r==="new"?"Add configuration":"Edit configuration",value:m,scaleOptions:X,labels:fe,onChange:o,onSubmit:q,onCancel:()=>d(null),help:r==="new"?void 0:"Changing these details resets this configuration’s evidence to Draft."}:void 0})}const ot={title:"Patterns/Configuration List",component:V,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"A controlled list for operating configurations, with scale filtering, independent evidence states and a labelled inline editor."}}},render:()=>e.jsx(S,{})},z={},R={render:()=>e.jsx(S,{initialEditor:!0})},I={render:()=>e.jsx(S,{readOnly:!0})},F={render:()=>e.jsx(S,{empty:!0})},O={render:()=>e.jsx(S,{initialEditor:!0,pending:!0})},_={...R,globals:{viewport:{value:"mobile1",isRotated:!1}}},A={play:async({canvasElement:l})=>{const a=U(l);await D.click(a.getByRole("radio",{name:"Pilot 2"})),await L(a.queryByRole("rowheader",{name:/PC01/})).not.toBeInTheDocument(),await D.click(a.getByRole("button",{name:"Edit PC02"}));const c=U(a.getByRole("form",{name:"Edit configuration"}));await D.clear(c.getByRole("textbox",{name:"Batch size"})),await D.type(c.getByRole("textbox",{name:"Batch size"}),"65 kg{Enter}"),await L(a.getByRole("row",{name:/PC02.*65 kg/})).toBeInTheDocument(),await L(a.getByRole("button",{name:"Edit PC02"})).toHaveFocus()}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:"{}",...z.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => <Example initialEditor />
}`,...R.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => <Example readOnly />
}`,...I.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => <Example empty />
}`,...F.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => <Example initialEditor pending />
}`,...O.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  ...InlineEditor,
  globals: {
    viewport: {
      value: "mobile1",
      isRotated: false
    }
  }
}`,..._.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("radio", {
      name: "Pilot 2"
    }));
    await expect(canvas.queryByRole("rowheader", {
      name: /PC01/
    })).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", {
      name: "Edit PC02"
    }));
    const form = within(canvas.getByRole("form", {
      name: "Edit configuration"
    }));
    await userEvent.clear(form.getByRole("textbox", {
      name: "Batch size"
    }));
    await userEvent.type(form.getByRole("textbox", {
      name: "Batch size"
    }), "65 kg{Enter}");
    await expect(canvas.getByRole("row", {
      name: /PC02.*65 kg/
    })).toBeInTheDocument();
    await expect(canvas.getByRole("button", {
      name: "Edit PC02"
    })).toHaveFocus();
  }
}`,...A.parameters?.docs?.source}}};const lt=["Configurations","InlineEditor","ReadOnly","Empty","Saving","Narrow","EditAndFilter"];export{z as Configurations,A as EditAndFilter,F as Empty,R as InlineEditor,_ as Narrow,I as ReadOnly,O as Saving,lt as __namedExportsOrder,ot as default};
