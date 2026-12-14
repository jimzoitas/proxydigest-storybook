import{j as e}from"./iframe-DPaEzrMo.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-wNgfOvyf.js";import{B as i}from"./button-NqDHUb7V.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-CBsQI7gI.js";import"./DialogTrigger-BUe9yhnu.js";import"./useIsoLayoutEffect-rhUGIzHj.js";import"./useRenderElement-CzBTMrVL.js";import"./useOpenInteractionType-Dx9BWY_Q.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-8HAifabT.js";import"./useOnMount-DD-hxsCY.js";import"./useAnimationFrame-DW6jE8Sh.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-oKRsxdVM.js";import"./index-CL9PZhoh.js";import"./index-DsHS2ARA.js";import"./reason-parts-D0OCKYtD.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-qmJ0LJS4.js";import"./with-selector-BxC2Qqwv.js";import"./useValueAsRef-Bwbc20dV.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CCrGa3Ey.js";import"./useOpenChangeComplete-CMFvBmYv.js";import"./useTransitionStatus-CEjBXVWN.js";import"./useValueChanged-D8Fa4_kB.js";import"./store-C5vfKCrK.js";import"./useButton-BcysyLJh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-B_fGnev6.js";import"./composite-DrRmP47D.js";import"./inertValue-BrA86y3Z.js";import"./usePopupHandleStore-BoNc2IqS.js";import"./indicator-CaxXxjlT.js";import"./Button-CtqfX3Z5.js";import"./loader-circle-HGgp5TZB.js";import"./createLucideIcon-BUKqAUcn.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
