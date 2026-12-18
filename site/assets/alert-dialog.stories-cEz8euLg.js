import{j as e}from"./iframe-D6k73QMm.js";import{A as s,a as g,b as n,c as a,d as p,e as c,f as d,g as r}from"./alert-dialog-D5AMWsjM.js";import{B as l}from"./button-yukDtyWJ.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-BaH5Jl3e.js";import"./DialogTrigger-DfQcWuo3.js";import"./useIsoLayoutEffect-8VCqzGXI.js";import"./useRenderElement-DLWMr79r.js";import"./useOpenInteractionType-FeVgB573.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-6_PgqXpK.js";import"./useOnMount-DgOuQNCk.js";import"./useAnimationFrame-BfsboZNv.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-DtOnUjMs.js";import"./index-DfV0GzNF.js";import"./index-CRaZcbcB.js";import"./reason-parts-DWHT1-1V.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-B4KGj2P0.js";import"./with-selector-Df0JNg6p.js";import"./useValueAsRef-CaeD96w0.js";import"./FloatingRootStore-BYoLQQJX.js";import"./useOpenChangeComplete-Fn1d6fBb.js";import"./useTransitionStatus-C7fwhdXF.js";import"./useValueChanged-BCK7ajwh.js";import"./store-B79kwABN.js";import"./useButton-Bd7_r3dI.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CwyRumm4.js";import"./composite-DrRmP47D.js";import"./inertValue-CtMJa9AT.js";import"./usePopupHandleStore-Bpa3Akzr.js";import"./indicator-B0G08MyP.js";import"./Button-Cb3enDwM.js";import"./loader-circle-Cg2NAaA6.js";import"./createLucideIcon-52Hc16Tq.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},t={render:({title:D,description:m})=>e.jsxs(s,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(l,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(a,{children:[e.jsx(p,{children:D}),e.jsx(c,{children:m})]}),e.jsx(d,{children:e.jsx(r,{render:e.jsx(l,{}),children:"Keep editing"})})]})]})},i={render:()=>e.jsx(s,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(a,{children:[e.jsx(p,{children:"Delete recipe?"}),e.jsx(c,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(r,{render:e.jsx(l,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(r,{render:e.jsx(l,{intent:"destructive"}),children:"Delete"})]})]})})},o={render:()=>e.jsxs(s,{defaultOpen:!0,children:[e.jsx(g,{children:"Review price"}),e.jsxs(n,{children:[e.jsxs(a,{children:[e.jsx(p,{children:"Use this price?"}),e.jsxs(c,{stack:!0,children:[e.jsx("p",{children:"Supplier A costs €3.10 per kg."}),e.jsx("p",{children:"The total cost will update for this recipe."})]})]}),e.jsxs(d,{children:[e.jsx(r,{children:"Cancel"}),e.jsx(r,{children:"Use price"})]})]})]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: ({
    title,
    description
  }) => <AlertDialog defaultOpen>
      <AlertDialogTrigger render={<Button emphasis="secondary" />}>
        Open alert
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button />}>Keep editing</AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <AlertDialog defaultOpen>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete recipe?</AlertDialogTitle>
          <AlertDialogDescription>
            This removes the recipe and its versions. It can't be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button emphasis="secondary" />}>
            Cancel
          </AlertDialogClose>
          <AlertDialogClose render={<Button intent="destructive" />}>
            Delete
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <AlertDialog defaultOpen>
      <AlertDialogTrigger>Review price</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Use this price?</AlertDialogTitle>
          <AlertDialogDescription stack>
            <p>Supplier A costs €3.10 per kg.</p>
            <p>The total cost will update for this recipe.</p>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose>Cancel</AlertDialogClose>
          <AlertDialogClose>Use price</AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
}`,...o.parameters?.docs?.source}}};const le=["Playground","Destructive","StackedDescription"];export{i as Destructive,t as Playground,o as StackedDescription,le as __namedExportsOrder,oe as default};
