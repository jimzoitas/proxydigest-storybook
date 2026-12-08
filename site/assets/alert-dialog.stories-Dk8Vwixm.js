import{j as e}from"./iframe-BpxSNXQT.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-iEYOsPoS.js";import{B as i}from"./button-CI5Oyjz8.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-Bky15qGl.js";import"./DialogTrigger-DWYMhsbX.js";import"./useIsoLayoutEffect-BJw6S96n.js";import"./useRenderElement-CGZ87hWy.js";import"./useOpenInteractionType-DFOpZIGY.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CsJyzOQ2.js";import"./useOnMount-C5ZXo0Bq.js";import"./useAnimationFrame-Bli3zfnv.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-Buf1Tid8.js";import"./index-DmhWoqyk.js";import"./index-m89MAQQK.js";import"./reason-parts-C0n-s-0x.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DSEutR6f.js";import"./with-selector-BgzkUca2.js";import"./useValueAsRef-dOjnuUFR.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CoqoZcJf.js";import"./useOpenChangeComplete-CZh81ZkJ.js";import"./useTransitionStatus-BKLD2Kqr.js";import"./useValueChanged-CdUjMCT8.js";import"./store-Cj29hcZT.js";import"./useButton-DFnQYdAn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-_JTArf0L.js";import"./composite-DrRmP47D.js";import"./inertValue-Brx5O4FU.js";import"./usePopupHandleStore-DTUnkvuR.js";import"./indicator-Dzi0XcOQ.js";import"./Button-DRGRZgJt.js";import"./loader-circle-y2Q1si9w.js";import"./createLucideIcon-BylC0M_6.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source}}};const le=["Playground","Destructive"];export{t as Destructive,r as Playground,le as __namedExportsOrder,oe as default};
