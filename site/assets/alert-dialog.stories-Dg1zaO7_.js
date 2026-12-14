import{j as e}from"./iframe-91xs5pTf.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-D9W22Q5s.js";import{B as i}from"./button-ve874Psk.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-CegzOk6O.js";import"./DialogTrigger-vExo9dFo.js";import"./useIsoLayoutEffect-BdUlsmI7.js";import"./useRenderElement-DMF2Q5C4.js";import"./useOpenInteractionType-Dd2a4UvH.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-puo15w67.js";import"./useOnMount-DaPlvlcM.js";import"./useAnimationFrame-C-ipZOnK.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CGTCMmKM.js";import"./index-COZn_8Aq.js";import"./index-BMJFfxKM.js";import"./reason-parts-DVCrse32.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DOAVR-JX.js";import"./with-selector-q06zRp3H.js";import"./useValueAsRef-vWV1JUUv.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-Cp1Sw8kb.js";import"./useOpenChangeComplete-B6oVjlg2.js";import"./useTransitionStatus-BBgZOXbd.js";import"./useValueChanged-AOuWlG3a.js";import"./store-DpAoKZLm.js";import"./useButton-6k004Mdy.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CUEUsB7D.js";import"./composite-DrRmP47D.js";import"./inertValue-BJDctQdm.js";import"./usePopupHandleStore--nzGg9Ij.js";import"./indicator-D5oZYmno.js";import"./Button-DQYF0Gbz.js";import"./loader-circle-BICq4pjn.js";import"./createLucideIcon-D4aq0Afk.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
