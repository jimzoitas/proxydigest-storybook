import{j as e}from"./iframe-BvKG2hmr.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-DbJCePcO.js";import{B as i}from"./button-Dd5F1YsJ.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-B-mGWFlR.js";import"./DialogTrigger-Dja6MgZH.js";import"./useIsoLayoutEffect-BYK1Xqk2.js";import"./useRenderElement-D3syHyt7.js";import"./useOpenInteractionType-Cafj4Fjr.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-Bz8Z_ki0.js";import"./useOnMount-BWrcHFFk.js";import"./useAnimationFrame-DlNPZ51J.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-BJA3loKW.js";import"./index-CTRxjKYD.js";import"./index-DU9oJHbo.js";import"./reason-parts-BLsju6ow.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DroXvWRG.js";import"./with-selector-huFJEmNf.js";import"./useValueAsRef-Cr94Wo-c.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-aY10jeDd.js";import"./useOpenChangeComplete-DJT7XDwD.js";import"./useTransitionStatus-D8PXNEVT.js";import"./useValueChanged-BZJCMJT2.js";import"./store-CtHdYDeG.js";import"./useButton-DxPmPj24.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CgG5Qfj8.js";import"./composite-DrRmP47D.js";import"./inertValue-B6Fdz9wQ.js";import"./usePopupHandleStore-BNuX56hY.js";import"./indicator-DxPWI4u1.js";import"./Button-CiCv3OlE.js";import"./loader-circle-0Eu6bXo7.js";import"./createLucideIcon-7gZeaaV_.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
