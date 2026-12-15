import{j as e}from"./iframe-Dy0HJEfK.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-DZS3vRze.js";import{B as i}from"./button-CTgKgHRp.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-DIrcPtdz.js";import"./DialogTrigger-iSs_YeXM.js";import"./useIsoLayoutEffect-D04SNEy9.js";import"./useRenderElement-B0MWwh5Y.js";import"./useOpenInteractionType-FMfe129J.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DsX1w8tw.js";import"./useOnMount-DuQyQp5Q.js";import"./useAnimationFrame-C8y0bZVs.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DETg7Riq.js";import"./index-t8yarmUK.js";import"./index-COZFvgRz.js";import"./reason-parts-ClNXJpRT.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DWk8koQ4.js";import"./with-selector-DthGAVoj.js";import"./useValueAsRef-CsaJrdyT.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DGfnr8vB.js";import"./useOpenChangeComplete-CFy-A2Jf.js";import"./useTransitionStatus-DPT6hmZ8.js";import"./useValueChanged-D2jE_97s.js";import"./store-BhFhvF61.js";import"./useButton-CLHA4EzI.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-D29YLuz9.js";import"./composite-DrRmP47D.js";import"./inertValue-J4x5TwRb.js";import"./usePopupHandleStore-BmwKwgXs.js";import"./indicator-C2CHsEzH.js";import"./Button-CG_v3aXx.js";import"./loader-circle-Cj78KrYB.js";import"./createLucideIcon-BdSMfhIF.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
