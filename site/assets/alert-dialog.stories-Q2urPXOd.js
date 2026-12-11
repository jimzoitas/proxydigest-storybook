import{j as e}from"./iframe-DYGtioNv.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-DVYF4w6P.js";import{B as i}from"./button-Df2jT0fJ.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-ChovHHiY.js";import"./DialogTrigger-Daan6zNx.js";import"./useIsoLayoutEffect-BXLmo7rr.js";import"./useRenderElement-DR3yhRnt.js";import"./useOpenInteractionType-Ci_5a6JB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-Do_ZeejS.js";import"./useOnMount-B-3VP2wt.js";import"./useAnimationFrame-BSs2bGIB.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CR3ggEkW.js";import"./index-CCW05IfG.js";import"./index-PRhq--oT.js";import"./reason-parts-DHJMwsQt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CGOFJCXM.js";import"./with-selector-BSskySs7.js";import"./useValueAsRef-D7f4RCu5.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-C3be6JX-.js";import"./useOpenChangeComplete-J8EMYJEZ.js";import"./useTransitionStatus-D_J_jPTp.js";import"./useValueChanged-MzWuq7IR.js";import"./store-D_tAk4w5.js";import"./useButton-CZC1Taps.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-NKF3W0KO.js";import"./composite-DrRmP47D.js";import"./inertValue-GICdfivF.js";import"./usePopupHandleStore-BUu457le.js";import"./indicator-C7QwPkG8.js";import"./Button-DJEJvCoY.js";import"./loader-circle-BjWcAAyD.js";import"./createLucideIcon-B30igjAy.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
