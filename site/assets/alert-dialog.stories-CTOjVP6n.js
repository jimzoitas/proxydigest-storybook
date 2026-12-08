import{j as e}from"./iframe-BPeajDLF.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-DR7Dvraq.js";import{B as i}from"./button-DGXA5gx3.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-DztTNKLt.js";import"./DialogTrigger-DXnc2ayX.js";import"./useIsoLayoutEffect-DgIeVCz7.js";import"./useRenderElement-D7Hz2IRQ.js";import"./useOpenInteractionType-eh_fdkT1.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-1N53RFpS.js";import"./useOnMount-BJMNwSX5.js";import"./useAnimationFrame--53RfyRP.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-BCN7IvD0.js";import"./index-CD7VrWgK.js";import"./index-DuvcFJ_V.js";import"./reason-parts-duFsaxk3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-iqALJC9V.js";import"./with-selector-BVNEvIi4.js";import"./useValueAsRef-GF1bH2Yx.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-D0xu3179.js";import"./useOpenChangeComplete-C2mRIGpK.js";import"./useTransitionStatus-BB3V8fNI.js";import"./useValueChanged-BYZon5JU.js";import"./store-BQJGcbXi.js";import"./useButton-CskMvgoJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BfLjVErn.js";import"./composite-DrRmP47D.js";import"./inertValue-B6DEv2Aa.js";import"./usePopupHandleStore-NRkMwCFw.js";import"./indicator-CREY1lVR.js";import"./Button-CFFvQ2Ym.js";import"./loader-circle-LDK-Erxn.js";import"./createLucideIcon-CYtyuvSx.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
