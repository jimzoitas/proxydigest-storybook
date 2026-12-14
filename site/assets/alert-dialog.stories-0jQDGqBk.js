import{j as e}from"./iframe-DqysyKgU.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-D6UHFXqS.js";import{B as i}from"./button-BMuN7qpz.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-DFgTNZPn.js";import"./DialogTrigger-CcHYP-JL.js";import"./useIsoLayoutEffect-Ctem3BXr.js";import"./useRenderElement-BwAc4f20.js";import"./useOpenInteractionType-D3PxL-SM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-BCua0deO.js";import"./useOnMount-DwVLf5U5.js";import"./useAnimationFrame-Cm-t9yFf.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CC-kT2WH.js";import"./index-B_5hGyID.js";import"./index-2LTfK-9M.js";import"./reason-parts-CL3gZYqn.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CE8J6WAs.js";import"./with-selector-CnG-1beq.js";import"./useValueAsRef-_OXW-Tp4.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-B4k8gGW5.js";import"./useOpenChangeComplete-CLngVyGY.js";import"./useTransitionStatus-B-y59qjF.js";import"./useValueChanged-C79vUu3q.js";import"./store-Vi8CYh6Z.js";import"./useButton-CVLyGkpJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-B-N8Ci_0.js";import"./composite-DrRmP47D.js";import"./inertValue-Boy5lLn7.js";import"./usePopupHandleStore-BaNvO3-1.js";import"./indicator-C-GeCCep.js";import"./Button-CCcbkp62.js";import"./loader-circle-C33TzOET.js";import"./createLucideIcon-BmqEkrRq.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
