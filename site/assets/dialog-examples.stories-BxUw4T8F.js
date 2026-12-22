import{j as e,r as m}from"./iframe-C9kyDLak.js";import{D as j,a as w,b as D,c as f,d as b,e as W,f as M,g as Q,h as N,i as H}from"./dialog-L8gF4YkJ.js";import{B as a}from"./button-Dlpos9oy.js";import{A as Y,a as G,b as J,c as X,d as Z,e as $,f as ee,g as K}from"./alert-dialog-EZ1GECin.js";import{L as te}from"./label-aVCvC9xG.js";import{I as re}from"./input-CDHP1pL_.js";import{T as g}from"./text-CfSya9Ly.js";import{D as oe,S as ne,a as ie,b as ae}from"./selection-dialog-C7_lvsGn.js";import{E as se}from"./empty-state-BtqU5HaZ.js";import{F as _}from"./file-text-CM4Ji2fh.js";import{S as le}from"./search-field-CJBDJ0IU.js";import{F as ce}from"./folder-gueZwp6S.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-BliQdbMT.js";import"./createLucideIcon-BILgxSsM.js";import"./DialogRoot-Bw3v8L6V.js";import"./ReactStore-CelJSSQw.js";import"./index-DocPYfrI.js";import"./index-BJjGHOi-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-wLgSaeYG.js";import"./useIsoLayoutEffect-BRJ0hqLr.js";import"./useRenderElement-BV_AmwIZ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-IuvzVBar.js";import"./with-selector--gA9x6SI.js";import"./DialogTrigger-HESIleOa.js";import"./useOpenInteractionType-1l4PYFNY.js";import"./useTimeout-UlYdhenw.js";import"./useOnMount-C6c1ulyM.js";import"./useAnimationFrame-F7KqrRKg.js";import"./useValueAsRef-Boe7ZaRZ.js";import"./FloatingRootStore-Dpaq3YOZ.js";import"./useOpenChangeComplete-BQMJpK2g.js";import"./useTransitionStatus-cpNJ4szW.js";import"./useValueChanged-SpsJ_4E-.js";import"./store-B0yV-_UQ.js";import"./useButton-CxKxErws.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-8DMnT8Xl.js";import"./composite-DrRmP47D.js";import"./inertValue-DU7XpTPs.js";import"./usePopupHandleStore-BGYINiFi.js";import"./loader-circle-ujIf63bL.js";import"./sparkle-BjUHW4nq.js";import"./plus-C1qyVaJp.js";import"./sparkles-Dx3Cp8Lm.js";import"./indicator-CPKlgGHk.js";import"./Button-Cm3vApSL.js";import"./AlertDialogTrigger-Dmr7VZ-U.js";/* empty css                    */import"./Input-RqC7Veft.js";import"./useSetFieldFocused-Cstv9Z8j.js";import"./tooltip-Cott1CeS.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BLACu6P5.js";import"./safePolygon-BM8XI0bK.js";import"./useFocus-5Jw0WjqY.js";import"./FloatingPortalLite-BYNWCx72.js";import"./usePositioner-DjPWyEAe.js";import"./DirectionContext-DpBnrGfh.js";import"./useRender-CmXNS3QQ.js";import"./list-item-CicEVzFM.js";import"./chevron-right-Df1xjLRg.js";import"./check-DUQEEa3X.js";import"./spinner-markup-Dn21VZQJ.js";import"./empty-state-illustration-CY2mbeiJ.js";import"./index.module-DE88fs2U.js";import"./search-DtJEgoG1.js";const{expect:d,userEvent:p,within:u}=__STORYBOOK_MODULE_TEST__,Ot={title:"Design System Package/Patterns/Dialog workflows",parameters:{layout:"fullscreen",docs:{description:{component:"Use a simple dialog for a short message, an alert for a decision, and a sectioned dialog for a form or selection. Keep search in view while browsing results. Use the two-pane picker when a choice needs a preview before confirmation."}}}},v={render:()=>e.jsxs(j,{defaultOpen:!0,children:[e.jsx(w,{render:e.jsx(a,{}),children:"View details"}),e.jsx(D,{closeLabel:"Close details",size:"small",children:e.jsxs(f,{children:[e.jsx(b,{children:"Import complete"}),e.jsx(W,{children:"All 18 ingredients are available in your library."})]})})]})},B={render:()=>e.jsxs(Y,{defaultOpen:!0,children:[e.jsx(G,{render:e.jsx(a,{}),children:"Remove document"}),e.jsxs(J,{children:[e.jsxs(X,{children:[e.jsx(Z,{children:"Remove this document?"}),e.jsx($,{children:"The original file will stay in Documents."})]}),e.jsxs(ee,{children:[e.jsx(K,{render:e.jsx(a,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(K,{render:e.jsx(a,{intent:"destructive"}),children:"Remove"})]})]})]})};function q({summary:n=!1}){const[r,t]=m.useState(!0),o=Array.from({length:24},(s,l)=>r?24-l:l+1);return e.jsxs(j,{defaultOpen:!0,children:[e.jsx(w,{render:e.jsx(a,{}),children:"View history"}),e.jsxs(D,{layout:"sectioned",closeLabel:"Close history",children:[e.jsxs(f,{actions:e.jsx(a,{size:"small",emphasis:"secondary",onClick:()=>t(!r),children:r?"Newest first":"Oldest first"}),children:[e.jsx(b,{children:"Version history"}),e.jsx(W,{children:"Oat drink"})]}),e.jsx(M,{children:o.map(s=>e.jsxs(g,{variant:"body-compact",children:["Version ",s]},s))}),n&&e.jsx(N,{summary:e.jsx(g,{variant:"caption",tone:"muted",children:"24 saved versions"})})]})]})}const S={render:()=>e.jsx(q,{})},C={render:()=>e.jsx(q,{summary:!0})},R={render:()=>e.jsxs(j,{defaultOpen:!0,children:[e.jsx(w,{render:e.jsx(a,{}),children:"Rename project"}),e.jsxs(D,{layout:"sectioned",showCloseButton:!1,children:[e.jsx(f,{children:e.jsx(b,{children:"Rename project"})}),e.jsx(M,{children:e.jsxs(Q,{children:[e.jsx(te,{htmlFor:"project-name",children:"Project name"}),e.jsx(re,{id:"project-name",defaultValue:"Oat drink"})]})}),e.jsxs(N,{children:[e.jsx(H,{render:e.jsx(a,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(H,{render:e.jsx(a,{}),children:"Save changes"})]})]})]})};function x({mode:n,state:r,limit:t}){const o=n==="single",[s,l]=m.useState(!0),[y,c]=m.useState([]),[i,V]=m.useState(r==="error"),I=o?["Breakfast cereals","Oat drink","Plant-based yogurt"]:["Recipe brief","Sensory results","Supplier specification","Nutrition report"];return e.jsxs(e.Fragment,{children:[e.jsx(a,{onClick:()=>l(!0),children:o?"Choose project":"Choose documents"}),e.jsx(g,{role:"status",variant:"body-compact",children:y.join(", ")}),s&&e.jsx(ie,{illustration:o?"projects":"documents",mode:n,limit:t,initialSelection:y,loading:r==="loading",error:i?"We couldn't load the documents.":void 0,onRetry:()=>V(!1),items:r==="empty"?[]:I.map((h,z)=>({id:h,label:h,icon:o?ce:_,description:o?["4 recipes","1 recipe","3 recipes"][z]:["PDF · 201 KB","CSV · 18 KB","PDF · 34 KB","PDF · 52 KB"][z],disabledLabel:z===3?"Already linked":void 0})),labels:{heading:o?"Choose a project":"Choose from Documents",description:o?"Select one project for this recipe.":"Choose files to link to this project.",search:o?"Search projects":"Search documents",close:"Close picker",empty:"No documents yet.",noResults:"No matches found.",loading:"Loading documents",retry:"Try again",summary:h=>t?h+" of "+t+" selected":h+" selected",confirm:o?"Choose project":"Add documents"},onClose:()=>l(!1),onConfirm:h=>{c(h),l(!1)}})]})}const U=[{id:"brief",label:"Project brief",copy:"Summarize the product, the intended audience and the constraints that matter most. List unanswered questions separately."},{id:"notes",label:"Tasting notes",copy:"Describe the aroma, texture and finish of each sample. Record any differences from the reference and suggest one change for the next trial."},{id:"comparison",label:"Recipe comparison",copy:"Compare each revision to the current recipe. Summarize the changes to ingredients, processing steps and packaging."}];function de(){const[n,r]=m.useState(""),[t,o]=m.useState(),[s,l]=m.useState(),y=U.filter(i=>i.label.toLowerCase().includes(n.trim().toLowerCase())),c=U.find(i=>i.id===t);return e.jsxs(j,{defaultOpen:!0,children:[e.jsx(w,{render:e.jsx(a,{}),children:s??"Choose an instruction"}),e.jsxs(D,{layout:"sectioned",size:"workspace",closeLabel:"Close",children:[e.jsxs(f,{children:[e.jsx(b,{children:"Choose an instruction"}),e.jsx(W,{children:"Review the instruction before adding it to your project."})]}),e.jsx(oe,{search:e.jsx(le,{fullWidth:!0,type:"search",placeholder:"Search instructions",initialValue:n,onSearch:r,delay:0}),results:y.length?e.jsx(ne,{label:"Instructions",mode:"single",items:y,selected:t?[t]:[],onChoose:i=>o(i.id)}):e.jsx(g,{role:"status",tone:"muted",variant:"body-compact",children:"No matching instructions"}),previewLabel:"Instruction preview",previewHeader:c&&e.jsxs(e.Fragment,{children:[e.jsx(g,{render:e.jsx("h3",{}),variant:"section-heading",children:c.label}),e.jsx(H,{render:e.jsx(a,{size:"small"}),onClick:()=>l(c.label),children:"Use instruction"})]}),children:c?e.jsx(g,{variant:"body-compact",children:c.copy}):e.jsx(se,{headingLevel:3,title:"Select an instruction to preview",icon:e.jsx(_,{})})})]})]})}const k={render:()=>e.jsx(de,{}),play:async({canvasElement:n})=>{const r=u(await u(n.ownerDocument.body).findByRole("dialog")),t=u(r.getByRole("region",{name:"Instruction preview"}));await d(t.getByText("Select an instruction to preview")).toBeVisible(),await p.type(r.getByRole("searchbox"),"tasting"),await p.click(r.getByRole("button",{name:"Tasting notes"})),await d(t.getByRole("heading",{name:"Tasting notes"})).toBeVisible(),await d(t.getByRole("button",{name:"Use instruction"})).toBeEnabled()}},A={render:()=>e.jsx(x,{mode:"single"}),play:async({canvasElement:n})=>{const r=u(await u(n.ownerDocument.body).findByRole("dialog")),t=r.getByRole("button",{name:"Breakfast cereals"}),o=r.getByRole("button",{name:"Oat drink"});await p.click(t),await p.click(o),await d(t).toHaveAttribute("aria-pressed","false"),await d(o).toHaveAttribute("aria-pressed","true")}},T={render:()=>e.jsx(x,{mode:"multiple"}),play:async({canvasElement:n})=>{const r=u(await u(n.ownerDocument.body).findByRole("dialog"));await p.click(r.getByRole("button",{name:"Recipe brief"})),await p.click(r.getByRole("button",{name:"Sensory results"})),await d(r.getByText("2 selected")).toBeVisible()}},F={render:()=>e.jsx(x,{mode:"multiple",limit:2})},P={render:()=>e.jsx(x,{mode:"multiple",state:"empty"})},E={render:()=>e.jsx(x,{mode:"multiple",state:"loading"})},L={render:()=>e.jsx(x,{mode:"multiple",state:"error"})};function me(){const[n,r]=m.useState(""),[t,o]=m.useState(0),[s,l]=m.useState([]),c=["Oat drink","Almond drink","Oat yogurt","Vanilla yogurt"].filter(i=>i.toLowerCase().includes(n.toLowerCase()));return e.jsxs(j,{defaultOpen:!0,children:[e.jsx(w,{render:e.jsx(a,{}),children:"Choose recipes"}),e.jsxs(D,{size:"extra-large",layout:"sectioned",closeLabel:"Close",children:[e.jsx(f,{children:e.jsx(b,{children:"Choose recipes"})}),e.jsx(ae,{illustration:n?"search":"recipes",mode:"multiple",label:"Recipes",selected:s,searchProps:{placeholder:"Search recipes",delay:0,onSearch:i=>{r(i),o(0)}},empty:"No matching recipes.",tools:e.jsxs(e.Fragment,{children:[e.jsx(a,{size:"small",emphasis:"secondary",disabled:!t,onClick:()=>o(t-1),children:"Previous"}),e.jsxs(g,{variant:"caption",children:["Page ",t+1]}),e.jsx(a,{size:"small",emphasis:"secondary",disabled:(t+1)*2>=c.length,onClick:()=>o(t+1),children:"Next"})]}),items:c.slice(t*2,t*2+2).map(i=>({id:i,label:i,icon:_})),onChoose:({id:i},V)=>l(V?s.filter(I=>I!==i):[...s,i])}),e.jsx(N,{summary:e.jsxs(g,{variant:"body-compact",tone:"muted","aria-live":"polite",children:[s.length," selected"]}),children:e.jsx(H,{render:e.jsx(a,{disabled:!s.length}),children:"Add recipes"})})]})]})}const O={render:()=>e.jsx(me,{}),play:async({canvasElement:n})=>{const r=u(await u(n.ownerDocument.body).findByRole("dialog")),t=r.getByRole("button",{name:"Oat drink"});await p.click(t),await d(t).toHaveAttribute("aria-pressed","true"),await d(t.closest("li")).toHaveAttribute("data-selected"),await d(t).not.toHaveAttribute("aria-current"),await p.click(r.getByRole("button",{name:"Next"})),await p.click(r.getByRole("button",{name:"Vanilla yogurt"})),await d(r.getByText("2 selected")).toBeVisible()}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <History />
}`,...S.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <History summary />
}`,...C.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => <Picker mode="multiple" limit={2} />
}`,...F.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => <Picker mode="multiple" state="empty" />
}`,...P.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => <Picker mode="multiple" state="loading" />
}`,...E.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => <Picker mode="multiple" state="error" />
}`,...L.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source}}};const Ht=["SimpleMessage","Confirmation","HeaderActionWithoutFooter","SummaryWithoutFooterActions","FormWithFooterActions","PickerWithPreview","SingleSelection","MultipleSelection","SelectionLimit","EmptyList","Loading","Retry","AcrossPages"];export{O as AcrossPages,B as Confirmation,P as EmptyList,R as FormWithFooterActions,S as HeaderActionWithoutFooter,E as Loading,T as MultipleSelection,k as PickerWithPreview,L as Retry,F as SelectionLimit,v as SimpleMessage,A as SingleSelection,C as SummaryWithoutFooterActions,Ht as __namedExportsOrder,Ot as default};
