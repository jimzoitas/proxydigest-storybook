import{j as e}from"./iframe-dabBkAVH.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-B4lr0SFq.js";import{B as i}from"./button-D9FiwkIH.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-B3BFWWBq.js";import"./DialogTrigger-CBgI2_Vc.js";import"./useIsoLayoutEffect-DgfjVeCV.js";import"./useRenderElement-rc2JF_xQ.js";import"./useOpenInteractionType-Oq8xleSm.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-JezD2cwt.js";import"./useOnMount-C-SbQmne.js";import"./useAnimationFrame-B_NLnW7h.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-BZMU7m-I.js";import"./index-zawmmBQJ.js";import"./index--355l5Eh.js";import"./reason-parts-CCIHeiG3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CiFF1gwA.js";import"./with-selector-BJpiqjkU.js";import"./useValueAsRef-DJPPZLDl.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-D7gMhtP2.js";import"./useOpenChangeComplete-C0tDuRvw.js";import"./useTransitionStatus-DQB0EswQ.js";import"./useValueChanged-DkgwSQeh.js";import"./store-CBU86Uma.js";import"./useButton-CMdBFZvI.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DJyKjdf_.js";import"./composite-DrRmP47D.js";import"./inertValue-BsQm4F06.js";import"./usePopupHandleStore-C_Dx6ZfT.js";import"./indicator-1IAnHVep.js";import"./Button-BDU1n8eZ.js";import"./loader-circle-CXJ1mjmi.js";import"./createLucideIcon-X_Lnu825.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
