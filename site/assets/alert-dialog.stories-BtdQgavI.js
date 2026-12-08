import{j as e}from"./iframe-YRJxU8gE.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-DFM3rsrk.js";import{B as i}from"./button-CHZlpNA_.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-DbIcvfoc.js";import"./DialogTrigger-ClzGpPHX.js";import"./useIsoLayoutEffect-3X58sVaN.js";import"./useRenderElement-8x492T6t.js";import"./useOpenInteractionType-Cs0zO_43.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-Ch4rWnmE.js";import"./useOnMount-BA8t-rR3.js";import"./useAnimationFrame-DKCi3T6l.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CiILFgse.js";import"./index-Bh0OBY3s.js";import"./index-BFMQHWxK.js";import"./reason-parts-BGAujQ2W.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-isb9BvqI.js";import"./with-selector-1DJS1frk.js";import"./useValueAsRef-DXpVHNFz.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DoaIuyfV.js";import"./useOpenChangeComplete-DnKfY1Fm.js";import"./useTransitionStatus-BeSikODy.js";import"./useValueChanged-D7W9NKSl.js";import"./store-D8DgEj8z.js";import"./useButton-C63-WLYP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CGamgoMf.js";import"./composite-DrRmP47D.js";import"./inertValue-DaQszY9P.js";import"./usePopupHandleStore-7EvS5vHM.js";import"./indicator-BT_K9_8z.js";import"./Button-C0yEvfTm.js";import"./loader-circle-B368YrH0.js";import"./createLucideIcon-9sqS3ya1.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
