import{r as p,j as e}from"./iframe-Cp_sHRq3.js";import{D as w,a as D,b as C,c as S,d as M,e as E,f as K,g as I,h as le,i as W}from"./dialog-BTuBvZJf.js";import{B as c}from"./button-h1w3e3I-.js";import{A as ce,a as de,b as me,c as ue,d as pe,e as ge,f as he,g as J}from"./alert-dialog-CQQeQNxK.js";import{L as ye}from"./label-CNVbxs24.js";import{I as fe}from"./input-BwFN8bqH.js";import{T as g}from"./text-DD4LQ14b.js";import{S as ve}from"./search-field-CfyiYDKu.js";import{S as xe}from"./spinner-markup-DP0ir7b_.js";import{L as je}from"./list-item-CB4HlLlc.js";import{C as be}from"./check-BWd6wJCs.js";import{P as we}from"./plus-B5cNYeY_.js";import{F as De}from"./folder-Bx1fHVRx.js";import{F as X}from"./file-text-bKcBM0VE.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-7opR1ftB.js";import"./createLucideIcon-DLHfsfLR.js";import"./DialogRoot-nnjOmfxn.js";import"./ReactStore-ppjwMVST.js";import"./index-DzAoa-A8.js";import"./index-BEIb6dEt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-OyOrnHTE.js";import"./useIsoLayoutEffect-BrSAgmqV.js";import"./useRenderElement-BLf1H7vI.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CbN2exqg.js";import"./with-selector-CTJvd00K.js";import"./DialogTrigger-Dnw_euZV.js";import"./useOpenInteractionType-DINnVki6.js";import"./useTimeout-CDglJLiK.js";import"./useOnMount-Co2MH6RN.js";import"./useAnimationFrame-Bvg3N5kf.js";import"./useValueAsRef-BI9jorix.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-C5AEVfDp.js";import"./useOpenChangeComplete-D-P_4xD7.js";import"./useTransitionStatus-CwLH58ti.js";import"./useValueChanged-c_6qHEap.js";import"./store-DV-dZYOu.js";import"./useButton-BJyDTRDn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-I7iAphPN.js";import"./composite-DrRmP47D.js";import"./inertValue-fJAo3mFH.js";import"./usePopupHandleStore-JlAm-gD5.js";import"./indicator-CAjBtBRZ.js";import"./Button-ByVFBI5d.js";import"./loader-circle-CWXd41I_.js";import"./AlertDialogTrigger-BT59FIm-.js";/* empty css                    */import"./Input-DEO7yH8B.js";import"./useSetFieldFocused-DQcTkZW7.js";import"./useRender-DTSzhKjJ.js";import"./index.module-UdkXi-da.js";import"./search-DPipLT9i.js";import"./chevron-right-BmsPwwp0.js";function Z({items:s,selected:n,mode:t,busy:r=!1,limit:l=1/0,label:d,onChoose:u}){return e.jsx("ul",{className:"pf-dialog-results","aria-label":d,children:s.map(i=>{const o=n.includes(i.id),h=r||!!i.disabledLabel||!o&&t==="multiple"&&n.length>=l;return e.jsx("li",{"data-selected":o||void 0,children:e.jsx(je,{wrap:!0,label:i.label,"aria-label":[i.label,i.disabledLabel].filter(Boolean).join(", "),"aria-description":i.description,description:i.description,title:i.description,icon:i.icon,"aria-pressed":o,disabled:h,onClick:()=>u(i,o),endContent:e.jsxs("span",{className:"pf-dialog-results__marker",children:[i.meta,i.disabledLabel?e.jsx(g,{render:e.jsx("span",{}),variant:"caption",children:i.disabledLabel}):o?e.jsx(be,{"aria-hidden":!0}):e.jsx(we,{"aria-hidden":!0})]})})},i.id)})})}function Q({searchProps:s,loading:n,error:t,retry:r,empty:l,tools:d,notice:u,...i}){return e.jsxs(K,{layout:"list",children:[e.jsxs("div",{className:"pf-dialog-results__controls",children:[e.jsx(ve,{fullWidth:!0,type:"search",...s}),d,u&&e.jsx("div",{className:"pf-dialog-results__notice",children:u})]}),n||t||!i.items.length?e.jsx("div",{className:"pf-dialog-results__state",children:n?e.jsx(xe,{label:n}):e.jsxs(e.Fragment,{children:[e.jsx(g,{role:t?"alert":"status",variant:"body-compact",tone:t?"danger":"muted",children:t||l}),t&&r&&e.jsx(c,{emphasis:"tertiary",onClick:r.onClick,children:r.label})]})}):e.jsx(Z,{...i})]})}function $({mode:s,items:n,limit:t,initialSelection:r=[],headingActions:l,loading:d,error:u,onRetry:i,onClose:o,onConfirm:h,finalFocus:b,labels:a}){const v=p.useRef(null),[ne,te]=p.useState(""),[re,ie]=p.useState(()=>[...new Set(r)].slice(0,s==="single"?1:void 0)),U=s==="single"?1:t??1/0,ae=new Set(n.filter(m=>!m.disabledLabel).map(m=>m.id)),y=re.filter(m=>ae.has(m)),Y=ne.trim().toLocaleLowerCase(),se=Y?n.filter(({label:m,description:z,searchText:H})=>[m,z,H].some(oe=>oe?.toLocaleLowerCase().includes(Y))):n,G=!d&&!u&&y.length>0&&y.length<=U;return e.jsx(w,{open:!0,onOpenChange:m=>{m||o()},children:e.jsxs(D,{size:"extra-large",layout:"sectioned",closeLabel:a.close,initialFocus:v,finalFocus:b,children:[e.jsxs(C,{actions:l,children:[e.jsx(S,{children:a.heading}),a.description&&e.jsx(M,{children:a.description})]}),e.jsx(Q,{searchProps:{ref:v,placeholder:a.search,delay:0,onSearch:te},loading:d?a.loading??a.heading:void 0,error:u,empty:n.length?a.noResults:a.empty,retry:i&&a.retry?{label:a.retry,onClick:i}:void 0,label:a.heading,items:se,selected:y,mode:s,limit:U,onChoose:(m,z)=>ie(z?y.filter(H=>H!==m.id):s==="single"?[m.id]:[...y,m.id])}),e.jsx(E,{summary:e.jsx(g,{variant:"body-compact",tone:"muted","aria-live":"polite",children:a.summary(y.length)}),children:e.jsx(c,{disabled:!G,onClick:()=>{G&&h(y)},children:a.confirm})})]})})}Z.__docgenInfo={description:"",methods:[],displayName:"SelectionList",props:{label:{required:!0,tsType:{name:"string"},description:""},mode:{required:!0,tsType:{name:"union",raw:'"single" | "multiple"',elements:[{name:"literal",value:'"single"'},{name:"literal",value:'"multiple"'}]},description:""},items:{required:!0,tsType:{name:"unknown"},description:""},selected:{required:!0,tsType:{name:"unknown"},description:""},busy:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},limit:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"Infinity",computed:!0}},onChoose:{required:!0,tsType:{name:"signature",type:"function",raw:"(item: SelectionOption, active: boolean) => void",signature:{arguments:[{type:{name:"SelectionOption"},name:"item"},{type:{name:"boolean"},name:"active"}],return:{name:"void"}}},description:""}}};Q.__docgenInfo={description:"",methods:[],displayName:"SelectionBody",props:{label:{required:!0,tsType:{name:"string"},description:""},mode:{required:!0,tsType:{name:"union",raw:'"single" | "multiple"',elements:[{name:"literal",value:'"single"'},{name:"literal",value:'"multiple"'}]},description:""},items:{required:!0,tsType:{name:"unknown"},description:""},selected:{required:!0,tsType:{name:"unknown"},description:""},busy:{required:!1,tsType:{name:"boolean"},description:""},limit:{required:!1,tsType:{name:"number"},description:""},onChoose:{required:!0,tsType:{name:"signature",type:"function",raw:"(item: SelectionOption, active: boolean) => void",signature:{arguments:[{type:{name:"SelectionOption"},name:"item"},{type:{name:"boolean"},name:"active"}],return:{name:"void"}}},description:""},searchProps:{required:!0,tsType:{name:"intersection",raw:`Omit<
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
  /** Non-interactive content at the end of the field, such as a unit. */
  trailingAdornment?: ReactNode;
}`,elements:[{name:"Omit",elements:[{name:"ComponentProps",elements:[{name:"InputPrimitive"}],raw:"ComponentProps<typeof InputPrimitive>"},{name:"union",raw:'"className" | "size"',elements:[{name:"literal",value:'"className"'},{name:"literal",value:'"size"'}]}],raw:`Omit<
  ComponentProps<typeof InputPrimitive>,
  "className" | "size"
>`},{name:"signature",type:"object",raw:`{
  className?: string;
  size?: InputSize;
  /** Non-interactive content at the end of the field, such as a unit. */
  trailingAdornment?: ReactNode;
}`,signature:{properties:[{key:"className",value:{name:"string",required:!1}},{key:"size",value:{name:"unknown[number]",raw:"(typeof inputSizes)[number]",required:!1}},{key:"trailingAdornment",value:{name:"ReactNode",required:!1},description:"Non-interactive content at the end of the field, such as a unit."}]}}]},{name:"union",raw:'"onChange" | "value" | "defaultValue" | "placeholder"',elements:[{name:"literal",value:'"onChange"'},{name:"literal",value:'"value"'},{name:"literal",value:'"defaultValue"'},{name:"literal",value:'"placeholder"'}]}],raw:`Omit<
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
}`,signature:{properties:[{key:"placeholder",value:{name:"string",required:!0},description:"Shown in the empty field. Also its accessible name when no label is given."},{key:"onSearch",value:{name:"signature",type:"function",raw:"(term: string) => void",signature:{arguments:[{type:{name:"string"},name:"term"}],return:{name:"void"}},required:!1},description:"Called with the term after `delay` ms. A delay of 0 calls it on every change."},{key:"initialValue",value:{name:"string",required:!1},description:"Starting text. The field resets to it whenever it changes."},{key:"delay",value:{name:"number",required:!1},description:"Debounce in milliseconds."},{key:"fullWidth",value:{name:"boolean",required:!1},description:"Fill the available inline space, including in panes wider than the standard search measure."}]}}]},description:""},loading:{required:!1,tsType:{name:"string"},description:""},error:{required:!1,tsType:{name:"string"},description:""},retry:{required:!1,tsType:{name:"signature",type:"object",raw:"{ label: string; onClick: () => void }",signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"onClick",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}}]}},description:""},empty:{required:!0,tsType:{name:"string"},description:""},tools:{required:!1,tsType:{name:"ReactNode"},description:""},notice:{required:!1,tsType:{name:"ReactNode"},description:""}}};$.__docgenInfo={description:"Mount for one selection session. Commit the selected IDs only on confirmation.",methods:[],displayName:"SelectionDialog",props:{mode:{required:!0,tsType:{name:"union",raw:'"single" | "multiple"',elements:[{name:"literal",value:'"single"'},{name:"literal",value:'"multiple"'}]},description:""},items:{required:!0,tsType:{name:"unknown"},description:""},limit:{required:!1,tsType:{name:"number"},description:""},initialSelection:{required:!1,tsType:{name:"unknown"},description:"",defaultValue:{value:"[]",computed:!1}},headingActions:{required:!1,tsType:{name:"ReactElement"},description:""},loading:{required:!1,tsType:{name:"boolean"},description:""},error:{required:!1,tsType:{name:"string"},description:""},onRetry:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onClose:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onConfirm:{required:!0,tsType:{name:"signature",type:"function",raw:"(ids: string[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"string"}],raw:"string[]"},name:"ids"}],return:{name:"void"}}},description:""},finalFocus:{required:!1,tsType:{name:'intersection["finalFocus"]',raw:'DialogContentProps["finalFocus"]'},description:""},labels:{required:!0,tsType:{name:"signature",type:"object",raw:`{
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
}`,signature:{properties:[{key:"heading",value:{name:"string",required:!0}},{key:"description",value:{name:"string",required:!1}},{key:"search",value:{name:"string",required:!0}},{key:"empty",value:{name:"string",required:!0}},{key:"noResults",value:{name:"string",required:!0}},{key:"close",value:{name:"string",required:!0}},{key:"confirm",value:{name:"string",required:!0}},{key:"summary",value:{name:"signature",type:"function",raw:"(count: number) => string",signature:{arguments:[{type:{name:"number"},name:"count"}],return:{name:"string"}},required:!0}},{key:"retry",value:{name:"string",required:!1}},{key:"loading",value:{name:"string",required:!1}}]}},description:""}}};const{expect:_,userEvent:f,within:x}=__STORYBOOK_MODULE_TEST__,Nn={title:"Design System Package/Patterns/Dialog workflows",parameters:{layout:"fullscreen",docs:{description:{component:"Use a simple dialog for a short message, an alert for a decision, and a sectioned dialog for a form or selection. Only the results scroll inside a picker. The action commits the current selection, including filtered rows."}}}},k={render:()=>e.jsxs(w,{defaultOpen:!0,children:[e.jsx(I,{render:e.jsx(c,{}),children:"View details"}),e.jsx(D,{closeLabel:"Close details",size:"small",children:e.jsxs(C,{children:[e.jsx(S,{children:"Import complete"}),e.jsx(M,{children:"All 18 ingredients are available in your library."})]})})]})},T={render:()=>e.jsxs(ce,{defaultOpen:!0,children:[e.jsx(de,{render:e.jsx(c,{}),children:"Remove document"}),e.jsxs(me,{children:[e.jsxs(ue,{children:[e.jsx(pe,{children:"Remove this document?"}),e.jsx(ge,{children:"The original file will stay in Documents."})]}),e.jsxs(he,{children:[e.jsx(J,{render:e.jsx(c,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(J,{render:e.jsx(c,{intent:"destructive"}),children:"Remove"})]})]})]})};function ee({summary:s=!1}){const[n,t]=p.useState(!0),r=Array.from({length:24},(l,d)=>n?24-d:d+1);return e.jsxs(w,{defaultOpen:!0,children:[e.jsx(I,{render:e.jsx(c,{}),children:"View history"}),e.jsxs(D,{layout:"sectioned",closeLabel:"Close history",children:[e.jsxs(C,{actions:e.jsx(c,{size:"small",emphasis:"secondary",onClick:()=>t(!n),children:n?"Newest first":"Oldest first"}),children:[e.jsx(S,{children:"Version history"}),e.jsx(M,{children:"Oat drink"})]}),e.jsx(K,{children:r.map(l=>e.jsxs(g,{variant:"body-compact",children:["Version ",l]},l))}),s&&e.jsx(E,{summary:e.jsx(g,{variant:"caption",tone:"muted",children:"24 saved versions"})})]})]})}const A={render:()=>e.jsx(ee,{})},q={render:()=>e.jsx(ee,{summary:!0})},B={render:()=>e.jsxs(w,{defaultOpen:!0,children:[e.jsx(I,{render:e.jsx(c,{}),children:"Rename project"}),e.jsxs(D,{layout:"sectioned",showCloseButton:!1,children:[e.jsx(C,{children:e.jsx(S,{children:"Rename project"})}),e.jsx(K,{children:e.jsxs(le,{children:[e.jsx(ye,{htmlFor:"project-name",children:"Project name"}),e.jsx(fe,{id:"project-name",defaultValue:"Oat drink"})]})}),e.jsxs(E,{children:[e.jsx(W,{render:e.jsx(c,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(W,{render:e.jsx(c,{}),children:"Save changes"})]})]})]})};function j({mode:s,state:n,limit:t}){const r=s==="single",[l,d]=p.useState(!0),[u,i]=p.useState([]),[o,h]=p.useState(n==="error"),b=r?["Breakfast cereals","Oat drink","Plant-based yogurt"]:["Recipe brief","Sensory results","Supplier specification","Nutrition report"];return e.jsxs(e.Fragment,{children:[e.jsx(c,{onClick:()=>d(!0),children:r?"Choose project":"Choose documents"}),e.jsx(g,{role:"status",variant:"body-compact",children:u.join(", ")}),l&&e.jsx($,{mode:s,limit:t,initialSelection:u,loading:n==="loading",error:o?"We couldn't load the documents.":void 0,onRetry:()=>h(!1),items:n==="empty"?[]:b.map((a,v)=>({id:a,label:a,icon:r?De:X,description:r?["4 recipes","1 recipe","3 recipes"][v]:["PDF · 201 KB","CSV · 18 KB","PDF · 34 KB","PDF · 52 KB"][v],disabledLabel:v===3?"Already linked":void 0})),labels:{heading:r?"Choose a project":"Choose from Documents",description:r?"Select one project for this recipe.":"Choose files to link to this project.",search:r?"Search projects":"Search documents",close:"Close picker",empty:"No documents yet.",noResults:"No matches found.",loading:"Loading documents",retry:"Try again",summary:a=>t?a+" of "+t+" selected":a+" selected",confirm:r?"Choose project":"Add documents"},onClose:()=>d(!1),onConfirm:a=>{i(a),d(!1)}})]})}const R={render:()=>e.jsx(j,{mode:"single"}),play:async({canvasElement:s})=>{const n=x(await x(s.ownerDocument.body).findByRole("dialog")),t=n.getByRole("button",{name:"Breakfast cereals"}),r=n.getByRole("button",{name:"Oat drink"});await f.click(t),await f.click(r),await _(t).toHaveAttribute("aria-pressed","false"),await _(r).toHaveAttribute("aria-pressed","true")}},F={render:()=>e.jsx(j,{mode:"multiple"}),play:async({canvasElement:s})=>{const n=x(await x(s.ownerDocument.body).findByRole("dialog"));await f.click(n.getByRole("button",{name:"Recipe brief"})),await f.click(n.getByRole("button",{name:"Sensory results"})),await _(n.getByText("2 selected")).toBeVisible()}},P={render:()=>e.jsx(j,{mode:"multiple",limit:2})},O={render:()=>e.jsx(j,{mode:"multiple",state:"empty"})},L={render:()=>e.jsx(j,{mode:"multiple",state:"loading"})},N={render:()=>e.jsx(j,{mode:"multiple",state:"error"})};function Ce(){const[s,n]=p.useState(""),[t,r]=p.useState(0),[l,d]=p.useState([]),i=["Oat drink","Almond drink","Oat yogurt","Vanilla yogurt"].filter(o=>o.toLowerCase().includes(s.toLowerCase()));return e.jsxs(w,{defaultOpen:!0,children:[e.jsx(I,{render:e.jsx(c,{}),children:"Choose recipes"}),e.jsxs(D,{size:"extra-large",layout:"sectioned",closeLabel:"Close",children:[e.jsx(C,{children:e.jsx(S,{children:"Choose recipes"})}),e.jsx(Q,{mode:"multiple",label:"Recipes",selected:l,searchProps:{placeholder:"Search recipes",delay:0,onSearch:o=>{n(o),r(0)}},empty:"No matching recipes.",tools:e.jsxs(e.Fragment,{children:[e.jsx(c,{size:"small",emphasis:"secondary",disabled:!t,onClick:()=>r(t-1),children:"Previous"}),e.jsxs(g,{variant:"caption",children:["Page ",t+1]}),e.jsx(c,{size:"small",emphasis:"secondary",disabled:(t+1)*2>=i.length,onClick:()=>r(t+1),children:"Next"})]}),items:i.slice(t*2,t*2+2).map(o=>({id:o,label:o,icon:X})),onChoose:({id:o},h)=>d(h?l.filter(b=>b!==o):[...l,o])}),e.jsx(E,{summary:e.jsxs(g,{variant:"body-compact",tone:"muted","aria-live":"polite",children:[l.length," selected"]}),children:e.jsx(W,{render:e.jsx(c,{disabled:!l.length}),children:"Add recipes"})})]})]})}const V={render:()=>e.jsx(Ce,{}),play:async({canvasElement:s})=>{const n=x(await x(s.ownerDocument.body).findByRole("dialog"));await f.click(n.getByRole("button",{name:"Oat drink"})),await f.click(n.getByRole("button",{name:"Next"})),await f.click(n.getByRole("button",{name:"Vanilla yogurt"})),await _(n.getByText("2 selected")).toBeVisible()}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => <History />
}`,...A.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => <History summary />
}`,...q.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => <Picker mode="multiple" limit={2} />
}`,...P.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => <Picker mode="multiple" state="empty" />
}`,...O.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => <Picker mode="multiple" state="loading" />
}`,...L.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => <Picker mode="multiple" state="error" />
}`,...N.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => <PagedSelection />,
  play: async ({
    canvasElement
  }) => {
    const panel = within(await within(canvasElement.ownerDocument.body).findByRole("dialog"));
    await userEvent.click(panel.getByRole("button", {
      name: "Oat drink"
    }));
    await userEvent.click(panel.getByRole("button", {
      name: "Next"
    }));
    await userEvent.click(panel.getByRole("button", {
      name: "Vanilla yogurt"
    }));
    await expect(panel.getByText("2 selected")).toBeVisible();
  }
}`,...V.parameters?.docs?.source}}};const Vn=["SimpleMessage","Confirmation","HeaderActionWithoutFooter","SummaryWithoutFooterActions","FormWithFooterActions","SingleSelection","MultipleSelection","SelectionLimit","EmptyList","Loading","Retry","AcrossPages"];export{V as AcrossPages,T as Confirmation,O as EmptyList,B as FormWithFooterActions,A as HeaderActionWithoutFooter,L as Loading,F as MultipleSelection,N as Retry,P as SelectionLimit,k as SimpleMessage,R as SingleSelection,q as SummaryWithoutFooterActions,Vn as __namedExportsOrder,Nn as default};
