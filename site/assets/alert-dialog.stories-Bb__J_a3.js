import{j as e}from"./iframe-BoKmal37.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-Lj3PskQn.js";import{B as i}from"./button-CwoS5J10.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-BE09b3BC.js";import"./DialogTrigger-B9NrPI4i.js";import"./useIsoLayoutEffect-rr3doCLQ.js";import"./useRenderElement--7wbqivH.js";import"./useOpenInteractionType-Wzyrf-l5.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CH7IJNrN.js";import"./useOnMount-B3EognQt.js";import"./useAnimationFrame-cxghULwK.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-BR2X5egf.js";import"./index-CjAr7QnP.js";import"./index-BHd8oUH9.js";import"./reason-parts-DlQXkloK.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-FSAP1RMO.js";import"./with-selector-CPAqP17f.js";import"./useValueAsRef-DsQJubK9.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CGb7ibj8.js";import"./useOpenChangeComplete-B5cZq8e9.js";import"./useTransitionStatus-BvptUQzi.js";import"./useValueChanged-BNqvqEcQ.js";import"./store-LXd43gM2.js";import"./useButton-DoSxRSrh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DrPWo2yB.js";import"./composite-DrRmP47D.js";import"./inertValue-DXTdNiSv.js";import"./usePopupHandleStore-cBpD9D2T.js";import"./indicator-D_BHI7EN.js";import"./Button-KD4cC_r7.js";import"./loader-circle-B1OTpYYh.js";import"./createLucideIcon-DGnR6i5e.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
